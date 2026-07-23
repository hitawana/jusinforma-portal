import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createArticle } from '@/lib/articles'
import ArticleForm from '@/components/admin/ArticleForm'
import styles from './page.module.css'

export default function NovoArtigoPage() {
  async function create(formData: FormData) {
    'use server'

    const published_at = formData.get('published_at') as string
    const read_time    = Number(formData.get('read_time'))

    await createArticle({
      title:        formData.get('title')    as string,
      slug:         formData.get('slug')     as string,
      cat:          formData.get('cat')      as 'Civil' | 'Trabalhista' | 'Família' | 'Sucessões',
      excerpt:      formData.get('excerpt')  as string,
      content:      formData.get('content')  as string,
      thumb:        (formData.get('thumb') as string) || '',
      published_at: published_at || new Date().toISOString().slice(0, 10),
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
        <h1 className={styles.title}>Novo artigo</h1>
      </div>

      <div className={styles.body}>
        <ArticleForm action={create} />
      </div>
    </div>
  )
}
