import { MainLayout } from "@/components/layout/MainLayout";
import { BarChart3, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { usePlatform } from "@/contexts/PlatformContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const campaignResults = [
  {
    id: "1",
    name: "[Brasil] Empréstimos",
    spend: "R$ 12.450",
    revenue: "R$ 28.340",
    roi: "127.5%",
    roas: "2.28x",
    installs: 1234,
    cpi: "R$ 10.09",
    trend: "up",
  },
  {
    id: "2",
    name: "[Mexico] Tarjeta de Credito",
    spend: "R$ 8.230",
    revenue: "R$ 6.180",
    roi: "-24.9%",
    roas: "0.75x",
    installs: 892,
    cpi: "R$ 9.23",
    trend: "down",
  },
  {
    id: "3",
    name: "[RepDominicana] Tarjeta",
    spend: "R$ 5.670",
    revenue: "R$ 9.870",
    roi: "74.1%",
    roas: "1.74x",
    installs: 456,
    cpi: "R$ 12.43",
    trend: "up",
  },
  {
    id: "4",
    name: "[Argentina] Préstamos",
    spend: "R$ 4.890",
    revenue: "R$ 3.210",
    roi: "-34.4%",
    roas: "0.66x",
    installs: 321,
    cpi: "R$ 15.23",
    trend: "down",
  },
  {
    id: "5",
    name: "[Colombia] Crédito",
    spend: "R$ 7.120",
    revenue: "R$ 11.450",
    roi: "60.8%",
    roas: "1.61x",
    installs: 678,
    cpi: "R$ 10.50",
    trend: "up",
  },
];

export default function Resultados() {
  const { platformName } = usePlatform();
  
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-7 w-7 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Resultados</h1>
              <p className="text-sm text-muted-foreground">
                Performance das campanhas {platformName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Select defaultValue="7d">
              <SelectTrigger className="w-[150px] bg-card border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Hoje</SelectItem>
                <SelectItem value="7d">Últimos 7 dias</SelectItem>
                <SelectItem value="30d">Últimos 30 dias</SelectItem>
                <SelectItem value="90d">Últimos 90 dias</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">Gasto Total</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">R$ 38.360</p>
            <p className="mt-1 text-sm text-success">+8.3% vs período anterior</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">Receita Total</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">R$ 59.050</p>
            <p className="mt-1 text-sm text-success">+12.1% vs período anterior</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 text-muted-foreground">
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">ROI Médio</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">53.9%</p>
            <p className="mt-1 text-sm text-destructive">-3.2% vs período anterior</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">ROAS Médio</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">1.54x</p>
            <p className="mt-1 text-sm text-muted-foreground">Estável</p>
          </div>
        </div>

        {/* Results Table */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                    Campanha
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                    Gasto
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                    Receita
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                    ROI
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                    ROAS
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                    Installs
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                    CPI
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">
                    Trend
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {campaignResults.map((campaign) => (
                  <tr
                    key={campaign.id}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span className="font-medium text-foreground">
                        {campaign.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-muted-foreground">
                      {campaign.spend}
                    </td>
                    <td className="px-6 py-4 text-right text-muted-foreground">
                      {campaign.revenue}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={
                          campaign.roi.startsWith("-")
                            ? "text-destructive"
                            : "text-success"
                        }
                      >
                        {campaign.roi}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={
                          parseFloat(campaign.roas) < 1
                            ? "text-destructive"
                            : "text-success"
                        }
                      >
                        {campaign.roas}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-muted-foreground">
                      {campaign.installs.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right text-muted-foreground">
                      {campaign.cpi}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {campaign.trend === "up" ? (
                        <TrendingUp className="inline-block h-5 w-5 text-success" />
                      ) : (
                        <TrendingDown className="inline-block h-5 w-5 text-destructive" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
