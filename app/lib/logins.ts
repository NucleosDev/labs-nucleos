// app/lib/logins.ts
export interface LoginUser {
  email: string;
  password: string;
  name: string;
  lab: string;
}

export const allowedLogins: LoginUser[] = [
  { email: "lab1@nucleos.com", password: "Lab1@Nucleos", name: "Lab 1", lab: "lab-1" },
  { email: "lab2@nucleos.com", password: "Lab2@Nucleos", name: "Lab 2", lab: "lab-2" },
  { email: "lab3@nucleos.com", password: "Lab3@Nucleos", name: "Lab 3", lab: "lab-3" },
  { email: "lab4@nucleos.com", password: "Lab4@Nucleos", name: "Lab 4", lab: "lab-4" },
  { email: "lab5@nucleos.com", password: "Lab5@Nucleos", name: "Lab 5", lab: "lab-5" },
  { email: "lab6@nucleos.com", password: "Lab6@Nucleos", name: "Lab 6", lab: "lab-6" },
];

export function validateLogin(email: string, password: string): LoginUser | null {
  return allowedLogins.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  ) || null;
}