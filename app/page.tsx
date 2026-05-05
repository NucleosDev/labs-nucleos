// app/login/page.tsx
"use client";

import { useState } from "react";
import { useAuth } from "@/app/contexts/AuthContext";
import { Eye, EyeOff, Cpu, Network, Shield, Zap } from "lucide-react";
import Image from "next/image";

// --- HELPER COMPONENTS (ICONS) ---
const GoogleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    viewBox="0 0 48 48"
  >
    <path
      fill="#FFC107"
      d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z"
    />
    <path
      fill="#FF3D00"
      d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z"
    />
  </svg>
);

// --- TYPE DEFINITIONS ---
export interface Testimonial {
  avatarSrc: string;
  name: string;
  handle: string;
  text: string;
}

// --- SUB-COMPONENTS ---
const GlassInputWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-2xl border border-border bg-foreground/5 backdrop-blur-sm transition-colors focus-within:border-blue-400/70 focus-within:bg-blue-500/10">
    {children}
  </div>
);

const FloatingIcon = ({
  icon,
  delay,
  position,
}: {
  icon: React.ReactNode;
  delay: string;
  position: string;
}) => (
  <div
    className={`absolute ${position} animate-float ${delay}`}
    style={{
      animation: `float 3s ease-in-out infinite ${delay}`,
    }}
  >
    <div className="p-3 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">
      {icon}
    </div>
  </div>
);

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const result = await login(email, password);

    if (!result.success) {
      setError(result.error || "Erro ao fazer login");
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    console.log("Login com Google");
  };

  const handleResetPassword = () => {
    console.log("Resetar senha");
  };

  const handleCreateAccount = () => {
    console.log("Criar conta");
  };

  return (
    <div className="h-[100dvh] flex flex-col md:flex-row w-[100dvw] overflow-hidden">
      {/* Left column: sign-in form */}
      <section className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="flex flex-col gap-6">
            {/* Logo ou ícone */}
            <div className="flex justify-center md:justify-start">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Cpu className="w-6 h-6 text-white" />
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
              Labs
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Insira seu acesso pra entrar no Nucleos Labs.
            </p>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Email
                </label>
                <GlassInputWrapper>
                  <input
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-transparent text-sm p-4 rounded-2xl focus:outline-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                  />
                </GlassInputWrapper>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Senha
                </label>
                <GlassInputWrapper>
                  <div className="relative">
                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full bg-transparent text-sm p-4 pr-12 rounded-2xl focus:outline-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-3 flex items-center"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors" />
                      ) : (
                        <Eye className="w-5 h-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors" />
                      )}
                    </button>
                  </div>
                </GlassInputWrapper>
              </div>

              <div className="flex items-center justify-between text-sm">
                {/* <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300">
                    Keep me signed in
                  </span>
                </label> */}
                {/* <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleResetPassword();
                  }}
                  className="hover:underline text-blue-600 dark:text-blue-400 transition-colors"
                >
                  Reset password
                </a> */}
              </div>

              {error && (
                <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 p-3 rounded-md">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 font-medium text-white hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Entrando...
                  </div>
                ) : (
                  "Entrar"
                )}
              </button>
            </form>

            {/* <div className="relative flex items-center justify-center">
              <span className="w-full border-t border-gray-200 dark:border-gray-700"></span>
              <span className="px-4 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 absolute">
                Or continue with
              </span>
            </div> */}

            {/* <button
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-3 border border-gray-200 dark:border-gray-700 rounded-2xl py-4 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <GoogleIcon />
              <span className="text-gray-700 dark:text-gray-300">
                Continue with Google
              </span>
            </button> */}

            {/* <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              New to our platform?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleCreateAccount();
                }}
                className="text-blue-600 dark:text-blue-400 hover:underline transition-colors font-medium"
              >
                Create Account
              </a>
            </p> */}
          </div>
        </div>
      </section>

      {/* Right column: custom image + floating icons */}
      <section className="hidden md:block flex-1 relative bg-gradient-to-br from-blue-900 via-green-900 to-indigo-900 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/Gemini_Generated_Image_l495jal495jal495.png"
            alt="Nucleos Platform Visualization"
            fill
            className="object-cover opacity-60"
            priority
            style={{
              objectPosition: "center",
            }}
          />
        </div>

        {/* Overlay gradiente */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-green-900/50 to-indigo-900/80"></div>

        {/* Floating Icons - Design dos núcleos */}
        <FloatingIcon
          icon={<Cpu className="w-6 h-6 text-blue-400" />}
          delay="0s"
          position="top-20 left-10"
        />
        <FloatingIcon
          icon={<Network className="w-6 h-6 text-green-400" />}
          delay="0.5s"
          position="top-32 right-12"
        />
        <FloatingIcon
          icon={<Shield className="w-6 h-6 text-emerald-400" />}
          delay="1s"
          position="bottom-32 left-20"
        />
        <FloatingIcon
          icon={<Zap className="w-6 h-6 text-yellow-400" />}
          delay="1.5s"
          position="bottom-20 right-16"
        />
        <FloatingIcon
          icon={<Database className="w-6 h-6 text-cyan-400" />}
          delay="0.8s"
          position="top-1/2 left-1/4"
        />

        {/* Glass card com informação */}
        <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg mb-1">Nucleos</h3>
              <p className="text-white/70 text-sm">
                Monitoramento avançado de núcleos de processamento em tempo real
              </p>
              <div className="flex gap-3 mt-3">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/60 text-xs">
                    4 Núcleos Ativos
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span className="text-white/60 text-xs">99.9% Uptime</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animações CSS */}
        <style jsx>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
        `}</style>
      </section>
    </div>
  );
}

// Adicionar Database import
import { Database } from "lucide-react";
