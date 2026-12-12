package br.unitins.tp2.fincontrol.service;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.UUID;

import org.junit.jupiter.api.Test;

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
class MetricasSaasServiceTest {

    @Inject
    EntityManager entityManager;

    @Inject
    MetricasSaasService metricasSaasService;

    @Test
    @TestTransaction
    void calculaConversaoComAssinaturasVigentesNoMesSelecionado() {
        Plano pro = criarPlano("Pro", "29.90");
        Plano free = criarPlano("Free", "0.00");

        criarAssinatura(pro, LocalDate.of(2026, 5, 1), LocalDate.of(2026, 5, 31));
        criarAssinatura(free, LocalDate.of(2026, 4, 1), LocalDate.of(2026, 5, 31));
        criarAssinatura(free, LocalDate.of(2026, 11, 1), null);
        entityManager.flush();

        var metricas = metricasSaasService.calcularMetricas(YearMonth.of(2026, 5));

        assertEquals(1, metricas.totalUsuariosPro());
        assertEquals(1, metricas.totalUsuariosFree());
        assertEquals(50.0, metricas.taxaConversao(), 0.001);
    }

    private Plano criarPlano(String nome, String valorMensal) {
        Plano plano = new Plano();
        plano.setNome(nome);
        plano.setValorMensal(new BigDecimal(valorMensal));
        entityManager.persist(plano);
        return plano;
    }

    private void criarAssinatura(Plano plano, LocalDate inicio, LocalDate fim) {
        Usuario usuario = new Usuario();
        usuario.setEmail("saas-" + UUID.randomUUID() + "@teste.local");
        usuario.setNome("Usuário de teste SaaS");
        usuario.setPassword("hash");
        usuario.setRole(Role.PESSOAL);
        entityManager.persist(usuario);

        Assinatura assinatura = new Assinatura();
        assinatura.setUsuario(usuario);
        assinatura.setPlano(plano);
        assinatura.setStatus(StatusAssinatura.ATIVA);
        assinatura.setDataInicio(inicio);
        assinatura.setDataFim(fim);
        entityManager.persist(assinatura);
    }
}
