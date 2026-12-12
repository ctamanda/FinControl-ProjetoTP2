package br.unitins.tp2.fincontrol.service;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.UUID;

import org.junit.jupiter.api.Test;

import br.unitins.tp2.fincontrol.exception.LimitePlanoException;
import br.unitins.tp2.fincontrol.model.Assinatura;
import br.unitins.tp2.fincontrol.model.Categoria;
import br.unitins.tp2.fincontrol.model.ContaFinanceira;
import br.unitins.tp2.fincontrol.model.Plano;
import br.unitins.tp2.fincontrol.model.Role;
import br.unitins.tp2.fincontrol.model.StatusAssinatura;
import br.unitins.tp2.fincontrol.model.TipoCategoria;
import br.unitins.tp2.fincontrol.model.TipoContaFinanceira;
import br.unitins.tp2.fincontrol.model.TipoTransacao;
import br.unitins.tp2.fincontrol.model.Transacao;
import br.unitins.tp2.fincontrol.model.Usuario;
import io.quarkus.test.TestTransaction;
import io.quarkus.test.junit.QuarkusTest;
import jakarta.inject.Inject;
import jakarta.persistence.EntityManager;

@QuarkusTest
class AssinaturaServiceLimitesTest {

    @Inject
    EntityManager entityManager;

    @Inject
    AssinaturaService assinaturaService;

    @Test
    @TestTransaction
    void aplicaLimiteFreeDeContasMesmoSemAssinatura() {
        criarPlano("Free", 2, 50);
        Usuario usuario = criarUsuario();
        criarContas(usuario, 2);
        entityManager.flush();

        assertThrows(LimitePlanoException.class, () -> assinaturaService.validarLimiteContas(usuario));
    }

    @Test
    @TestTransaction
    void assinaturaProExpiradaNaoIgnoraLimitesFree() {
        criarPlano("Free", 2, 50);
        Plano pro = criarPlano("Pro", null, null);
        Usuario usuario = criarUsuario();
        Assinatura assinatura = new Assinatura();
        assinatura.setUsuario(usuario);
        assinatura.setPlano(pro);
        assinatura.setStatus(StatusAssinatura.ATIVA);
        assinatura.setDataInicio(LocalDate.now().minusYears(2));
        assinatura.setDataFim(LocalDate.now().minusYears(1));
        entityManager.persist(assinatura);
        criarContas(usuario, 2);
        entityManager.flush();

        assertThrows(LimitePlanoException.class, () -> assinaturaService.validarLimiteContas(usuario));
    }

    @Test
    @TestTransaction
    void aplicaLimiteFreeDeTransacoesMesmoSemAssinatura() {
        criarPlano("Free", 2, 50);
        Usuario usuario = criarUsuario();
        ContaFinanceira conta = criarConta(usuario, "Conta");
        Categoria categoria = criarCategoria(usuario);
        criarTransacoes(usuario, conta, categoria, 50);
        entityManager.flush();

        assertThrows(LimitePlanoException.class, () -> assinaturaService.validarLimiteTransacoes(usuario));
    }

    @Test
    @TestTransaction
    void planoProPermiteCriarAcimaDosLimitesFree() {
        Plano pro = criarPlano("Pro", null, null);
        Usuario usuario = criarUsuario();
        criarAssinatura(usuario, pro);
        criarContas(usuario, 3);
        ContaFinanceira conta = criarConta(usuario, "Conta de transações");
        Categoria categoria = criarCategoria(usuario);
        criarTransacoes(usuario, conta, categoria, 51);
        entityManager.flush();

        assertDoesNotThrow(() -> assinaturaService.validarLimiteContas(usuario));
        assertDoesNotThrow(() -> assinaturaService.validarLimiteTransacoes(usuario));
    }

    private Plano criarPlano(String nome, Integer limiteContas, Integer limiteTransacoes) {
        Plano plano = new Plano();
        plano.setNome(nome);
        plano.setValorMensal(BigDecimal.ZERO);
        plano.setLimiteContas(limiteContas);
        plano.setLimiteTransacoesMes(limiteTransacoes);
        entityManager.persist(plano);
        return plano;
    }

    private Usuario criarUsuario() {
        Usuario usuario = new Usuario();
        usuario.setEmail("limites-" + UUID.randomUUID() + "@teste.local");
        usuario.setNome("Usuário de teste");
        usuario.setPassword("hash");
        usuario.setRole(Role.PESSOAL);
        entityManager.persist(usuario);
        return usuario;
    }

    private void criarAssinatura(Usuario usuario, Plano plano) {
        Assinatura assinatura = new Assinatura();
        assinatura.setUsuario(usuario);
        assinatura.setPlano(plano);
        assinatura.setStatus(StatusAssinatura.ATIVA);
        assinatura.setDataInicio(LocalDate.now());
        entityManager.persist(assinatura);
    }

    private void criarContas(Usuario usuario, int quantidade) {
        for (int i = 0; i < quantidade; i++) {
            criarConta(usuario, "Conta " + i);
        }
    }

    private ContaFinanceira criarConta(Usuario usuario, String nome) {
        ContaFinanceira conta = new ContaFinanceira();
        conta.setUsuario(usuario);
        conta.setNome(nome);
        conta.setTipo(TipoContaFinanceira.CARTEIRA);
        conta.setSaldoInicial(BigDecimal.ZERO);
        entityManager.persist(conta);
        return conta;
    }

    private Categoria criarCategoria(Usuario usuario) {
        Categoria categoria = new Categoria();
        categoria.setUsuario(usuario);
        categoria.setNome("Despesas");
        categoria.setTipo(TipoCategoria.DESPESA);
        entityManager.persist(categoria);
        return categoria;
    }

    private void criarTransacoes(Usuario usuario, ContaFinanceira conta, Categoria categoria, int quantidade) {
        YearMonth mes = YearMonth.now();
        for (int i = 0; i < quantidade; i++) {
            Transacao transacao = new Transacao();
            transacao.setUsuario(usuario);
            transacao.setConta(conta);
            transacao.setCategoria(categoria);
            transacao.setDescricao("Transação de teste " + i);
            transacao.setValor(BigDecimal.ONE);
            transacao.setData(mes.atDay(1).plusDays(i % mes.lengthOfMonth()));
            transacao.setTipo(TipoTransacao.DESPESA);
            entityManager.persist(transacao);
        }
    }
}
