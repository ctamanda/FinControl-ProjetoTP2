package br.unitins.tp2.fincontrol.repository;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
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
class AssinaturaRepositoryTest {

    @Inject
    EntityManager entityManager;

    @Inject
    AssinaturaRepository assinaturaRepository;

    @Test
    @TestTransaction
    void calculaMrrSomenteComAssinaturasVigentesNoMesConsultado() {
        Plano planoPro = new Plano();
        planoPro.setNome("Pro");
        planoPro.setValorMensal(new BigDecimal("29.90"));
        entityManager.persist(planoPro);

        criarAssinatura(planoPro, LocalDate.of(2026, 4, 15), LocalDate.of(2026, 6, 15));
        criarAssinatura(planoPro, LocalDate.of(2026, 11, 27), LocalDate.of(2027, 12, 12));
        entityManager.flush();

        LocalDate inicioMaio = LocalDate.of(2026, 5, 1);
        LocalDate fimMaio = LocalDate.of(2026, 5, 31);

        BigDecimal mrr = assinaturaRepository.calcularMrr(inicioMaio, fimMaio);
        long assinantesPro = assinaturaRepository.countVigentesPorNomePlano("Pro", inicioMaio, fimMaio);

        assertEquals(0, mrr.compareTo(new BigDecimal("29.90")));
        assertEquals(1, assinantesPro);
    }

    @Test
    @TestTransaction
    void contaAssinaturasCanceladasNoUltimoMesDeVigenciaENoMesDaCancelacao() {
        Plano planoPro = new Plano();
        planoPro.setNome("Pro");
        planoPro.setValorMensal(new BigDecimal("29.90"));
        entityManager.persist(planoPro);

        criarAssinatura(planoPro, LocalDate.of(2026, 8, 1), LocalDate.of(2027, 8, 1));
        criarAssinatura(planoPro, LocalDate.of(2026, 9, 1), LocalDate.of(2027, 9, 1));
        Assinatura canceladaUm = criarAssinatura(
                planoPro, LocalDate.of(2026, 10, 1), LocalDate.of(2026, 10, 31), StatusAssinatura.CANCELADA);
        Assinatura canceladaDois = criarAssinatura(
                planoPro, LocalDate.of(2026, 10, 1), LocalDate.of(2026, 10, 31), StatusAssinatura.CANCELADA);
        entityManager.flush();

        LocalDateTime novembroPrimeiro = LocalDate.of(2026, 11, 1).atStartOfDay();
        entityManager.createNativeQuery("UPDATE assinatura SET dataalteracao = :data WHERE id IN (:id1, :id2)")
                .setParameter("data", novembroPrimeiro)
                .setParameter("id1", canceladaUm.getId())
                .setParameter("id2", canceladaDois.getId())
                .executeUpdate();

        LocalDate inicioOutubro = LocalDate.of(2026, 10, 1);
        LocalDate fimOutubro = LocalDate.of(2026, 10, 31);
        LocalDate inicioNovembro = LocalDate.of(2026, 11, 1);
        LocalDate fimNovembro = LocalDate.of(2026, 11, 30);

        assertEquals(4, assinaturaRepository.countVigentesPorNomePlano("Pro", inicioOutubro, fimOutubro));
        assertEquals(2, assinaturaRepository.countVigentesPorNomePlano("Pro", inicioNovembro, fimNovembro));
        assertEquals(0, assinaturaRepository.calcularMrr(inicioOutubro, fimOutubro)
                .compareTo(new BigDecimal("119.60")));
        assertEquals(0, assinaturaRepository.calcularMrr(inicioNovembro, fimNovembro)
                .compareTo(new BigDecimal("59.80")));
        assertEquals(0, assinaturaRepository.countCanceladasNoMes(inicioOutubro, fimOutubro));
        assertEquals(2, assinaturaRepository.countCanceladasNoMes(inicioNovembro, fimNovembro));
    }

    private Assinatura criarAssinatura(Plano plano, LocalDate inicio, LocalDate fim) {
        return criarAssinatura(plano, inicio, fim, StatusAssinatura.ATIVA);
    }

    private Assinatura criarAssinatura(Plano plano, LocalDate inicio, LocalDate fim, StatusAssinatura status) {
        Usuario usuario = new Usuario();
        usuario.setEmail("mrr-" + UUID.randomUUID() + "@teste.local");
        usuario.setNome("Usuário de teste MRR");
        usuario.setPassword("hash");
        usuario.setRole(Role.PESSOAL);
        entityManager.persist(usuario);

        Assinatura assinatura = new Assinatura();
        assinatura.setUsuario(usuario);
        assinatura.setPlano(plano);
        assinatura.setStatus(status);
        assinatura.setDataInicio(inicio);
        assinatura.setDataFim(fim);
        entityManager.persist(assinatura);
        return assinatura;
    }
}
