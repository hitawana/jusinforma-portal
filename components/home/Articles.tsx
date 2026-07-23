import { getPublishedArticles } from '@/lib/articles'
import ArticlesClient from './ArticlesClient'
import styles from './Articles.module.css'

export default async function Articles() {
  const articles = await getPublishedArticles()

  return (
    <section id="artigos" className={`section ${styles.section}`}>
      <div className="wrap">
        <div className="section-head">
          <div className="title-block">
            <p className="eyebrow"><span className="dash" />Conteúdo Jurídico</p>
            <h2>Artigos</h2>
          </div>
          <p className="lede">
            Informação de qualidade para que você compreenda seus direitos
            antes mesmo de iniciar uma consulta.
          </p>
        </div>

        <ArticlesClient articles={articles} />
      </div>
    </section>
  )
}
