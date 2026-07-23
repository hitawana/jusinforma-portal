import { loginAction } from './actions'
import styles from './page.module.css'

type Props = { searchParams: { erro?: string } }

export default function AdminLoginPage({ searchParams }: Props) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>
          Advogas<em className={styles.amp}>&amp;</em>Cia
        </div>
        <p className={styles.sub}>Área Administrativa</p>

        {searchParams.erro && (
          <p className={styles.error} role="alert">
            Senha incorreta. Tente novamente.
          </p>
        )}

        <form action={loginAction} className={styles.form}>
          <label htmlFor="password" className={styles.label}>Senha</label>
          <input
            id="password"
            name="password"
            type="password"
            className={styles.input}
            placeholder="••••••••"
            required
            autoFocus
          />
          <button type="submit" className={styles.btn}>Entrar</button>
        </form>
      </div>
    </div>
  )
}
