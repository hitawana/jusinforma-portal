import styles from './Hero.module.css'

const STATS = [
  { value: '15+',  label: 'Anos de Experiência' },
  { value: '800+', label: 'Casos Resolvidos' },
  { value: '04',   label: 'Advogadas Sócias' },
]

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={`wrap ${styles.inner}`}>

        {/* Left — text */}
        <div className={styles.content}>
          <p className="eyebrow">
            <span className="dash" />
            Escritório de Advocacia
          </p>

          <h1 className={styles.h1}>
            Sua causa,<br />
            nossa <em>dedicação</em>
          </h1>

          <p className={styles.lead}>
            Escritório feminino especializado em Direito Civil, Trabalhista e de Família.
            Atendimento humanizado, estratégia sólida e compromisso com cada resultado.
          </p>

          <div className={styles.ctas}>
            <a href="#contato" className="btn btn--gold">Agendar Consulta</a>
            <a href="#areas"   className="btn btn--outline">Nossas Áreas</a>
          </div>

          <div className={styles.stats}>
            {STATS.map(({ value, label }, i) => (
              <div key={label} className={styles.stat}>
                {i > 0 && <div className={styles.statDivider} aria-hidden />}
                <strong className={styles.statValue}>{value}</strong>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — image */}
        <div className={styles.visual}>
          <div className={styles.tag} aria-hidden="true">
            <span className={styles.tagYear}>Desde</span>
            <strong className={styles.tagNum}>2009</strong>
          </div>

          <div className={styles.photo}>
            <div className="ph">
              <div className="ph__label">
                <span>public/images/hero/team.jpg</span>
              </div>
            </div>
          </div>

          <div className={styles.badge} aria-hidden="true">
            <p className={styles.badgeQuote}>
              &ldquo;Justiça com excelência&rdquo;
            </p>
            <span className={styles.badgeWho}>Helena Vasconcelos — Sócia Fundadora</span>
          </div>
        </div>
      </div>
    </section>
  )
}
