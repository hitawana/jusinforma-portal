const MONTHS_PT = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
                   'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

export function formatDatePT(iso: string): string {
  if (!iso || !iso.includes('-')) return iso ?? ''
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || m < 1 || m > 12) return iso
  return `${String(d).padStart(2, '0')} ${MONTHS_PT[m - 1]} ${y}`
}
