// app/lib/logins.ts
export interface LoginUser {
  email: string;
  password: string;
  name?: string;
}

// Lista de logins permitidos - você pode adicionar quantos quiser aqui
export const allowedLogins: LoginUser[] = [
  {
    email: "admin@exemplo.com",
    password: "admin123",
    name: "Administrador",
  },
  {
    email: "andrewpimenta.dev@gmail.com",
    password: "Andrew3122@",
    name: "Usuário Comum",
  },
  {
    email: "teste@teste.com",
    password: "teste123",
    name: "Usuário Teste",
  },
  {
    email: "andrew@nucleos.com",
    password: "senha123",
    name: "Novo Usuário",
  },
];

export function validateLogin(
  email: string,
  password: string,
): LoginUser | null {
  const user = allowedLogins.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
  return user || null;
}
