package br.unitins.tp2.fincontrol.service;

import java.math.BigDecimal;
import java.util.List;

import org.eclipse.microprofile.config.inject.ConfigProperty;

import com.mercadopago.MercadoPagoConfig;
import com.mercadopago.client.preference.PreferenceBackUrlsRequest;
import com.mercadopago.client.preference.PreferenceClient;
import com.mercadopago.client.preference.PreferenceItemRequest;
import com.mercadopago.client.preference.PreferencePayerRequest;
import com.mercadopago.client.preference.PreferenceRequest;
import com.mercadopago.exceptions.MPApiException;
import com.mercadopago.exceptions.MPException;
import com.mercadopago.resources.preference.Preference;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.ws.rs.WebApplicationException;

@ApplicationScoped
public class MercadoPagoService {

    @ConfigProperty(name = "mercadopago.access.token", defaultValue = "SEU_TOKEN_AQUI")
    String accessToken;

    @ConfigProperty(name = "mercadopago.base.url", defaultValue = "http://localhost:4200")
    String baseUrl;

    public String criarPreferencia(String emailUsuario) {
        MercadoPagoConfig.setAccessToken(accessToken);

        PreferenceItemRequest item = PreferenceItemRequest.builder()
                .title("Plano Pro FinControl")
                .quantity(1)
                .currencyId("BRL")
                .unitPrice(new BigDecimal("29.90"))
                .build();

        PreferenceBackUrlsRequest backUrls = PreferenceBackUrlsRequest.builder()
                .success(baseUrl + "/assinatura/sucesso")
                .failure(baseUrl + "/assinatura/erro")
                .pending(baseUrl + "/assinatura/erro")
                .build();

        PreferencePayerRequest payer = PreferencePayerRequest.builder()
                .email(emailUsuario)
                .build();

        PreferenceRequest request = PreferenceRequest.builder()
                .items(List.of(item))
                .backUrls(backUrls)
                .payer(payer)
                .build();

        try {
            PreferenceClient client = new PreferenceClient();
            Preference preference = client.create(request);
            return preference.getInitPoint();
        } catch (MPApiException e) {
            throw new WebApplicationException(
                    "Erro na API do Mercado Pago: " + e.getApiResponse().getContent(),
                    502);
        } catch (MPException e) {
            throw new WebApplicationException("Erro ao criar preferência no Mercado Pago.", 502);
        }
    }
}
