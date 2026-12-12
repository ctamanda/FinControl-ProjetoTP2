package br.unitins.tp2.fincontrol.service;

import java.time.YearMonth;

import br.unitins.tp2.fincontrol.dto.MetricasSaasResponseDTO;

public interface MetricasSaasService {

    MetricasSaasResponseDTO calcularMetricas(YearMonth mes);
}
