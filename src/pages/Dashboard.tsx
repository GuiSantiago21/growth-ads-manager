import { MainLayout } from "@/components/layout/MainLayout";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { usePlatform } from "@/contexts/PlatformContext";
import { 
  DollarSign, 
  TrendingUp, 
  Target, 
  Activity,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Zap
} from "lucide-react";

const metrics = [
  {
    title: "Gasto Total (7d)",
    value: "R$ 45.230",
    change: "+12.5% vs semana anterior",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    title: "ROAS Médio",
    value: "2.34x",
    change: "+0.21 vs meta",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
  {
    title: "Campanhas Ativas",
    value: "24",
    change: "3 precisam atenção",
    changeType: "neutral" as const,
    icon: Target,
  },
  {
    title: "ROI Geral",
    value: "134%",
    change: "-2% vs ontem",
    changeType: "negative" as const,
    icon: Activity,
  },
];

const taskSummary = [
  { label: "Tasks Pendentes", value: 12, icon: Clock, color: "text-warning" },
  { label: "Aprovadas Hoje", value: 8, icon: CheckCircle2, color: "text-success" },
  { label: "Precisam Atenção", value: 3, icon: AlertTriangle, color: "text-destructive" },
  { label: "Auto-executadas", value: 15, icon: Zap, color: "text-primary" },
];

const recentActivities = [
  {
    id: 1,
    action: "Task aprovada",
    description: "Aumentar ROAS Target de 1.33 para 1.40 (+5%)",
    campaign: "[Brasil] Empréstimos",
    time: "há 5 min",
    type: "approved",
  },
  {
    id: 2,
    action: "Task rejeitada",
    description: "Mudar estratégia de CPI para ROAS Target 100%",
    campaign: "[Mexico] Tarjeta de Credito",
    time: "há 23 min",
    type: "rejected",
  },
  {
    id: 3,
    action: "Agente executou",
    description: "Reduzir CPI Target de R$ 0.89 para R$ 0.87",
    campaign: "[Brasil] Empréstimos",
    time: "há 1h",
    type: "executed",
  },
  {
    id: 4,
    action: "Nova análise",
    description: "ROI em queda detectado - aguardando aprovação",
    campaign: "[Argentina] Préstamos",
    time: "há 2h",
    type: "pending",
  },
];

export default function Dashboard() {
  const { platformName } = usePlatform();
  
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            Visão geral das suas campanhas {platformName}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.title} {...metric} />
          ))}
        </div>

        {/* Task Summary */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {taskSummary.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div className={`rounded-lg bg-muted p-2.5 ${item.color}`}>
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{item.value}</p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border px-6 py-4">
            <h2 className="text-lg font-semibold text-foreground">
              Atividade Recente
            </h2>
          </div>
          <div className="divide-y divide-border">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 px-6 py-4 hover:bg-muted/50 transition-colors"
              >
                <div
                  className={`mt-1 h-2 w-2 rounded-full ${
                    activity.type === "approved"
                      ? "bg-success"
                      : activity.type === "rejected"
                      ? "bg-destructive"
                      : activity.type === "executed"
                      ? "bg-primary"
                      : "bg-warning"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {activity.action}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {activity.time}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground truncate">
                    {activity.description}
                  </p>
                  <p className="mt-1 text-xs text-primary">{activity.campaign}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
