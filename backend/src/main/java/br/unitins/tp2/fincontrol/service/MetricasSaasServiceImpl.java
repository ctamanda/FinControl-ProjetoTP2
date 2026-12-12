package br.unitins.tp2.fincontrol.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;

import br.unitins.tp2.fincontrol.dto.MetricasSaasResponseDTO;
import br.unitins.tp2.fincontrol.repository.AssinaturaRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

@ApplicationScoped
public class MetricasSaasServiceImpl implements MetricasSaasService {

    @Inject
    AssinaturaRepository assinaturaRepository;

    @Override
    public MetricasSaasResponseDTO calcularMetricas(YearMonth mes) {
        LocalDate inicioMes = mes.atDay(1);
        LocalDate fimMes = mes.atEndOfMonth();
        BigDecimal mrr = assinaturaRepository.calcularMrr(inicioMes, fimMes);

        long totalUsuariosPro = assinaturaRepository.countVigentesPorNomePlano("Pro", inicioMes, fimMes);
        long totalUsuariosFree = assinaturaRepository.countVigentesPorNomePlano("Free", inicioMes, fimMes);

        long contasComAssinaturaNoMes = totalUsuariosPro + totalUsuariosFree;

        double taxaConversao = contasComAssinaturaNoMes > 0
                ? ((double) totalUsuariosPro / contasComAssinaturaNoMes) * 100.0
                : 0.0;

        long churn = assinaturaRepository.countCanceladasNoMes(inicioMes, fimMes);
        long novasNoMes = assinaturaRepository.countNovasProNoMes(inicioMes, fimMes);

        long assinantesInicioMes = (totalUsuariosPro - novasNoMes) + churn;
        if (assinantesInicioMes <= 0 && totalUsuariosPro > 0) {
            assinantesInicioMes = totalUsuariosPro;
        }

        double taxaChurn = assinantesInicioMes > 0
                ? ((double) churn / assinantesInicioMes) * 100.0
                : 0.0;

        BigDecimal ticketMedio = totalUsuariosPro > 0
                ? mrr.divide(BigDecimal.valueOf(totalUsuariosPro), 2, java.math.RoundingMode.HALF_UP)
                : BigDecimal.valueOf(29.90);

        return new MetricasSaasResponseDTO(
                mrr,
                taxaConversao,
                churn,
                totalUsuariosPro,
                totalUsuariosFree,
                taxaChurn,
                assinantesInicioMes,
                novasNoMes,
                ticketMedio
        );
    }
}
