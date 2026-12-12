package br.unitins.tp2.fincontrol.resource;

import org.jboss.logging.Logger;

import br.unitins.tp2.fincontrol.dto.LoginRequestDTO;
import br.unitins.tp2.fincontrol.dto.LoginResponseDTO;
import br.unitins.tp2.fincontrol.dto.RegisterRequestDTO;
import br.unitins.tp2.fincontrol.mapper.UsuarioResponseMapper;
import br.unitins.tp2.fincontrol.model.Usuario;
import br.unitins.tp2.fincontrol.service.KeycloakService;
import br.unitins.tp2.fincontrol.service.UsuarioService;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@Path("auth")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class AuthResource {

    private static final Logger LOG = Logger.getLogger(AuthResource.class);

    @Inject
    UsuarioService usuarioService;

    @Inject
    KeycloakService keycloakService;

    @POST
    @Path("register")
    @Transactional
    public Response register(
            @Valid @NotNull(message = "O corpo da requisição deve ser informado.") RegisterRequestDTO dto) {
        Usuario usuario = usuarioService.criar(dto);
        LOG.info("Usuário salvo localmente; iniciando criação no Keycloak.");
        keycloakService.criarUsuario(usuario.getNome(), usuario.getEmail(), dto.password());
        LOG.info("Criação do usuário no Keycloak concluída.");

        return Response.status(Response.Status.CREATED)
                .entity(UsuarioResponseMapper.toResponse(usuario))
                .build();
    }

    @POST
    @Path("login")
    public LoginResponseDTO login(
            @Valid @NotNull(message = "O corpo da requisição deve ser informado.") LoginRequestDTO dto) {
        return keycloakService.login(dto.email(), dto.password());
    }
}