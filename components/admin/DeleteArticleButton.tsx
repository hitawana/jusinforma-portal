'use client'

import styles from './DeleteArticleButton.module.css'

type Props = {
  id: string
  title: string
  action: (formData: FormData) => Promise<void>
}

export default function DeleteArticleButton({ id, title, action }: Props) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className={styles.btn}
        onClick={e => {
          if (!confirm(`Excluir "${title}"?`)) e.preventDefault()
        }}
      >
        Excluir
      </button>
    </form>
  )
}
