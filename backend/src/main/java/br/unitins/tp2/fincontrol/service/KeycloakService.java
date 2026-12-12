package br.unitins.tp2.fincontrol.service;

import java.net.URI;
import java.util.List;
import java.util.Map;

import org.eclipse.microprofile.config.inject.ConfigProperty;
import org.eclipse.microprofile.rest.client.inject.RestClient;
import org.jboss.logging.Logger;

import br.unitins.tp2.fincontrol.dto.LoginResponseDTO;
import br.unitins.tp2.fincontrol.service.KeycloakRestClient.KeycloakCredential;
import br.unitins.tp2.fincontrol.service.KeycloakRestClient.KeycloakRoleRepresentation;
import br.unitins.tp2.fincontrol.service.KeycloakRestClient.KeycloakUserPayload;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.NotAuthorizedException;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.core.Response;

@ApplicationScoped
public class KeycloakService {

    private static final Logger LOG = Logger.getLogger(KeycloakService.class);
    private static final String REALM = "fincontrol";
    private static final String ROLE_PESSOAL = "PESSOAL";

    @Inject
    @RestClient
    KeycloakRestClient keycloakClient;

    @ConfigProperty(name = "quarkus.oidc.client-id", defaultValue = "fincontrol-backend")
    String clientId;

    @ConfigProperty(name = "quarkus.oidc.credentials.secret", defaultValue = "SEGREDO_DO_CLIENT")
    String clientSecret;

    @ConfigProperty(name = "keycloak.admin.username", defaultValue = "admin")
    String adminUsername;

    @ConfigProperty(name = "keycloak.admin.password", defaultValue = "admin")
    String adminPassword;

    public LoginResponseDTO login(String email, String password) {
        try {
            Map<String, Object> resposta = keycloakClient.token(
                    REALM,
                    "password",
                    clientId,
                    clientSecret,
                    email,
                    password);

            String accessToken = (String) resposta.get("access_token");
            Number expiresIn = (Number) resposta.getOrDefault("expires_in", 3600L);
            return new LoginResponseDTO(accessToken, expiresIn.longValue());
        } catch (WebApplicationException e) {
            throw new NotAuthorizedException("Credenciais inválidas.", "Bearer");
        }
    }

    public void criarUsuario(String nome, String email, String password) {
        LOG.info("Solicitando token administrativo ao Keycloak.");
        String adminToken = obterTokenAdmin();
        String authorization = "Bearer " + adminToken;

        String[] partes = nome.trim().split(" ", 2);
        String firstName = partes[0];
        String lastName = partes.length > 1 ? partes[1] : "Silva";

        KeycloakUserPayload payload = new KeycloakUserPayload(
                email,
                email,
                firstName,
                lastName,
                true,
                true,
                List.of(new KeycloakCredential("password", password, false)));

        String userId;
        LOG.info("Enviando solicitação de criação de usuário ao Keycloak.");
        try (Response response = keycloakClient.criarUsuario(REALM, authorization, payload)) {
            int status = response.getStatus();
            LOG.infof("Resposta da criação no Keycloak: HTTP %d.", status);

            if (status >= 400) {
                String detalhe = response.hasEntity() ? response.readEntity(String.class) : "";
                throw new WebApplicationException(
                        "Erro ao criar usuário no Keycloak (HTTP " + status + "): " + detalhe,
                        status);
            }

            userId = extrairIdUsuario(response.getHeaderString("Location"));
        }

        LOG.infof("Buscando role %s no Keycloak.", ROLE_PESSOAL);
        KeycloakRoleRepresentation role =
                keycloakClient.buscarRole(REALM, ROLE_PESSOAL, authorization);

        if (role == null || role.id() == null || role.id().isBlank()) {
            throw new IllegalStateException(
                    "A role " + ROLE_PESSOAL + " não foi encontrada no Keycloak.");
        }

        LOG.infof("Atribuindo role %s ao usuário recém-criado.", ROLE_PESSOAL);
        try (Response response = keycloakClient.atribuirRole(
                REALM,
                userId,
                authorization,
                List.of(new KeycloakRoleRepresentation(role.id(), role.name())))) {
            int status = response.getStatus();
            LOG.infof("Resposta da atribuição da role no Keycloak: HTTP %d.", status);

            if (status >= 400) {
                String detalhe = response.hasEntity() ? response.readEntity(String.class) : "";
                throw new WebApplicationException(
                        "Erro ao atribuir a role no Keycloak (HTTP " + status + "): " + detalhe,
                        status);
            }
        }
    }

    private String extrairIdUsuario(String location) {
        if (location == null || location.isBlank()) {
            throw new WebApplicationException(
                    "Keycloak criou o usuário sem retornar o cabeçalho Location.",
                    Response.Status.BAD_GATEWAY);
        }

        String path = URI.create(location).getPath();
        String marcador = "/users/";
        int inicioId = path.lastIndexOf(marcador);

        if (inicioId < 0) {
            throw new WebApplicationException(
                    "O cabeçalho Location do Keycloak não contém o ID do usuário.",
                    Response.Status.BAD_GATEWAY);
        }

        String userId = path.substring(inicioId + marcador.length());
        if (userId.isBlank() || userId.contains("/")) {
            throw new WebApplicationException(
                    "O cabeçalho Location do Keycloak contém um ID inválido.",
                    Response.Status.BAD_GATEWAY);
        }

        return userId;
    }

    private String obterTokenAdmin() {
        Map<String, Object> resposta = keycloakClient.tokenAdmin(
                "master",
                "password",
                "admin-cli",
                adminUsername,
                adminPassword);

        String accessToken = (String) resposta.get("access_token");
        if (accessToken == null || accessToken.isBlank()) {
            LOG.error("Keycloak não retornou um token administrativo.");
            throw new IllegalStateException("Keycloak não retornou o token administrativo.");
        }

        return accessToken;
    }
}