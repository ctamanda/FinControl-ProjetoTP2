-- V25: ajusta a série histórica de assinaturas Pro e adiciona transações
-- demonstrativas de alto valor para teste@teste.com. Idempotente.

DELETE FROM assinatura a
USING usuario u, plano p
WHERE a.usuario_id = u.id
  AND a.plano_id = p.id
  AND lower(u.email) IN ('teste@teste.com', 'ana.souza@fincontrol.demo')
  AND lower(p.nome) = 'pro'
  AND a.data_inicio >= DATE '2026-11-01'
  AND a.data_inicio < DATE '2026-12-01';

WITH assinantes(email, status, data_inicio, data_fim, dataalteracao) AS (
    VALUES
        ('teste@teste.com',              'ATIVA',     DATE '2026-08-01', DATE '2027-08-01', NULL::timestamp),
        ('ana.souza@fincontrol.demo',    'ATIVA',     DATE '2026-09-01', DATE '2027-09-01', NULL::timestamp),
        ('bruno.lima@fincontrol.demo',   'CANCELADA', DATE '2026-10-01', DATE '2026-10-31', TIMESTAMP '2026-11-01 00:00:00'),
        ('carla.mendes@fincontrol.demo', 'CANCELADA', DATE '2026-10-01', DATE '2026-10-31', TIMESTAMP '2026-11-01 00:00:00')
)
INSERT INTO assinatura (
    usuario_id, plano_id, status, data_inicio, data_fim, datacadastro, dataalteracao
)
SELECT u.id, p.id, s.status, s.data_inicio, s.data_fim, NOW(), s.dataalteracao
FROM assinantes s
JOIN usuario u ON lower(u.email) = s.email AND u.role = 'PESSOAL'
JOIN plano p ON lower(p.nome) = 'pro'
WHERE NOT EXISTS (
    SELECT 1
    FROM assinatura existente
    WHERE existente.usuario_id = u.id
      AND existente.plano_id = p.id
      AND existente.data_inicio = s.data_inicio
);

DO $$
DECLARE
    v_usuario_id BIGINT;
    v_conta_id BIGINT;
BEGIN
    SELECT id INTO v_usuario_id
    FROM usuario
    WHERE lower(email) = 'teste@teste.com'
    LIMIT 1;

    IF v_usuario_id IS NULL THEN
        RAISE NOTICE 'Usuário teste@teste.com não encontrado; transações demonstrativas ignoradas.';
        RETURN;
    END IF;

    INSERT INTO categoria (nome, tipo, cor, icone, usuario_id, datacadastro)
    VALUES
        ('Investimentos', 'DESPESA', '#00695C', 'trending_up', v_usuario_id, NOW()),
        ('Herança recebida', 'RECEITA', '#8E24AA', 'redeem', v_usuario_id, NOW()),
        ('Bônus anual', 'RECEITA', '#F9A825', 'workspace_premium', v_usuario_id, NOW())
    ON CONFLICT (nome, usuario_id) DO NOTHING;

    SELECT id INTO v_conta_id
    FROM conta_financeira
    WHERE usuario_id = v_usuario_id
    ORDER BY CASE WHEN lower(nome) = 'nubank' THEN 0 ELSE 1 END, id
    LIMIT 1;

    IF v_conta_id IS NULL THEN
        RAISE EXCEPTION 'Nenhuma conta financeira encontrada para teste@teste.com.';
    END IF;

    INSERT INTO transacao (
        descricao, valor, data, pago, data_pagamento, conta_id, tipo,
        id_categoria, usuario_id, datacadastro
    )
    SELECT t.descricao, t.valor, t.data, TRUE, t.data, v_conta_id, t.tipo,
           c.id, v_usuario_id, NOW()
    FROM (VALUES
        ('Compra de casa',            350000.00, DATE '2026-05-10', 'DESPESA', 'Moradia'),
        ('Compra de carro',            80000.00, DATE '2026-06-10', 'DESPESA', 'Transporte'),
        ('Venda de imóvel',           250000.00, DATE '2026-07-10', 'RECEITA', 'Vendas'),
        ('Investimento em ações',      50000.00, DATE '2026-08-10', 'DESPESA', 'Investimentos'),
        ('Herança recebida',          150000.00, DATE '2026-09-10', 'RECEITA', 'Herança recebida'),
        ('Compra de terreno',         120000.00, DATE '2026-10-10', 'DESPESA', 'Moradia'),
        ('Venda de carro',             60000.00, DATE '2026-11-10', 'RECEITA', 'Vendas'),
        ('Bônus anual',                30000.00, DATE '2026-12-10', 'RECEITA', 'Bônus anual')
    ) AS t(descricao, valor, data, tipo, categoria)
    JOIN categoria c
      ON c.usuario_id = v_usuario_id
     AND c.nome = t.categoria
     AND c.tipo = t.tipo
    WHERE NOT EXISTS (
        SELECT 1
        FROM transacao existente
        WHERE existente.usuario_id = v_usuario_id
          AND existente.descricao = t.descricao
          AND existente.data = t.data
    );
END $$;
