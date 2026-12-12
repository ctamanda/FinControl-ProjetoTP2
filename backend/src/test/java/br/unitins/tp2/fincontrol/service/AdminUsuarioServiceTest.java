package br.unitins.tp2.fincontrol.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import org.junit.jupiter.api.Test;

import br.unitins.tp2.fincontrol.exception.ValidationException;
import br.unitins.tp2.fincontrol.model.Assinatura;
import br.unitins.tp2.fincontrol.model.Plano;
import br.unitins.tp2.fincontrol.model.Role;
import br.unitins.tp2.fincontrol.model.StatusAssinatura;
import br.unitins.tp2.fincontrol.model.Usuario;
import io.quarkus.test.TestTransaction;
import io.quarkus.test.junit.QuarkusTest;
import jakarta.inject.Inject;
import jakarta.persistence.EntityManager;

@QuarkusTest
class AdminUsuarioServiceTest {

    @Inject
    EntityManager entityManager;

    @Inject
    AdminUsuarioService adminUsuarioService;

    @Test
    @TestTransaction
    void filtraApenasUsuariosComPlanoProAtivo() {
        Plano pro = new Plano();
        pro.setNome("Pro");
        pro.setValorMensal(new BigDecimal("29.90"));
        entityManager.persist(pro);

        Usuario proAtivo = criarUsuario();
        criarAssinatura(proAtivo, pro, StatusAssinatura.ATIVA);
        criarAssinatura(criarUsuario(), pro, StatusAssinatura.CANCELADA);
        criarUsuario();
        entityManager.flush();

        var resultados = adminUsuarioService.pesquisar(null, null, null, null, "PRO").list();

        assertEquals(1, resultados.size());
        assertEquals(proAtivo.getId(), resultados.getFirst().getId());
    }

    @Test
    void rejeitaPlanoNaoSuportadoNoFiltro() {
        assertThrows(ValidationException.class,
                () -> adminUsuarioService.pesquisar(null, null, null, null, "FREE"));
    }

    private Usuario criarUsuario() {
        Usuario usuario = new Usuario();
        usuario.setEmail("filtro-pro-" + UUID.randomUUID() + "@teste.local");
        usuario.setNome("Usuário Pro");
        usuario.setPassword("hash");
        usuario.setRole(Role.PESSOAL);
        entityManager.persist(usuario);
        return usuario;
    }

    private void criarAssinatura(Usuario usuario, Plano plano, StatusAssinatura status) {
        Assinatura assinatura = new Assinatura();
        assinatura.setUsuario(usuario);
        assinatura.setPlano(plano);
        assinatura.setStatus(status);
        assinatura.setDataInicio(LocalDate.now().minusMonths(1));
        entityManager.persist(assinatura);
    }
}
