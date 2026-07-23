'use client'

import { useState, useEffect } from 'react'
import type { Article } from '@/lib/articles'
import styles from './ArticleForm.module.css'

const CATS = ['Civil', 'Trabalhista', 'Família', 'Sucessões'] as const

function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

type Props = {
  action: (formData: FormData) => Promise<void>
  article?: Article
}

export default function ArticleForm({ action, article }: Props) {
  const isEdit = Boolean(article)
  const [title, setTitle] = useState(article?.title ?? '')
  const [slug, setSlug]   = useState(article?.slug ?? '')
  const [slugManual, setSlugManual] = useState(isEdit)

  useEffect(() => {
    if (!slugManual) setSlug(slugify(title))
  }, [title, slugManual])

  return (
    <form action={action} className={styles.form}>
      {/* Title */}
      <div className={styles.field}>
        <label htmlFor="title">Título *</label>
        <input
          id="title" name="title" type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Título do artigo"
          required
        />
      </div>

      {/* Slug */}
      <div className={styles.field}>
        <label htmlFor="slug">
          Slug *
          {!slugManual && (
            <span className={styles.auto}>automático</span>
          )}
        </label>
        <input
          id="slug" name="slug" type="text"
          value={slug}
          onChange={e => { setSlugManual(true); setSlug(e.target.value) }}
          placeholder="url-do-artigo"
          required
        />
      </div>

      {/* Cat + Read time */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="cat">Categoria *</label>
          <select id="cat" name="cat" defaultValue={article?.cat ?? ''} required>
            <option value="" disabled>Selecione...</option>
            {CATS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="read_time">Tempo de leitura (min) *</label>
          <input
            id="read_time" name="read_time" type="number"
            min={1} max={60}
            defaultValue={article?.read_time ?? 5}
            required
          />
        </div>
      </div>

      {/* Thumb */}
      <div className={styles.field}>
        <label htmlFor="thumb">URL da imagem de capa</label>
        <input
          id="thumb" name="thumb" type="text"
          defaultValue={article?.thumb ?? ''}
          placeholder="/images/articles/nome-do-artigo.jpg"
        />
      </div>

      {/* Published at + Published */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="published_at">Data de publicação *</label>
          <input
            id="published_at" name="published_at" type="date"
            defaultValue={article?.published_at ?? new Date().toISOString().slice(0, 10)}
            required
          />
        </div>

        <div className={`${styles.field} ${styles.checkField}`}>
          <label htmlFor="published" className={styles.checkLabel}>
            <input
              id="published" name="published" type="checkbox"
              value="true"
              defaultChecked={article?.published ?? false}
              className={styles.checkbox}
            />
            Publicado
          </label>
        </div>
      </div>

      {/* Excerpt */}
      <div className={styles.field}>
        <label htmlFor="excerpt">Resumo * <span className={styles.hint}>(exibido na listagem)</span></label>
        <textarea
          id="excerpt" name="excerpt"
          rows={3}
          maxLength={300}
          defaultValue={article?.excerpt ?? ''}
          placeholder="Breve descrição do artigo..."
          required
        />
      </div>

      {/* Content */}
      <div className={styles.field}>
        <label htmlFor="content">Conteúdo *</label>
        <textarea
          id="content" name="content"
          rows={14}
          defaultValue={article?.content ?? ''}
          placeholder="Conteúdo completo do artigo..."
          required
        />
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <a href="/admin/artigos" className={styles.cancel}>Cancelar</a>
        <button type="submit" className={styles.submit}>
          {isEdit ? 'Salvar alterações' : 'Criar artigo'}
        </button>
      </div>
    </form>
  )
}
