import Link from 'next/link'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getAllArticles, deleteArticle, formatDatePT } from '@/lib/articles'
import DeleteArticleButton from '@/components/admin/DeleteArticleButton'
import styles from './page.module.css'

export const dynamic = 'force-dynamic'

export default async function AdminArtigosPage() {
  const articles = await getAllArticles()

  const published = articles.filter(a => a.published).length
  const drafts    = articles.length - published

  async function deleteAction(formData: FormData) {
    'use server'
    const id = formData.get('id') as string
    await deleteArticle(id)
    revalidatePath('/')
    revalidatePath('/admin/artigos')
    redirect('/admin/artigos')
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Artigos</h1>
          <p className={styles.meta}>
            <span className={styles.badge}>{published} publicados</span>
            {drafts > 0 && <span className={`${styles.badge} ${styles.badgeDraft}`}>{drafts} rascunhos</span>}
          </p>
        </div>
        <Link href="/admin/artigos/novo" className={styles.btnNew}>
          + Novo artigo
        </Link>
      </div>

      {/* Empty state */}
      {articles.length === 0 && (
        <div className={styles.empty}>
          <p>Nenhum artigo cadastrado ainda.</p>
          <Link href="/admin/artigos/novo" className={styles.btnNew}>
            Criar primeiro artigo
          </Link>
        </div>
      )}

      {/* Table */}
      {articles.length > 0 && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Título</th>
                <th>Categoria</th>
                <th>Status</th>
                <th>Publicação</th>
                <th>Leitura</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {articles.map(article => (
                <tr key={article.id}>
                  <td>
                    <span className={styles.articleTitle}>{article.title}</span>
                    <span className={styles.slug}>{article.slug}</span>
                  </td>
                  <td>
                    <span className={`${styles.cat} ${styles[`cat${article.cat.replace(/\s/g, '')}`]}`}>
                      {article.cat}
                    </span>
                  </td>
                  <td>
                    <span className={`${styles.status} ${article.published ? styles.statusPublished : styles.statusDraft}`}>
                      {article.published ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>
                  <td className={styles.dateCell}>
                    {formatDatePT(article.published_at)}
                  </td>
                  <td className={styles.dateCell}>
                    {article.read_time} min
                  </td>
                  <td>
                    <div className={styles.rowActions}>
                      <Link
                        href={`/admin/artigos/${article.id}/editar`}
                        className={styles.actionEdit}
                      >
                        Editar
                      </Link>
                      <DeleteArticleButton
                        id={article.id}
                        title={article.title}
                        action={deleteAction}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
