'use client'

import { useState } from 'react'
import type { Article } from '@/lib/articles'
import { formatDatePT } from '@/lib/format'
import styles from './Articles.module.css'

const FILTERS = ['Todos', 'Civil', 'Trabalhista', 'Família', 'Sucessões'] as const
type Filter = typeof FILTERS[number]

export default function ArticlesClient({ articles }: { articles: Article[] }) {
  const [active, setActive] = useState<Filter>('Todos')

  const filtered = active === 'Todos'
    ? articles
    : articles.filter(a => a.cat === active)

  return (
    <>
      {/* Filter pills */}
      <div className={styles.filters} role="group" aria-label="Filtrar artigos">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`${styles.filter} ${active === f ? styles.filterActive : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className={styles.empty}>Nenhum artigo nesta categoria ainda.</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map(article => (
            <article key={article.id} className={styles.card}>
              <div className={styles.thumb}>
                <div className="ph">
                  <div className="ph__label">
                    <span>{article.thumb || 'Imagem do artigo'}</span>
                  </div>
                </div>
              </div>

              <div className={styles.cardBody}>
                <span className="pill pill--gold">{article.cat}</span>
                <h3 className={styles.cardTitle}>{article.title}</h3>
                <div className={styles.meta}>
                  <span>{formatDatePT(article.published_at)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.read_time} min de leitura</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
