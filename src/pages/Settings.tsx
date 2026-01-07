import { MainLayout } from "@/components/layout/MainLayout";
import { Settings as SettingsIcon, Key, Bell, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { usePlatform } from "@/contexts/PlatformContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Settings() {
  const { platform } = usePlatform();

  return (
    <MainLayout>
      <div className="max-w-3xl space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <SettingsIcon className="h-7 w-7 text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Settings</h1>
            <p className="text-sm text-muted-foreground">
              Configure o comportamento do sistema
            </p>
          </div>
        </div>

        {/* API Configuration with Tabs */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-primary/10 p-2">
              <Key className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Conexões de API</h2>
              <p className="text-sm text-muted-foreground">
                Configure suas credenciais de acesso para cada plataforma
              </p>
            </div>
          </div>

          <Tabs defaultValue={platform} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="meta" className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-blue-600 text-white text-[10px] font-bold">
                  Ⓜ
                </span>
                Meta Ads
              </TabsTrigger>
              <TabsTrigger value="google" className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-green-600 text-white text-[10px] font-bold">
                  G
                </span>
                Google Ads
              </TabsTrigger>
            </TabsList>

            <TabsContent value="meta" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="meta-app-id">App ID</Label>
                <Input
                  id="meta-app-id"
                  placeholder="Digite seu App ID"
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="meta-access-token">Access Token</Label>
                <Input
                  id="meta-access-token"
                  type="password"
                  placeholder="Digite seu Access Token"
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="meta-ad-account">Ad Account ID</Label>
                <Input
                  id="meta-ad-account"
                  placeholder="act_XXXXXXXXX"
                  className="bg-background border-border"
                />
              </div>
              <Button className="mt-2">Salvar Credenciais Meta</Button>
            </TabsContent>

            <TabsContent value="google" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="google-developer-token">Developer Token</Label>
                <Input
                  id="google-developer-token"
                  placeholder="Digite seu Developer Token"
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="google-client-id">Client ID</Label>
                <Input
                  id="google-client-id"
                  placeholder="Digite seu Client ID"
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="google-client-secret">Client Secret</Label>
                <Input
                  id="google-client-secret"
                  type="password"
                  placeholder="Digite seu Client Secret"
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="google-customer-id">Customer ID</Label>
                <Input
                  id="google-customer-id"
                  placeholder="XXX-XXX-XXXX"
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="google-refresh-token">Refresh Token</Label>
                <Input
                  id="google-refresh-token"
                  type="password"
                  placeholder="Digite seu Refresh Token"
                  className="bg-background border-border"
                />
              </div>
              <Button className="mt-2">Salvar Credenciais Google</Button>
            </TabsContent>
          </Tabs>
        </div>

        {/* Notifications */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-primary/10 p-2">
              <Bell className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Notificações</h2>
              <p className="text-sm text-muted-foreground">
                Configure como deseja ser notificado
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Tasks pendentes</p>
                <p className="text-sm text-muted-foreground">
                  Receber notificação quando novas tasks forem criadas
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">ROI em queda</p>
                <p className="text-sm text-muted-foreground">
                  Alertar quando ROI cair abaixo de 100%
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Execuções automáticas</p>
                <p className="text-sm text-muted-foreground">
                  Notificar sobre tasks executadas em autopilot
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        {/* Scheduling */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-primary/10 p-2">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Agendamento</h2>
              <p className="text-sm text-muted-foreground">
                Configure os horários de execução dos agentes
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Horário de análise diária</Label>
              <Select defaultValue="07:00">
                <SelectTrigger className="w-full bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="06:00">06:00</SelectItem>
                  <SelectItem value="07:00">07:00</SelectItem>
                  <SelectItem value="08:00">08:00</SelectItem>
                  <SelectItem value="09:00">09:00</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Fuso horário</Label>
              <Select defaultValue="america-sao-paulo">
                <SelectTrigger className="w-full bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="america-sao-paulo">
                    América/São Paulo (GMT-3)
                  </SelectItem>
                  <SelectItem value="america-new-york">
                    América/New York (GMT-5)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Autopilot */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-success/10 p-2">
              <Zap className="h-5 w-5 text-success" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Autopilot</h2>
              <p className="text-sm text-muted-foreground">
                Configure a execução automática de tasks
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Ativar Autopilot</p>
                <p className="text-sm text-muted-foreground">
                  Permitir execução automática de tasks de baixo risco
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="space-y-2">
              <Label>Limite de risco para autopilot</Label>
              <Select defaultValue="low">
                <SelectTrigger className="w-full bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Apenas baixo risco</SelectItem>
                  <SelectItem value="medium">Baixo e médio risco</SelectItem>
                  <SelectItem value="all">Todos os níveis</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
