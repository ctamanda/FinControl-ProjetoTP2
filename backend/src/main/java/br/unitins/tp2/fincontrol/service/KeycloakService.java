package br.unitins.tp2.fincontrol.service;

import java.util.List;
import java.util.Map;

import org.eclipse.microprofile.config.inject.ConfigProperty;
import org.eclipse.microprofile.rest.client.inject.RestClient;

import br.unitins.tp2.fincontrol.dto.LoginResponseDTO;
import br.unitins.tp2.fincontrol.service.KeycloakRestClient.KeycloakCredential;
import br.unitins.tp2.fincontrol.service.KeycloakRestClient.KeycloakUserPayload;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.NotAuthorizedException;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.core.Response;

@ApplicationScoped
public class KeycloakService {

    private static final String REALM = "fincontrol";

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
        String adminToken = obterTokenAdmin();
        KeycloakUserPayload payload = new KeycloakUserPayload(
                email,
                email,
                nome,
                true,
                true,
                List.of(new KeycloakCredential("password", password, false)));

        try (Response response = keycloakClient.criarUsuario(REALM, "Bearer " + adminToken, payload)) {
            if (response.getStatus() >= 400) {
                throw new WebApplicationException(
                        "Erro ao criar usuário no Keycloak (HTTP " + response.getStatus() + ").",
                        response.getStatus());
            }
        }
    }

    private String obterTokenAdmin() {
        Map<String, Object> resposta = keycloakClient.token(
                "master",
                "password",
                "admin-cli",
                null,
                adminUsername,
                adminPassword);
        return (String) resposta.get("access_token");
    }
}
