import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <div className={styles.content}>
        <p className="eyebrow"><span className="dash" />Erro</p>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Página não encontrada</h2>
        <p className={styles.desc}>
          A página que você procura não existe ou foi movida.
        </p>
        <div className={styles.actions}>
          <a href="/" className="btn btn--gold">Voltar ao início</a>
          <a href="#contato" className="btn btn--outline">Fale conosco</a>
        </div>
      </div>
    </div>
  )
}
