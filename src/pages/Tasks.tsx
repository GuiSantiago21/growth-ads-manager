import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { TaskCard, Task } from "@/components/tasks/TaskCard";
import { CheckSquare, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Mudar estratégia de CPI para ROAS Target 100%",
    description:
      "Alterar a campanha [Mexico] Tarjeta de Credito (TMX) de otimização por CPI para otimização por ROAS. **Motivo da mudança:** CPI está baixo (R$ 1.54), mas ROI continua fraco (2.4% ontem) - Suspeita: usuários baratos mas desqualificados (não monetizam) - Estratégia ROAS foca em usuários que geram receita.",
    type: "campaign-optimization",
    priority: "high",
    status: "rejected",
    autopilot: false,
    createdAt: "30/12/2025, 08:51:43",
    campaign: "[Mexico] Tarjeta de Credito",
    rejectionReason: "Farei manualmente",
  },
  {
    id: "2",
    title: "Diminuir ROAS Target de 1.33 para 1.26 (-5%)",
    description:
      "**Cenário B confirmado:** ROI excelente (185% em 7d, 106.7% ontem) com budget não totalmente utilizado (média 33%, ontem 66%). **Resultados da mudança anterior (1.40 → 1.33):** Utilização subiu de ~40% para 66% ontem. ✅ Installs saltaram de 2 para 5 (melhor dia). ✅ ROI manteve-se acima de 100%.",
    type: "campaign-optimization",
    priority: "medium",
    status: "rejected",
    autopilot: true,
    createdAt: "30/12/2025, 07:03:32",
    campaign: "[Brasil] Empréstimos",
    rejectionReason: "Outro motivo - erro na api",
  },
  {
    id: "3",
    title: "Reduzir CPI Target de R$ 0.89 para R$ 0.87",
    description:
      "## Contexto A campanha [Brasil] Empréstimos mostrou melhoria significativa após a última redução de CPI: ROI subiu de ~57% para **93.8%** (próximo da meta de 100%). CPI real caiu para **R$ 0.83** (abaixo do target atual de R$ 0.89). Tendência de ROI: **subindo**.",
    type: "campaign-optimization",
    priority: "low",
    status: "rejected",
    autopilot: true,
    createdAt: "29/12/2025, 14:22:10",
    campaign: "[Brasil] Empréstimos",
    rejectionReason: "Aguardar mais dados",
  },
  {
    id: "4",
    title: "Aumentar ROAS Target de 1.63 para 1.71 (+5%)",
    description:
      "ROI últimos 2 dias: ~32% (muito baixo). ROI Médio 7d: 96.5% < 100% → Cenário A. Proposta: Aumentar ROAS Target para melhorar qualidade das conversões. **Resultado esperado:** Algoritmo mais seletivo, menos installs de baixa qualidade, ROI deve melhorar.",
    type: "campaign-optimization",
    priority: "medium",
    status: "pending",
    autopilot: true,
    createdAt: "07/01/2026, 07:07:00",
    campaign: "[RepDominicana] Tarjeta",
  },
  {
    id: "5",
    title: "Pausar campanha temporariamente",
    description:
      "Campanha [Argentina] Préstamos está com ROI negativo há 5 dias consecutivos. Gasto acumulado sem retorno: R$ 2.340. **Recomendação:** Pausar até análise completa do público-alvo e criativos.",
    type: "campaign-status",
    priority: "high",
    status: "pending",
    autopilot: false,
    createdAt: "07/01/2026, 06:30:00",
    campaign: "[Argentina] Préstamos",
  },
];

type TabType = "pending" | "approved" | "rejected" | "executed";

const tabs: { id: TabType; label: string; count?: number }[] = [
  { id: "pending", label: "Pendentes", count: 2 },
  { id: "approved", label: "Aprovados" },
  { id: "rejected", label: "Rejeitados", count: 3 },
  { id: "executed", label: "Executados" },
];

export default function Tasks() {
  const [activeTab, setActiveTab] = useState<TabType>("pending");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");

  const filteredTasks = mockTasks.filter((task) => {
    if (task.status !== activeTab) return false;
    if (typeFilter !== "all" && task.type !== typeFilter) return false;
    if (priorityFilter !== "all" && task.priority !== priorityFilter) return false;
    return true;
  });

  const handleApprove = (id: string) => {
    console.log("Aprovar task:", id);
  };

  const handleReject = (id: string) => {
    console.log("Rejeitar task:", id);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <CheckSquare className="h-7 w-7 text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Tasks</h1>
            <p className="text-sm text-muted-foreground">
              Gerencie as ações propostas pelo agente
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <nav className="flex gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative pb-3 text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span className="flex items-center gap-2">
                  {tab.label}
                  {tab.count !== undefined && (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs",
                        activeTab === tab.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {tab.count}
                    </span>
                  )}
                </span>
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Filter className="h-4 w-4" />
            Filtros
          </div>
          
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[180px] bg-card border-border">
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os tipos</SelectItem>
              <SelectItem value="campaign-optimization">Otimização</SelectItem>
              <SelectItem value="campaign-status">Status</SelectItem>
              <SelectItem value="budget">Orçamento</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-[180px] bg-card border-border">
              <SelectValue placeholder="Prioridade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas prioridades</SelectItem>
              <SelectItem value="high">Alta</SelectItem>
              <SelectItem value="medium">Média</SelectItem>
              <SelectItem value="low">Baixa</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2 text-sm text-muted-foreground ml-auto">
            Ordenar por:
            <Select defaultValue="recent">
              <SelectTrigger className="w-[150px] bg-card border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Mais recentes</SelectItem>
                <SelectItem value="priority">Prioridade</SelectItem>
                <SelectItem value="campaign">Campanha</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            ))
          ) : (
            <div className="rounded-xl border border-border bg-card p-12 text-center">
              <CheckSquare className="mx-auto h-12 w-12 text-muted-foreground/50" />
              <p className="mt-4 text-lg font-medium text-muted-foreground">
                Nenhuma task encontrada
              </p>
              <p className="mt-1 text-sm text-muted-foreground/70">
                Não há tasks {tabs.find(t => t.id === activeTab)?.label.toLowerCase()} com os filtros selecionados
              </p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
