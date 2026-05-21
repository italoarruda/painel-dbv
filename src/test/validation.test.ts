import { describe, it, expect } from "vitest";

// ─── Types (mirrors lib/types.ts) ─────────────────────────────────────────────

type Cargo = "desbravador" | "conselheiro" | "instrutor" | "aspirante" | "diretor";
type StatusMembro = "ativo" | "inativo" | "transferido";
type ClasseNivel = "amigo" | "companheiro" | "pesquisador" | "pioneiro" | "excursionista" | "guia";

interface MembroInput {
  id?: unknown;
  nome?: unknown;
  nascimento?: unknown;
  genero?: unknown;
  cargo?: unknown;
  status?: unknown;
  unidade?: unknown;
}

// ─── Validation helpers ───────────────────────────────────────────────────────

const VALID_CARGOS: Cargo[] = ["desbravador", "conselheiro", "instrutor", "aspirante", "diretor"];
const VALID_STATUS: StatusMembro[] = ["ativo", "inativo", "transferido"];
const VALID_CLASSES: ClasseNivel[] = ["amigo", "companheiro", "pesquisador", "pioneiro", "excursionista", "guia"];

function validateCargo(cargo: unknown): cargo is Cargo {
  return typeof cargo === "string" && VALID_CARGOS.includes(cargo as Cargo);
}

function validateStatus(status: unknown): status is StatusMembro {
  return typeof status === "string" && VALID_STATUS.includes(status as StatusMembro);
}

function validateClasseNivel(classe: unknown): classe is ClasseNivel {
  return typeof classe === "string" && VALID_CLASSES.includes(classe as ClasseNivel);
}

function isSupabaseConfigured(url?: string, key?: string): boolean {
  return (
    typeof url === "string" &&
    url.startsWith("https://") &&
    url.includes(".supabase.") &&
    typeof key === "string" &&
    key.length > 10
  );
}

function validateMembro(m: MembroInput): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!m.id || String(m.id).trim() === "") errors.push("id is required");
  if (!m.nome || String(m.nome).trim() === "") errors.push("nome is required");
  if (!m.nascimento || String(m.nascimento).trim() === "") errors.push("nascimento is required");
  if (m.genero !== "M" && m.genero !== "F") errors.push("genero must be M or F");
  if (!validateCargo(m.cargo)) errors.push("cargo is invalid");
  if (!validateStatus(m.status)) errors.push("status is invalid");
  if (!m.unidade || String(m.unidade).trim() === "") errors.push("unidade is required");

  return { valid: errors.length === 0, errors };
}

// ─── Tests: cargo ─────────────────────────────────────────────────────────────

describe("validateCargo", () => {
  it("'desbravador' é válido", () => expect(validateCargo("desbravador")).toBe(true));
  it("'conselheiro' é válido", () => expect(validateCargo("conselheiro")).toBe(true));
  it("'instrutor' é válido", () => expect(validateCargo("instrutor")).toBe(true));
  it("'aspirante' é válido", () => expect(validateCargo("aspirante")).toBe(true));
  it("'diretor' é válido", () => expect(validateCargo("diretor")).toBe(true));
  it("cargo desconhecido é inválido", () => expect(validateCargo("lider")).toBe(false));
  it("null é inválido", () => expect(validateCargo(null)).toBe(false));
  it("string vazia é inválida", () => expect(validateCargo("")).toBe(false));
});

// ─── Tests: status ────────────────────────────────────────────────────────────

describe("validateStatus", () => {
  it("'ativo' é válido", () => expect(validateStatus("ativo")).toBe(true));
  it("'inativo' é válido", () => expect(validateStatus("inativo")).toBe(true));
  it("'transferido' é válido", () => expect(validateStatus("transferido")).toBe(true));
  it("'suspenso' não é status válido", () => expect(validateStatus("suspenso")).toBe(false));
  it("undefined é inválido", () => expect(validateStatus(undefined)).toBe(false));
});

// ─── Tests: classe nivel ──────────────────────────────────────────────────────

describe("validateClasseNivel", () => {
  it("'amigo' é válido", () => expect(validateClasseNivel("amigo")).toBe(true));
  it("'guia' é válido", () => expect(validateClasseNivel("guia")).toBe(true));
  it("'pioneiro' é válido", () => expect(validateClasseNivel("pioneiro")).toBe(true));
  it("'senior' não é nível válido", () => expect(validateClasseNivel("senior")).toBe(false));
  it("null é inválido", () => expect(validateClasseNivel(null)).toBe(false));
});

// ─── Tests: Supabase client guard ─────────────────────────────────────────────

describe("isSupabaseConfigured", () => {
  it("URL e key válidos → configurado", () => {
    expect(isSupabaseConfigured("https://abc.supabase.co", "anon-key-long-enough")).toBe(true);
  });

  it("URL sem supabase no hostname é rejeitada", () => {
    expect(isSupabaseConfigured("https://myapp.example.com", "anon-key-long-enough")).toBe(false);
  });

  it("URL undefined → não configurado", () => {
    expect(isSupabaseConfigured(undefined, "anon-key-long-enough")).toBe(false);
  });

  it("key curta demais é rejeitada", () => {
    expect(isSupabaseConfigured("https://abc.supabase.co", "abc")).toBe(false);
  });

  it("key undefined → não configurado", () => {
    expect(isSupabaseConfigured("https://abc.supabase.co", undefined)).toBe(false);
  });
});

// ─── Tests: validateMembro ────────────────────────────────────────────────────

describe("validateMembro", () => {
  const validMembro: MembroInput = {
    id: "uuid-001",
    nome: "Lucas Ferreira",
    nascimento: "2010-05-15",
    genero: "M",
    cargo: "desbravador",
    status: "ativo",
    unidade: "Unidade Norte",
  };

  it("membro válido é aceito", () => {
    const { valid } = validateMembro(validMembro);
    expect(valid).toBe(true);
  });

  it("nome ausente gera erro", () => {
    const { errors } = validateMembro({ ...validMembro, nome: "" });
    expect(errors).toContain("nome is required");
  });

  it("gênero inválido gera erro", () => {
    const { errors } = validateMembro({ ...validMembro, genero: "X" });
    expect(errors).toContain("genero must be M or F");
  });

  it("cargo inválido gera erro", () => {
    const { errors } = validateMembro({ ...validMembro, cargo: "desconhecido" });
    expect(errors).toContain("cargo is invalid");
  });

  it("status inválido gera erro", () => {
    const { errors } = validateMembro({ ...validMembro, status: "pendente" });
    expect(errors).toContain("status is invalid");
  });

  it("registro vazio gera múltiplos erros", () => {
    const { valid, errors } = validateMembro({});
    expect(valid).toBe(false);
    expect(errors.length).toBeGreaterThan(3);
  });
});
