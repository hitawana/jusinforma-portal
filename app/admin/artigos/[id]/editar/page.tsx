import { notFound, redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { getArticleById, updateArticle } from '@/lib/articles'
import ArticleForm from '@/components/admin/ArticleForm'
import styles from '../../novo/page.module.css'

type Props = { params: { id: string } }

export default async function EditarArtigoPage({ params }: Props) {
  const article = await getArticleById(params.id)
  if (!article) notFound()

  async function update(formData: FormData) {
    'use server'

    const read_time = Number(formData.get('read_time'))

    await updateArticle(params.id, {
      title:        formData.get('title')    as string,
      slug:         formData.get('slug')     as string,
      cat:          formData.get('cat')      as 'Civil' | 'Trabalhista' | 'Família' | 'Sucessões',
      excerpt:      formData.get('excerpt')  as string,
      content:      formData.get('content')  as string,
      thumb:        (formData.get('thumb') as string) || '',
      published_at: formData.get('published_at') as string,
      read_time:    isNaN(read_time) ? 5 : read_time,
      published:    formData.get('published') === 'true',
    })

    revalidatePath('/')
    revalidatePath('/admin/artigos')
    redirect('/admin/artigos')
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <a href="/admin/artigos" className={styles.back}>← Artigos</a>
        <h1 className={styles.title}>Editar artigo</h1>
      </div>

      <div className={styles.body}>
        <ArticleForm action={update} article={article} />
      </div>
    </div>
  )
}
