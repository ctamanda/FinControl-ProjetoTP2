package br.unitins.tp2.fincontrol.repository;

import java.math.BigDecimal;
import java.time.LocalDate;

import br.unitins.tp2.fincontrol.model.Assinatura;
import br.unitins.tp2.fincontrol.model.StatusAssinatura;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;

@ApplicationScoped
public class AssinaturaRepository implements PanacheRepositoryBase<Assinatura, Long> {

    public BigDecimal calcularMrr(LocalDate inicioMes, LocalDate fimMes) {
        BigDecimal soma = getEntityManager().createQuery("""
                select sum(a.plano.valorMensal)
                from Assinatura a
                where (a.status = :statusAtiva
                       or (a.status = :statusCancelada and a.dataFim is not null))
                  and lower(a.plano.nome) = 'pro'
                  and a.dataInicio <= :fimMes
                  and (a.dataFim is null or a.dataFim >= :inicioMes)
                """, BigDecimal.class)
                .setParameter("statusAtiva", StatusAssinatura.ATIVA)
                .setParameter("statusCancelada", StatusAssinatura.CANCELADA)
                .setParameter("inicioMes", inicioMes)
                .setParameter("fimMes", fimMes)
                .getSingleResult();
        return soma != null ? soma : BigDecimal.ZERO;
    }

    public long countVigentesPorNomePlano(String nomePlano, LocalDate inicioMes, LocalDate fimMes) {
        return count(
                "(status = ?1 or (status = ?2 and dataFim is not null)) and lower(plano.nome) = lower(?3) and dataInicio <= ?5 and (dataFim is null or dataFim >= ?4)",
                StatusAssinatura.ATIVA,
                StatusAssinatura.CANCELADA,
                nomePlano,
                inicioMes,
                fimMes);
    }

    public long countCanceladasNoMes(LocalDate inicio, LocalDate fim) {
        return count("status = ?1 and ((dataAlteracao is not null and dataAlteracao >= ?2 and dataAlteracao < ?3) or (dataAlteracao is null and dataFim between ?4 and ?5))",
                StatusAssinatura.CANCELADA,
                inicio.atStartOfDay(),
                fim.plusDays(1).atStartOfDay(),
                inicio,
                fim);
    }

    public long countNovasProNoMes(LocalDate inicio, LocalDate fim) {
        return count("lower(plano.nome) = 'pro' and dataInicio between ?1 and ?2", inicio, fim);
    }

    public java.util.Map<Long, String> buscarPlanosPorUsuarioIds(java.util.List<Long> usuarioIds) {
        if (usuarioIds == null || usuarioIds.isEmpty()) {
            return java.util.Collections.emptyMap();
        }
        java.util.List<Object[]> rows = getEntityManager().createQuery("""
                select a.usuario.id, a.plano.nome
                from Assinatura a
                where a.status = :status and a.usuario.id in :ids
                """, Object[].class)
                .setParameter("status", StatusAssinatura.ATIVA)
                .setParameter("ids", usuarioIds)
                .getResultList();

        java.util.Map<Long, String> mapa = new java.util.HashMap<>();
        for (Object[] r : rows) {
            mapa.put((Long) r[0], (String) r[1]);
        }
        return mapa;
    }
}
