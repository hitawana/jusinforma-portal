import styles from './Team.module.css'

const TEAM = [
  {
    name:  'Helena Vasconcelos',
    role:  'Sócia Fundadora',
    area:  'Direito de Família',
    bio:   'Fundadora do escritório em 2009, Helena tem mais de 15 anos de experiência em litígios de família e sucessões. Reconhecida por sua abordagem estratégica e humanizada.',
    oab:   'OAB/SP 123.456',
    edu:   'USP — Especialização em Direito de Família',
    photo: 'public/images/team/helena.jpg',
  },
  {
    name:  'Beatriz Andrade',
    role:  'Sócia',
    area:  'Direito Trabalhista',
    bio:   'Especialista em relações trabalhistas, Beatriz assessora tanto empregados quanto empresas em questões que envolvem rescisão, assédio e acordos coletivos.',
    oab:   'OAB/SP 234.567',
    edu:   'PUC-SP — Mestre em Direito do Trabalho',
    photo: 'public/images/team/beatriz.jpg',
  },
  {
    name:  'Marina Corrêa',
    role:  'Sócia',
    area:  'Direito Civil',
    bio:   'Atuante em contratos, responsabilidade civil e resolução de conflitos, Marina é referência em soluções extrajudiciais que poupam tempo e custo para seus clientes.',
    oab:   'OAB/RJ 345.678',
    edu:   'FGV — Especialização em Direito Contratual',
    photo: 'public/images/team/marina.jpg',
  },
]

export default function Team() {
  return (
    <section id="equipe" className={`section section--cream ${styles.section}`}>
      <div className="wrap">
        <div className="section-head">
          <div className="title-block">
            <p className="eyebrow"><span className="dash" />Nossa Equipe</p>
            <h2>Advogadas Sócias</h2>
          </div>
          <p className="lede">
            Profissionais altamente especializadas, unidas pelo compromisso com a excelência
            jurídica e o atendimento personalizado a cada cliente.
          </p>
        </div>

        <div className={styles.grid}>
          {TEAM.map(({ name, role, area, bio, oab, edu, photo }) => (
            <article key={name} className={styles.card}>
              <div className={styles.photo}>
                <div className="ph">
                  <div className="ph__label"><span>{photo}</span></div>
                </div>
              </div>

              <div className={styles.body}>
                <span className={styles.area}>{area}</span>
                <h3 className={styles.name}>{name}</h3>
                <span className={styles.role}>{role}</span>
                <p className={styles.bio}>{bio}</p>

                <div className={styles.meta}>
                  <span>{oab}</span>
                  <span>{edu}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
