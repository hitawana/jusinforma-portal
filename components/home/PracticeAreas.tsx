import styles from './PracticeAreas.module.css'

const AREAS = [
  {
    num: '01',
    title: 'Direito Civil',
    desc: 'Contratos, responsabilidade civil, danos morais e materiais. Defendemos seus interesses em negociações e ações judiciais com rigor técnico.',
    pills: ['Contratos', 'Danos Morais', 'Indenizações'],
    icon: <CivilIcon />,
  },
  {
    num: '02',
    title: 'Direito Trabalhista',
    desc: 'Rescisão, horas extras, assédio moral, equiparação salarial e reclamações trabalhistas. Seus direitos como trabalhador em boas mãos.',
    pills: ['Rescisão', 'Assédio Moral', 'Horas Extras'],
    icon: <LaborIcon />,
  },
  {
    num: '03',
    title: 'Direito de Família',
    desc: 'Divórcio, guarda de filhos, pensão alimentícia, adoção e partilha de bens. Conduzimos cada processo com sensibilidade e eficiência.',
    pills: ['Divórcio', 'Guarda', 'Pensão Alimentícia'],
    icon: <FamilyIcon />,
  },
]

export default function PracticeAreas() {
  return (
    <section id="areas" className={`section ${styles.section}`}>
      <div className="wrap">
        <div className="section-head">
          <div className="title-block">
            <p className="eyebrow"><span className="dash" />Especialidades</p>
            <h2>Áreas de Atuação</h2>
          </div>
          <p className="lede">
            Atuamos nas principais áreas do direito que impactam a vida das pessoas.
            Cada caso tratado com dedicação individual e estratégia personalizada.
          </p>
        </div>

        <div className={styles.grid}>
          {AREAS.map(({ num, title, desc, pills, icon }) => (
            <article key={num} className={styles.card}>
              <span className={styles.num}>{num} —</span>

              <div className={styles.iconWrap} aria-hidden="true">
                {icon}
              </div>

              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardDesc}>{desc}</p>

              <div className={styles.pills}>
                {pills.map(p => (
                  <span key={p} className="pill">{p}</span>
                ))}
              </div>

              <a href="#contato" className={styles.more}>Saiba mais →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CivilIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  )
}

function LaborIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}

function FamilyIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
