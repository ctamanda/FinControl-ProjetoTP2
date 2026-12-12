-- V23: Carga de demonstração realista para apresentação do dashboard (usuário teste@teste.com)
-- Idempotente: verifica existência do usuário, categorias, contas e transações antes de inserir.

DO $$
DECLARE
    v_usuario_id BIGINT;
    v_cat_alimentacao BIGINT;
    v_cat_transporte  BIGINT;
    v_cat_lazer       BIGINT;
    v_cat_moradia     BIGINT;
    v_cat_salario     BIGINT;
    v_cat_vendas      BIGINT;
    v_conta_nubank    BIGINT;
    v_conta_inter     BIGINT;
    v_conta_carteira  BIGINT;
    v_mes             DATE;
BEGIN
    SELECT id INTO v_usuario_id
    FROM usuario
    WHERE lower(email) = 'teste@teste.com'
    LIMIT 1;

    IF v_usuario_id IS NULL THEN
        RAISE NOTICE 'Usuário teste@teste.com não encontrado; carga de demonstração ignorada.';
        RETURN;
    END IF;

    -- 1. Categorias padrão para o usuário (idempotente)
    INSERT INTO categoria (nome, tipo, cor, icone, usuario_id, datacadastro)
    SELECT c.nome, c.tipo, c.cor, c.icone, v_usuario_id, NOW()
    FROM (VALUES
        ('Alimentação', 'DESPESA', '#FF5733', 'restaurant'),
        ('Moradia',     'DESPESA', '#33FF57', 'home'),
        ('Transporte',  'DESPESA', '#3357FF', 'directions_car'),
        ('Lazer',       'DESPESA', '#FF33A1', 'sports_esports'),
        ('Salário',     'RECEITA', '#28A745', 'payments'),
        ('Vendas',      'RECEITA', '#FFC107', 'storefront')
    ) AS c(nome, tipo, cor, icone)
    ON CONFLICT (nome, usuario_id) DO NOTHING;

    SELECT id INTO v_cat_alimentacao FROM categoria WHERE usuario_id = v_usuario_id AND nome = 'Alimentação';
    SELECT id INTO v_cat_moradia     FROM categoria WHERE usuario_id = v_usuario_id AND nome = 'Moradia';
    SELECT id INTO v_cat_transporte  FROM categoria WHERE usuario_id = v_usuario_id AND nome = 'Transporte';
    SELECT id INTO v_cat_lazer       FROM categoria WHERE usuario_id = v_usuario_id AND nome = 'Lazer';
    SELECT id INTO v_cat_salario     FROM categoria WHERE usuario_id = v_usuario_id AND nome = 'Salário';
    SELECT id INTO v_cat_vendas      FROM categoria WHERE usuario_id = v_usuario_id AND nome = 'Vendas';

    -- 2. Pelo menos 10 contas financeiras (bancos, carteiras, investimentos)
    INSERT INTO conta_financeira (nome, tipo, saldo_inicial, cor, ativa, usuario_id, datacadastro)
    SELECT ct.nome, ct.tipo, ct.saldo_inicial, ct.cor, TRUE, v_usuario_id, NOW()
    FROM (VALUES
        ('Carteira',           'CARTEIRA',       350.00,  '#3B1478'),
        ('Nubank',             'CONTA_CORRENTE', 2400.00, '#820AD1'),
        ('Banco Inter',        'CONTA_CORRENTE', 1850.00, '#FF7A00'),
        ('Itaú Personalité',   'CONTA_CORRENTE', 4200.00, '#EC7000'),
        ('Caixa Econômica',    'POUPANCA',       5500.00, '#005CA9'),
        ('Banco do Brasil',    'CONTA_CORRENTE', 1200.00, '#F6C21C'),
        ('Santander',          'CONTA_CORRENTE', 980.00,  '#CC0000'),
        ('Bradesco',           'POUPANCA',       3100.00, '#CC092F'),
        ('XP Investimentos',   'INVESTIMENTO',   8500.00, '#1C1C1C'),
        ('PicPay',             'OUTRA',          420.00,  '#21C25E')
    ) AS ct(nome, tipo, saldo_inicial, cor)
    WHERE NOT EXISTS (
        SELECT 1 FROM conta_financeira cf
        WHERE cf.usuario_id = v_usuario_id AND lower(cf.nome) = lower(ct.nome)
    );

    SELECT id INTO v_conta_nubank   FROM conta_financeira WHERE usuario_id = v_usuario_id AND nome = 'Nubank'   LIMIT 1;
    SELECT id INTO v_conta_inter    FROM conta_financeira WHERE usuario_id = v_usuario_id AND nome = 'Banco Inter' LIMIT 1;
    SELECT id INTO v_conta_carteira FROM conta_financeira WHERE usuario_id = v_usuario_id AND nome = 'Carteira' LIMIT 1;

    -- 3. Transações pagas de maio a dezembro de 2026 (6 por mês)
    FOR v_mes IN
        SELECT generate_series(DATE '2026-05-01', DATE '2026-12-01', INTERVAL '1 month')::DATE
    LOOP
        INSERT INTO transacao (descricao, valor, data, pago, data_pagamento, conta_id, tipo, id_categoria, usuario_id, datacadastro)
        SELECT t.descricao, t.valor, t.data, TRUE, t.data, t.conta_id, t.tipo, t.cat_id, v_usuario_id, NOW()
        FROM (VALUES
            ('Salário mensal',        6200.00, (v_mes + 4)::DATE,  v_conta_nubank,   'RECEITA', v_cat_salario),
            ('Freela / Vendas extra', 1150.00, (v_mes + 14)::DATE, v_conta_inter,    'RECEITA', v_cat_vendas),
            ('Aluguel e condomínio',  1650.00, (v_mes + 9)::DATE,  v_conta_nubank,   'DESPESA', v_cat_moradia),
            ('Supermercado',           890.00, (v_mes + 11)::DATE, v_conta_inter,    'DESPESA', v_cat_alimentacao),
            ('Combustível e Uber',     420.00, (v_mes + 17)::DATE, v_conta_carteira, 'DESPESA', v_cat_transporte),
            ('Cinema e restaurantes',  360.00, (v_mes + 21)::DATE, v_conta_nubank,   'DESPESA', v_cat_lazer)
        ) AS t(descricao, valor, data, conta_id, tipo, cat_id)
        WHERE NOT EXISTS (
            SELECT 1 FROM transacao tr
            WHERE tr.usuario_id = v_usuario_id
              AND tr.descricao = t.descricao
              AND tr.data = t.data
        );
    END LOOP;

    -- 4. Contas a pagar (pendentes) com vencimento em janeiro de 2027
    INSERT INTO transacao (descricao, valor, data, pago, data_pagamento, conta_id, tipo, id_categoria, usuario_id, datacadastro)
    SELECT p.descricao, p.valor, p.data, FALSE, NULL, p.conta_id, 'DESPESA', p.cat_id, v_usuario_id, NOW()
    FROM (VALUES
        ('Aluguel Janeiro/2027',    1650.00, DATE '2027-01-10', v_conta_nubank, v_cat_moradia),
        ('Fatura Cartão / Mercado',  740.00, DATE '2027-01-15', v_conta_inter,  v_cat_alimentacao),
        ('IPVA / Transporte',        520.00, DATE '2027-01-20', v_conta_nubank, v_cat_transporte),
        ('Assinaturas e Lazer',      180.00, DATE '2027-01-25', v_conta_inter,  v_cat_lazer)
    ) AS p(descricao, valor, data, conta_id, cat_id)
    WHERE NOT EXISTS (
        SELECT 1 FROM transacao tr
        WHERE tr.usuario_id = v_usuario_id
          AND tr.descricao = p.descricao
          AND tr.data = p.data
    );
END $$;
