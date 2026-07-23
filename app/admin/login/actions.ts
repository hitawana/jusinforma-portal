'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function loginAction(formData: FormData) {
  const password       = formData.get('password') as string
  const adminPassword  = process.env.ADMIN_PASSWORD
  const sessionSecret  = process.env.ADMIN_SESSION_SECRET

  if (!adminPassword || password !== adminPassword) {
    redirect('/admin/login?erro=1')
  }

  cookies().set('admin_token', sessionSecret!, {
    httpOnly: true,
    secure:   process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge:   60 * 60 * 8, // 8 horas
    path:     '/',
  })

  redirect('/admin/artigos')
}
