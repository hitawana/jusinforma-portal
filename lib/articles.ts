/**
 * Camada de dados — Mock com JSON local.
 * Substituir as funções abaixo por chamadas ao Supabase quando configurado.
 * Supabase equivalente: tabela `articles` com as mesmas colunas.
 *
 * ATENÇÃO: escrita em arquivo não funciona em produção Vercel (read-only FS).
 */
import fs from 'fs'
import path from 'path'
export { formatDatePT } from './format'

const DB = path.join(process.cwd(), 'data', 'articles.json')

export type ArticleCat = 'Civil' | 'Trabalhista' | 'Família' | 'Sucessões'

export type Article = {
  id: string
  cat: ArticleCat
  title: string
  slug: string
  excerpt: string
  content: string
  published_at: string  // YYYY-MM-DD
  read_time: number     // minutos
  thumb: string
  published: boolean
  created_at: string    // ISO
  updated_at: string    // ISO
}

// ── helpers ────────────────────────────────────────────────────────────────

function read(): Article[] {
  if (!fs.existsSync(DB)) return []
  return JSON.parse(fs.readFileSync(DB, 'utf-8')) as Article[]
}

function write(rows: Article[]): void {
  fs.writeFileSync(DB, JSON.stringify(rows, null, 2), 'utf-8')
}

// ── queries ────────────────────────────────────────────────────────────────

export async function getPublishedArticles(): Promise<Article[]> {
  return read().filter(a => a.published).sort(
    (a, b) => b.published_at.localeCompare(a.published_at)
  )
}

export async function getAllArticles(): Promise<Article[]> {
  return read().sort((a, b) => b.created_at.localeCompare(a.created_at))
}

export async function getArticleById(id: string): Promise<Article | null> {
  return read().find(a => a.id === id) ?? null
}

// ── mutations ──────────────────────────────────────────────────────────────

export type ArticleInput = Omit<Article, 'id' | 'created_at' | 'updated_at'>

export async function createArticle(data: ArticleInput): Promise<Article> {
  const rows = read()
  const now  = new Date().toISOString()
  const row: Article = {
    ...data,
    id: crypto.randomUUID(),
    created_at: now,
    updated_at: now,
  }
  write([...rows, row])
  return row
}

export async function updateArticle(
  id: string,
  data: Partial<ArticleInput>
): Promise<Article | null> {
  const rows = read()
  const idx  = rows.findIndex(a => a.id === id)
  if (idx === -1) return null
  rows[idx] = { ...rows[idx], ...data, updated_at: new Date().toISOString() }
  write(rows)
  return rows[idx]
}

export async function deleteArticle(id: string): Promise<boolean> {
  const rows     = read()
  const filtered = rows.filter(a => a.id !== id)
  if (filtered.length === rows.length) return false
  write(filtered)
  return true
}
