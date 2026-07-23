import styles from './About.module.css'

const STATS = [
  { value: '2009', label: 'Fundação' },
  { value: '96%',  label: 'Satisfação' },
  { value: 'SP·RJ', label: 'Atuação' },
]

export default function About() {
  return (
    <section id="sobre" className={`section section--cream ${styles.section}`}>
      <div className="wrap">
        <div className={styles.grid}>

          {/* Image */}
          <div className={styles.imageCol}>
            <div className={styles.photo}>
              <div className="ph">
                <div className="ph__label">
                  <span>public/images/team/helena.jpg</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className={styles.textCol}>
            <p className="eyebrow"><span className="dash" />Quem Somos</p>

            <h2 className={styles.h2}>
              Mais de 15 anos<br />
              de advocacia com propósito
            </h2>

            <blockquote className={styles.quote}>
              &ldquo;Acreditamos que a advocacia vai além dos processos — é sobre
              garantir que cada pessoa receba a proteção que merece.&rdquo;
            </blockquote>

            <p className={styles.body}>
              Fundado em 2009, o Advogas&amp;Cia reúne advogadas especialistas comprometidas
              com atendimento humanizado e resultados concretos. Atuamos em São Paulo e Rio de Janeiro
              com foco em Direito Civil, Trabalhista e de Família.
            </p>

            <div className={styles.statsRow}>
              {STATS.map(({ value, label }, i) => (
                <div key={label} className={styles.stat}>
                  {i > 0 && <div className={styles.statDivider} aria-hidden />}
                  <strong className={styles.statValue}>{value}</strong>
                  <span className={styles.statLabel}>{label}</span>
                </div>
              ))}
            </div>

            <div className={styles.actions}>
              <a href="#contato" className="btn btn--gold">Fale Conosco</a>
              <a href="#equipe"  className="btn btn--outline">Conheça a Equipe</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
