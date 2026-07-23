import { NextResponse } from 'next/server'

export interface ContactPayload {
  name: string
  phone: string
  email: string
  area: string
  message: string
}

export async function POST(request: Request) {
  try {
    const body: ContactPayload = await request.json()

    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { success: false, error: 'Campos obrigatórios ausentes.' },
        { status: 400 }
      )
    }

    // TODO: integrar Supabase (inserir lead) + envio de e-mail (Resend/SendGrid)
    console.log('[contact]', body)

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { success: false, error: 'Erro interno. Tente novamente.' },
      { status: 500 }
    )
  }
}
