-- V24: promove duas contas de demonstração ao plano Pro para métricas SaaS.
-- Idempotente: não cria outra assinatura se o usuário já possuir qualquer assinatura.
INSERT INTO assinatura (
    usuario_id,
    plano_id,
    status,
    data_inicio,
    data_fim,
    datacadastro
)
SELECT
    u.id,
    p.id,
    'ATIVA',
    CURRENT_DATE - 15,
    (CURRENT_DATE + INTERVAL '1 year')::date,
    NOW()
FROM usuario u
CROSS JOIN plano p
WHERE lower(u.email) IN (
    'teste@teste.com',
    'ana.souza@fincontrol.demo'
)
  AND u.role = 'PESSOAL'
  AND u.ativo = TRUE
  AND lower(p.nome) = 'pro'
  AND NOT EXISTS (
      SELECT 1
      FROM assinatura a
      WHERE a.usuario_id = u.id
  );
