"use client";

import {
  Server,
  Database,
  Zap,
  Globe,
  Cpu,
  Network,
  HardDrive,
  Shield,
  Activity,
  BarChart3,
  Settings,
  Power,
  Container,
  Clock,
  CheckCircle,
  AlertCircle,
  Menu,
  X,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import ServiceCard from "@/components/ServiceCard";
import { useState, useEffect } from "react";
import Image from "next/image";

// Tipagem para os núcleos (cores)
interface Core {
  id: string;
  name: string;
  type: "compute" | "storage" | "network" | "security";
  status: "online" | "offline" | "degraded" | "maintenance";
  usage: number;
  temperature?: number;
  cores?: number;
  memory?: number;
  ip?: string;
  description: string;
  metrics: {
    cpu: number;
    memory: number;
    disk: number;
    network: number;
  };
}

export default function Overview() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedCore, setSelectedCore] = useState<Core | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Estado para informações do Docker
  const [dockerInfo, setDockerInfo] = useState({
    containers: 12,
    running: 8,
    stopped: 4,
    images: 24,
    version: "24.0.7",
    uptime: "5d 12h",
    status: "healthy" as "healthy" | "degraded" | "unhealthy",
  });

  // Dados dos núcleos
  const [cores, setCores] = useState<Core[]>([
    {
      id: "core-1",
      name: "Capacidade",
      type: "compute",
      status: "online",
      usage: 45,
      temperature: 52,
      cores: 8,
      memory: 16384,
      description: "Processamento principal e API Gateway",
      metrics: {
        cpu: 45,
        memory: 62,
        disk: 38,
        network: 28,
      },
    },
    {
      id: "core-2",
      name: "Volume de Requisições",
      type: "storage",
      status: "online",
      usage: 78,
      cores: 4,
      memory: 32768,
      description: "Banco de dados e cache",
      metrics: {
        cpu: 32,
        memory: 78,
        disk: 85,
        network: 45,
      },
    },
    {
      id: "core-3",
      name: "Usuários em redes",
      type: "network",
      status: "degraded",
      usage: 92,
      cores: 2,
      memory: 8192,
      ip: "10.0.0.1",
      description: "Balanceamento e roteamento",
      metrics: {
        cpu: 92,
        memory: 45,
        disk: 12,
        network: 95,
      },
    },
    {
      id: "core-4",
      name: "Segurança a ataques",
      type: "security",
      status: "online",
      usage: 23,
      cores: 4,
      memory: 8192,
      description: "Firewall e autenticação",
      metrics: {
        cpu: 23,
        memory: 34,
        disk: 18,
        network: 56,
      },
    },
  ]);

  // Simular atualização automática dos dados
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setCores((prevCores) =>
        prevCores.map((core) => ({
          ...core,
          usage: Math.floor(Math.random() * 100),
          metrics: {
            cpu: Math.floor(Math.random() * 100),
            memory: Math.floor(Math.random() * 100),
            disk: Math.floor(Math.random() * 100),
            network: Math.floor(Math.random() * 100),
          },
        })),
      );

      setDockerInfo((prev) => ({
        ...prev,
        containers: Math.floor(Math.random() * 20) + 5,
        running: Math.floor(Math.random() * 15) + 3,
        stopped: Math.floor(Math.random() * 8) + 1,
        status: Math.random() > 0.8 ? "degraded" : "healthy",
      }));

      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const services = [
    {
      name: "API Service",
      status: "online" as const,
      url: "http://localhost:5000",
      description: "Core backend API",
      icon: <Server className="w-8 h-8 text-blue-500" />,
    },
    {
      name: "Frontend App",
      status: "online" as const,
      url: "http://localhost:3000",
      description: "React web application",
      icon: <Globe className="w-8 h-8 text-purple-500" />,
    },
    {
      name: "Redis Cache",
      status: "online" as const,
      description: "In-memory data store",
      icon: <Zap className="w-8 h-8 text-red-500" />,
    },
    {
      name: "Database",
      status: "online" as const,
      description: "Supabase PostgreSQL",
      icon: <Database className="w-8 h-8 text-emerald-500" />,
    },
  ];

  const handleServiceAction = (serviceName: string) => {
    setSelectedService(serviceName);
  };

  const getCoreIcon = (type: Core["type"]) => {
    switch (type) {
      case "compute":
        return <Cpu className="w-6 h-6 text-blue-500" />;
      case "storage":
        return <HardDrive className="w-6 h-6 text-emerald-500" />;
      case "network":
        return <Network className="w-6 h-6 text-purple-500" />;
      case "security":
        return <Shield className="w-6 h-6 text-red-500" />;
      default:
        return <Cpu className="w-6 h-6 text-gray-500" />;
    }
  };

  const getStatusColor = (status: Core["status"]) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "offline":
        return "bg-gray-500";
      case "degraded":
        return "bg-yellow-500";
      case "maintenance":
        return "bg-orange-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = (status: Core["status"]) => {
    switch (status) {
      case "online":
        return "Online";
      case "offline":
        return "Offline";
      case "degraded":
        return "Degradado";
      case "maintenance":
        return "Manutenção";
      default:
        return "Desconhecido";
    }
  };

  const getDockerStatusColor = () => {
    switch (dockerInfo.status) {
      case "healthy":
        return "text-green-500 bg-green-500/10";
      case "degraded":
        return "text-yellow-500 bg-yellow-500/10";
      case "unhealthy":
        return "text-red-500 bg-red-500/10";
      default:
        return "text-gray-500 bg-gray-500/10";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar - Responsivo */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar />
      </div>

      {/* Overlay para mobile quando sidebar está aberta */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <TopBar />

      {/* Botão do menu mobile */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-card border border-border rounded-lg"
      >
        {isSidebarOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <Menu className="w-5 h-5" />
        )}
      </button>

      {/* Main Content - Responsivo */}
      <main
        className={`transition-all duration-300 ${
          isSidebarOpen ? "lg:ml-64" : "lg:ml-64"
        } mt-16 p-4 sm:p-6 md:p-8`}
      >
        <div className="space-y-6 sm:space-y-8">
          {/* Header - Responsivo */}
          <div className="animate-fade-in flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">
                Overview
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground">
                Monitor your development environment and services
              </p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm transition-colors flex-1 sm:flex-none ${
                  autoRefresh
                    ? "bg-green-500/20 text-green-400 border border-green-500/50"
                    : "bg-gray-500/20 text-gray-400 border border-gray-500/50"
                }`}
              >
                <Activity className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
                <span className="hidden xs:inline">Auto-refresh</span>{" "}
                {autoRefresh ? "ON" : "OFF"}
              </button>
              <div className="text-xs text-muted-foreground whitespace-nowrap">
                Última: {lastUpdate.toLocaleTimeString()}
              </div>
            </div>
          </div>

          {/* Docker Card - Responsivo */}
          <div className="animate-fade-in">
            <div className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-3 sm:p-4">
              {/* Layout responsivo do Docker Card */}
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                {/* Logo e informações - responsivo */}
                <div className="flex items-center gap-3 sm:gap-4 w-full lg:w-auto">
                  <div className="relative group flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                    <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-2 sm:p-3 rounded-lg shadow-xl border border-gray-700">
                      <Image
                        src="/docker_logo_icon_214655.png-2.webp"
                        alt="Docker Logo"
                        width={40}
                        height={40}
                        className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain invert brightness-0 contrast-100"
                        style={{
                          filter: "brightness(0) invert(1)",
                        }}
                      />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base sm:text-lg font-semibold text-foreground flex flex-wrap items-center gap-2">
                      Docker Engine
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${getDockerStatusColor()} whitespace-nowrap`}
                      >
                        {dockerInfo.status === "healthy" ? (
                          <CheckCircle className="w-3 h-3 inline mr-1" />
                        ) : (
                          <AlertCircle className="w-3 h-3 inline mr-1" />
                        )}
                        {dockerInfo.status === "healthy"
                          ? "Saudável"
                          : "Degradado"}
                      </span>
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Versão {dockerInfo.version} • Ativo há {dockerInfo.uptime}
                    </p>
                  </div>
                </div>

                {/* Métricas do Docker - Grid responsivo */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full lg:w-auto">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <div className="flex items-center gap-2">
                      <Container className="w-4 h-4 text-blue-400 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground hidden sm:block">
                          Containers
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {dockerInfo.containers}
                        </p>
                      </div>
                    </div>
                    <div className="hidden sm:block w-px h-8 bg-gray-700"></div>

                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground hidden sm:block">
                          Executando
                        </p>
                        <p className="text-sm font-semibold text-green-400">
                          {dockerInfo.running}
                        </p>
                      </div>
                    </div>
                    <div className="hidden sm:block w-px h-8 bg-gray-700"></div>

                    <div className="flex items-center gap-2">
                      <Power className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground hidden sm:block">
                          Parados
                        </p>
                        <p className="text-sm font-semibold text-gray-400">
                          {dockerInfo.stopped}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:block w-px h-8 bg-gray-700"></div>

                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground hidden sm:block">
                          Imagens
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {dockerInfo.images}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:block w-px h-8 bg-gray-700"></div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground hidden sm:block">
                          Uptime
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {dockerInfo.uptime}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Botão de ação */}
                  <button className="px-2 sm:px-3 py-1.5 text-xs sm:text-sm bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors border border-blue-500/30 whitespace-nowrap">
                    <Activity className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
                    <span className="hidden xs:inline">Gerenciar</span>
                  </button>
                </div>
              </div>

              {/* Barra de status do Docker - Responsiva */}
              <div className="mt-3 pt-3 border-t border-gray-700/50">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs gap-2">
                  <span className="text-muted-foreground">Health Check</span>
                  <div className="flex-1 w-full sm:w-auto mx-0 sm:mx-4">
                    <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          dockerInfo.status === "healthy"
                            ? "bg-green-500"
                            : "bg-yellow-500"
                        }`}
                        style={{
                          width:
                            dockerInfo.status === "healthy" ? "100%" : "75%",
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-muted-foreground text-xs">
                    {dockerInfo.status === "healthy"
                      ? "Todos os sistemas operacionais"
                      : "Performance reduzida"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Núcleos Section - Responsivo */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-foreground flex items-center gap-2">
                  <Cpu className="w-5 h-5 sm:w-6 sm:h-6" />
                  Núcleos do Sistema
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Monitoramento em tempo real dos núcleos de processamento
                </p>
              </div>
              <div className="flex gap-2">
                <button className="px-2 sm:px-3 py-1.5 text-xs sm:text-sm bg-card border border-border rounded-lg hover:bg-secondary transition-colors">
                  <Settings className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
                  Configurar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {cores.map((core, index) => (
                <div
                  key={core.id}
                  className={`animate-fade-in bg-card border border-border rounded-lg p-4 sm:p-6 hover:shadow-lg transition-all cursor-pointer ${
                    selectedCore?.id === core.id ? "ring-2 ring-blue-500" : ""
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() =>
                    setSelectedCore(selectedCore?.id === core.id ? null : core)
                  }
                >
                  {/* Header do Núcleo - Responsivo */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-secondary rounded-lg">
                        {getCoreIcon(core.type)}
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-foreground">
                          {core.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {core.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${getStatusColor(core.status)} animate-pulse`}
                      />
                      <span className="text-xs text-muted-foreground">
                        {getStatusText(core.status)}
                      </span>
                    </div>
                  </div>

                  {/* Métricas principais - Responsivo */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">
                          Utilização
                        </span>
                        <span className="text-foreground font-medium">
                          {core.usage}%
                        </span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            core.usage > 80
                              ? "bg-red-500"
                              : core.usage > 60
                                ? "bg-yellow-500"
                                : "bg-green-500"
                          }`}
                          style={{ width: `${core.usage}%` }}
                        />
                      </div>
                    </div>

                    {/* Informações adicionais - Grid responsiva */}
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      {core.cores && (
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                          <Cpu className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                          <span className="text-foreground">
                            {core.cores} Cores
                          </span>
                        </div>
                      )}
                      {core.memory && (
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                          <Database className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                          <span className="text-foreground">
                            {(core.memory / 1024).toFixed(0)} GB
                          </span>
                        </div>
                      )}
                      {core.temperature && (
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                          <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                          <span className="text-foreground">
                            {core.temperature}°C
                          </span>
                        </div>
                      )}
                      {core.ip && (
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                          <Network className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                          <span className="text-foreground truncate">
                            {core.ip}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Métricas detalhadas - Responsivo */}
                    {selectedCore?.id === core.id && (
                      <div className="mt-4 pt-4 border-t border-border space-y-3 animate-fade-in">
                        <h4 className="text-sm font-medium text-foreground">
                          Métricas Detalhadas
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          {Object.entries(core.metrics).map(([key, value]) => (
                            <div key={key}>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground capitalize">
                                  {key}
                                </span>
                                <span className="text-foreground">
                                  {value}%
                                </span>
                              </div>
                              <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                                <div
                                  className="h-full bg-blue-500 rounded-full transition-all"
                                  style={{ width: `${value}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 pt-2">
                          <button className="flex-1 px-3 py-1.5 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
                            <Activity className="w-4 h-4 inline mr-1" />
                            Ver Detalhes
                          </button>
                          <button className="px-3 py-1.5 text-sm bg-secondary hover:bg-secondary/80 rounded-lg transition-colors">
                            <Power className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Services Grid - Responsivo */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
              Serviços
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {services.map((service, index) => (
                <div
                  key={service.name}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ServiceCard
                    name={service.name}
                    status={service.status}
                    url={service.url}
                    description={service.description}
                    icon={service.icon}
                    onOpen={() => handleServiceAction(service.name)}
                    onViewLogs={() =>
                      console.log(`View logs for ${service.name}`)
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats - Grid responsiva */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 animate-fade-in">
            <div className="bg-card border border-border rounded-lg p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                    Uptime Total
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground">
                    99.9%
                  </p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                    Núcleos Ativos
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground">
                    {cores.filter((c) => c.status === "online").length}/
                    {cores.length}
                  </p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                    Carga Média
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground">
                    {Math.round(
                      cores.reduce((acc, c) => acc + c.usage, 0) / cores.length,
                    )}
                    %
                  </p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
