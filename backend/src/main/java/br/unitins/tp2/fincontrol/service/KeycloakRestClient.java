package br.unitins.tp2.fincontrol.service;

import java.util.List;
import java.util.Map;

import org.eclipse.microprofile.rest.client.inject.RegisterRestClient;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.FormParam;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.HeaderParam;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@RegisterRestClient(configKey = "keycloak-api")
public interface KeycloakRestClient {

    @POST
    @Path("/realms/{realm}/protocol/openid-connect/token")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    Map<String, Object> token(
            @PathParam("realm") String realm,
            @FormParam("grant_type") String grantType,
            @FormParam("client_id") String clientId,
            @FormParam("client_secret") String clientSecret,
            @FormParam("username") String username,
            @FormParam("password") String password);

    @POST
    @Path("/realms/{realm}/protocol/openid-connect/token")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    Map<String, Object> tokenAdmin(
            @PathParam("realm") String realm,
            @FormParam("grant_type") String grantType,
            @FormParam("client_id") String clientId,
            @FormParam("username") String username,
            @FormParam("password") String password);

    @POST
    @Path("/admin/realms/{realm}/users")
    @Consumes(MediaType.APPLICATION_JSON)
    Response criarUsuario(
            @PathParam("realm") String realm,
            @HeaderParam("Authorization") String authorization,
            KeycloakUserPayload payload);

    @GET
    @Path("/admin/realms/{realm}/roles/{roleName}")
    @Produces(MediaType.APPLICATION_JSON)
    KeycloakRoleRepresentation buscarRole(
            @PathParam("realm") String realm,
            @PathParam("roleName") String roleName,
            @HeaderParam("Authorization") String authorization);

    @POST
    @Path("/admin/realms/{realm}/users/{userId}/role-mappings/realm")
    @Consumes(MediaType.APPLICATION_JSON)
    Response atribuirRole(
            @PathParam("realm") String realm,
            @PathParam("userId") String userId,
            @HeaderParam("Authorization") String authorization,
            List<KeycloakRoleRepresentation> roles);

    record KeycloakUserPayload(
            String username,
            String email,
            String firstName,
            String lastName,
            boolean enabled,
            boolean emailVerified,
            List<KeycloakCredential> credentials) {
    }

    record KeycloakCredential(
            String type,
            String value,
            boolean temporary) {
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    record KeycloakRoleRepresentation(String id, String name) {
    }
}