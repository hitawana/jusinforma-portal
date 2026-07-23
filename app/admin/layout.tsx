import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import styles from './layout.module.css'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  async function logout() {
    'use server'
    cookies().delete('admin_token')
    redirect('/admin/login')
  }

  return (
    <div className={styles.shell}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <Link href="/admin/artigos" className={styles.logo}>
          Advogas<em className={styles.amp}>&amp;</em>Cia
          <span className={styles.logoTag}>Admin</span>
        </Link>

        <nav className={styles.nav} aria-label="Menu administrativo">
          <Link href="/admin/artigos" className={styles.navItem}>
            <span className={styles.navIcon} aria-hidden>✦</span>
            Artigos
          </Link>
          <Link href="/" className={styles.navItem} target="_blank" rel="noopener noreferrer">
            <span className={styles.navIcon} aria-hidden>↗</span>
            Ver site
          </Link>
        </nav>

        <form action={logout} className={styles.logoutWrap}>
          <button type="submit" className={styles.logout}>Sair</button>
        </form>
      </aside>

      {/* Content */}
      <main className={styles.content}>{children}</main>
    </div>
  )
}
