-- ============================================================
-- Painel DBV — Schema Supabase
-- ============================================================

-- Tipos enumerados
CREATE TYPE cargo_membro AS ENUM ('desbravador','conselheiro','instrutor','aspirante','diretor');
CREATE TYPE status_membro AS ENUM ('ativo','inativo','transferido');
CREATE TYPE classe_nivel AS ENUM ('amigo','companheiro','pesquisador','pioneiro','excursionista','guia');
CREATE TYPE status_especialidade AS ENUM ('em_andamento','concluida');
CREATE TYPE tipo_evento AS ENUM ('reuniao','acampamento','momento_classes','quiz_biblia','quiz_livro_ano','outro');

-- Clubes
CREATE TABLE clubes (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome       TEXT NOT NULL,
  regiao     TEXT,
  diretor_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Unidades
CREATE TABLE unidades (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clube_id   UUID NOT NULL REFERENCES clubes(id) ON DELETE CASCADE,
  nome       TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Membros
CREATE TABLE membros (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clube_id        UUID NOT NULL REFERENCES clubes(id) ON DELETE CASCADE,
  unidade_id      UUID REFERENCES unidades(id),
  nome_completo   TEXT NOT NULL,
  data_nascimento DATE,
  genero          CHAR(1) CHECK (genero IN ('M','F')),
  cargo           cargo_membro NOT NULL DEFAULT 'desbravador',
  status          status_membro NOT NULL DEFAULT 'ativo',
  classe_atual    classe_nivel,
  data_entrada    DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Progresso de classe e Classe Bíblica por membro
CREATE TABLE progresso_classes (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  membro_id          UUID NOT NULL REFERENCES membros(id) ON DELETE CASCADE,
  classe             classe_nivel NOT NULL,
  iniciada_em        DATE,
  concluida_em       DATE,
  classe_biblica_pct NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (classe_biblica_pct BETWEEN 0 AND 100),
  UNIQUE(membro_id, classe)
);

-- Catálogo de especialidades
CREATE TABLE especialidades (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome      TEXT NOT NULL,
  categoria TEXT NOT NULL,
  nivel     INT NOT NULL DEFAULT 1 CHECK (nivel IN (1,2,3))
);

-- Especialidades por membro
CREATE TABLE membros_especialidades (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  membro_id        UUID NOT NULL REFERENCES membros(id) ON DELETE CASCADE,
  especialidade_id UUID NOT NULL REFERENCES especialidades(id),
  status           status_especialidade NOT NULL DEFAULT 'em_andamento',
  iniciada_em      DATE,
  concluida_em     DATE,
  UNIQUE(membro_id, especialidade_id)
);

-- Certificações de liderança (catálogo fixo)
CREATE TABLE certificacoes (
  id     SERIAL PRIMARY KEY,
  nome   TEXT NOT NULL UNIQUE,
  nivel  INT NOT NULL CHECK (nivel IN (1,2,3))
);

INSERT INTO certificacoes (nome, nivel) VALUES
  ('Cartão de Líder', 1),
  ('Líder Master', 2),
  ('Líder Master Avançado', 3);

-- Certificações por membro
CREATE TABLE membros_certificacoes (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  membro_id       UUID NOT NULL REFERENCES membros(id) ON DELETE CASCADE,
  certificacao_id INT  NOT NULL REFERENCES certificacoes(id),
  em_andamento    BOOLEAN NOT NULL DEFAULT false,
  concluida_em    DATE,
  UNIQUE(membro_id, certificacao_id)
);

-- Eventos
CREATE TABLE eventos (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clube_id    UUID NOT NULL REFERENCES clubes(id) ON DELETE CASCADE,
  nome        TEXT NOT NULL,
  tipo        tipo_evento NOT NULL,
  data_evento DATE NOT NULL,
  local       TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Presenças (uma linha por membro por evento)
CREATE TABLE presencas (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  evento_id UUID NOT NULL REFERENCES eventos(id) ON DELETE CASCADE,
  membro_id UUID NOT NULL REFERENCES membros(id) ON DELETE CASCADE,
  presente  BOOLEAN NOT NULL DEFAULT false,
  UNIQUE(evento_id, membro_id)
);

-- Resultados de quiz por unidade
CREATE TABLE quiz_resultados (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  evento_id   UUID REFERENCES eventos(id),
  unidade_id  UUID NOT NULL REFERENCES unidades(id),
  tipo        TEXT NOT NULL CHECK (tipo IN ('biblia','livro_ano')),
  pontuacao   NUMERIC(5,2) NOT NULL,
  max_pontos  NUMERIC(5,2) NOT NULL DEFAULT 100,
  data        DATE NOT NULL DEFAULT CURRENT_DATE
);

-- ── Índices ──────────────────────────────────────────────────
CREATE INDEX idx_membros_clube    ON membros(clube_id);
CREATE INDEX idx_membros_unidade  ON membros(unidade_id);
CREATE INDEX idx_membros_status   ON membros(status);
CREATE INDEX idx_presencas_evento ON presencas(evento_id);
CREATE INDEX idx_presencas_membro ON presencas(membro_id);
CREATE INDEX idx_eventos_clube    ON eventos(clube_id, data_evento);
CREATE INDEX idx_esp_membro       ON membros_especialidades(membro_id);
CREATE INDEX idx_esp_status       ON membros_especialidades(status);

-- ── Row-Level Security ────────────────────────────────────────
ALTER TABLE clubes                ENABLE ROW LEVEL SECURITY;
ALTER TABLE unidades              ENABLE ROW LEVEL SECURITY;
ALTER TABLE membros               ENABLE ROW LEVEL SECURITY;
ALTER TABLE progresso_classes     ENABLE ROW LEVEL SECURITY;
ALTER TABLE especialidades        ENABLE ROW LEVEL SECURITY;
ALTER TABLE membros_especialidades ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificacoes         ENABLE ROW LEVEL SECURITY;
ALTER TABLE membros_certificacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE eventos               ENABLE ROW LEVEL SECURITY;
ALTER TABLE presencas             ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_resultados       ENABLE ROW LEVEL SECURITY;

-- Política: cada usuário acessa apenas dados do seu clube
-- (o clube do usuário é determinado pela coluna diretor_id ou por uma tabela de membros de acesso)

CREATE POLICY "diretor acessa seu clube" ON clubes
  FOR ALL USING (diretor_id = auth.uid());

CREATE POLICY "acesso via clube" ON unidades
  FOR ALL USING (clube_id IN (SELECT id FROM clubes WHERE diretor_id = auth.uid()));

CREATE POLICY "acesso via clube" ON membros
  FOR ALL USING (clube_id IN (SELECT id FROM clubes WHERE diretor_id = auth.uid()));

CREATE POLICY "acesso via membro" ON progresso_classes
  FOR ALL USING (membro_id IN (SELECT id FROM membros WHERE clube_id IN (SELECT id FROM clubes WHERE diretor_id = auth.uid())));

CREATE POLICY "leitura livre" ON especialidades
  FOR SELECT USING (true);

CREATE POLICY "acesso via membro" ON membros_especialidades
  FOR ALL USING (membro_id IN (SELECT id FROM membros WHERE clube_id IN (SELECT id FROM clubes WHERE diretor_id = auth.uid())));

CREATE POLICY "leitura livre" ON certificacoes
  FOR SELECT USING (true);

CREATE POLICY "acesso via membro" ON membros_certificacoes
  FOR ALL USING (membro_id IN (SELECT id FROM membros WHERE clube_id IN (SELECT id FROM clubes WHERE diretor_id = auth.uid())));

CREATE POLICY "acesso via clube" ON eventos
  FOR ALL USING (clube_id IN (SELECT id FROM clubes WHERE diretor_id = auth.uid()));

CREATE POLICY "acesso via evento" ON presencas
  FOR ALL USING (evento_id IN (SELECT id FROM eventos WHERE clube_id IN (SELECT id FROM clubes WHERE diretor_id = auth.uid())));

CREATE POLICY "acesso via unidade" ON quiz_resultados
  FOR ALL USING (unidade_id IN (SELECT id FROM unidades WHERE clube_id IN (SELECT id FROM clubes WHERE diretor_id = auth.uid())));
