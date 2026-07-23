'use client'

import { useState, type FormEvent } from 'react'
import styles from './ContactForm.module.css'

const AREAS = [
  'Direito Civil',
  'Direito Trabalhista',
  'Direito de Família',
  'Inventário e Herança',
  'Outra',
]

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactForm() {
  const [status, setStatus]       = useState<Status>('idle')
  const [successName, setSuccessName] = useState('')
  const [successArea, setSuccessArea] = useState('')
  const [errorMsg, setErrorMsg]   = useState('')

  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    setErrorMsg('')

    const fd = new FormData(e.currentTarget)
    const payload = {
      name:    fd.get('name')    as string,
      phone:   fd.get('phone')   as string,
      email:   fd.get('email')   as string,
      area:    fd.get('area')    as string,
      message: fd.get('message') as string,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.error ?? 'Erro desconhecido.')
      setSuccessName(payload.name)
      setSuccessArea(payload.area)
      setStatus('success')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erro ao enviar. Tente novamente.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    const waMsg = encodeURIComponent(
      `Olá! Sou ${successName} e preciso de ajuda com ${successArea || 'questão jurídica'}.`
    )
    return (
      <section id="contato" className={styles.section}>
        <div className={styles.left}>
          <div className={styles.successInner}>
            <h2 className={styles.successTitle}>Mensagem Enviada!</h2>
            <p className={styles.successDesc}>
              Obrigada pelo contato, <strong>{successName}</strong>.
              Nossa equipe retornará em até 24 horas úteis.
            </p>
            <a href={`https://wa.me/${number}?text=${waMsg}`}
              target="_blank" rel="noopener noreferrer"
              className="btn btn--whatsapp">
              Falar pelo WhatsApp
            </a>
            <button onClick={() => setStatus('idle')} className={styles.reset}>
              Enviar outra mensagem
            </button>
          </div>
        </div>
        <div className={styles.right} />
      </section>
    )
  }

  return (
    <section id="contato" className={styles.section}>

      {/* Left — ink bg */}
      <div className={styles.left}>
        <div className={styles.leftInner}>
          <p className="eyebrow eyebrow--cream"><span className="dash" />Entre em Contato</p>
          <h2 className={styles.h2}>Agende sua<br />consulta</h2>

          <dl className={styles.info}>
            <div>
              <dt>WhatsApp</dt>
              <dd><a href={`tel:+${number}`}>(11) 9 9999-9999</a></dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd><a href="mailto:contato@advogasecia.adv.br">contato@advogasecia.adv.br</a></dd>
            </div>
            <div>
              <dt>Endereço</dt>
              <dd>Rua das Flores, 123 — São Paulo/SP</dd>
            </div>
            <div>
              <dt>Horário</dt>
              <dd>Segunda a Sexta, 9h às 18h</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Right — white form */}
      <div className={styles.right}>
        <form className={styles.form} noValidate onSubmit={handleSubmit}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="name">Nome completo *</label>
              <input id="name" name="name" type="text"
                placeholder="Seu nome" required disabled={status === 'submitting'} />
            </div>
            <div className={styles.field}>
              <label htmlFor="phone">Telefone *</label>
              <input id="phone" name="phone" type="tel"
                placeholder="(11) 9 9999-9999" required disabled={status === 'submitting'} />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="email">E-mail *</label>
            <input id="email" name="email" type="email"
              placeholder="seu@email.com" required disabled={status === 'submitting'} />
          </div>

          <div className={styles.field}>
            <label htmlFor="area">Área de interesse</label>
            <select id="area" name="area" disabled={status === 'submitting'}>
              <option value="">Selecione uma área...</option>
              {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="message">Descreva sua situação *</label>
            <textarea id="message" name="message"
              placeholder="Conte-nos o que está acontecendo..."
              required disabled={status === 'submitting'} />
          </div>

          {status === 'error' && (
            <p className={styles.error} role="alert">{errorMsg}</p>
          )}

          <div className={styles.formActions}>
            <button type="button" className="btn btn--outline"
              onClick={() => (document.querySelector('form') as HTMLFormElement)?.reset()}>
              Limpar
            </button>
            <button type="submit" className="btn btn--whatsapp"
              disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Enviando...' : 'Enviar Mensagem'}
            </button>
          </div>
        </form>
      </div>

    </section>
  )
}
