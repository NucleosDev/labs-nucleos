// app/api/auth/login/route.ts
import { NextResponse } from 'next/server';
import { validateLogin } from '@/app/lib/logins';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Validar credenciais
    const user = validateLogin(email, password);

    if (!user) {
      return NextResponse.json(
        { error: "Email ou senha inválidos" },
        { status: 401 }
      );
    }

    // Aqui você pode adicionar lógica de sessão (JWT, cookie, etc)
    // Por enquanto, vamos retornar os dados do usuário (exceto senha)
    const { password: _, ...userWithoutPassword } = user;
    
    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
      message: "Login realizado com sucesso!"
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao processar login" },
      { status: 500 }
    );
  }
}