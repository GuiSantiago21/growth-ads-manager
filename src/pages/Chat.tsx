import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { MessageSquare, Plus, Send, Bot, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Conversation {
  id: string;
  agent: string;
  campaign: string;
  lastMessage: string;
  messageCount: number;
  connected: boolean;
}

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    agent: "Agent: [RepDominicana] Tarjeta",
    campaign: "[RepDominicana] Tarjeta",
    lastMessage: "Task aprovada: Aumentar ROAS Target de 1.63 para 1.71",
    messageCount: 16,
    connected: true,
  },
  {
    id: "2",
    agent: "Agent: [Brasil] Empréstimos",
    campaign: "[Brasil] Empréstimos",
    lastMessage: "Análise diária concluída",
    messageCount: 24,
    connected: true,
  },
];

const mockMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: `## Resumo da Lógica

\`\`\`
ROI últimos 2 dias: ~32% (muito baixo)
ROI Médio 7d: 96.5% < 100% → Cenário A
        ↓
Ação: Aumentar ROAS Target
        ↓
1.63 × 1.05 = 1.71 (+5%)
        ↓
Resultado esperado:
- Algoritmo mais seletivo
- Menos installs de baixa qualidade
- ROI deve melhorar
\`\`\`

🟠 **Próximos Passos**

Após aprovação, aguardar **3 dias** para reavaliar:
- Se ROI voltar para >100% → manter
- Se ROI continuar baixo → novo ajuste de +5%

**Nota:** Este é o 2º ajuste de ROAS nesta campanha. Estamos subindo gradualmente de 1.55 → 1.63 → 1.71 para encontrar o ponto ideal de equilíbrio entre volume e qualidade.`,
    timestamp: "07:07",
  },
  {
    id: "2",
    role: "system",
    content: `[Sistema] Usuário aprovou a task "Aumentar ROAS Target de 1.63 para 1.71 (+5%)"`,
    timestamp: "08:45",
  },
];

export default function Chat() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>("1");
  const [message, setMessage] = useState("");

  const currentConversation = mockConversations.find(c => c.id === selectedConversation);

  return (
    <MainLayout>
      <div className="flex h-[calc(100vh-7rem)] gap-0 -m-6 mt-0">
        {/* Conversations Sidebar */}
        <div className="w-80 border-r border-border bg-card flex flex-col">
          <div className="border-b border-border p-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground flex items-center gap-2">
                Conversas
                <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
                  {mockConversations.length}
                </span>
              </h2>
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {mockConversations.length > 0 ? (
              mockConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={cn(
                    "w-full text-left p-4 border-b border-border transition-colors",
                    selectedConversation === conv.id
                      ? "bg-sidebar-accent"
                      : "hover:bg-muted/50"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground truncate">
                      {conv.agent}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground truncate">
                    {conv.lastMessage}
                  </p>
                </button>
              ))
            ) : (
              <div className="p-8 text-center">
                <MessageSquare className="mx-auto h-10 w-10 text-muted-foreground/50" />
                <p className="mt-3 text-sm text-muted-foreground">
                  Nenhuma com tasks pendentes
                </p>
                <p className="text-xs text-muted-foreground/70">
                  Clique no filtro para ver todas
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-background">
          {selectedConversation && currentConversation ? (
            <>
              {/* Chat Header */}
              <div className="border-b border-border px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button size="icon" variant="ghost" className="h-8 w-8 lg:hidden">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-primary" />
                    <span className="font-medium text-foreground">
                      {currentConversation.agent}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    <span className="text-xs text-muted-foreground">Conectado</span>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">
                  {currentConversation.messageCount} mensagens
                </span>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {mockMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "max-w-3xl",
                      msg.role === "system" && "mx-auto text-center"
                    )}
                  >
                    {msg.role === "system" ? (
                      <div className="inline-block bg-primary/10 border border-primary/20 rounded-lg px-4 py-2">
                        <p className="text-sm text-primary">{msg.content}</p>
                        <p className="text-xs text-muted-foreground mt-1">{msg.timestamp}</p>
                      </div>
                    ) : (
                      <div className="bg-card border border-border rounded-xl p-4">
                        <div className="prose prose-sm prose-invert max-w-none">
                          <pre className="bg-muted/50 rounded-lg p-4 text-xs overflow-x-auto whitespace-pre-wrap">
                            {msg.content}
                          </pre>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{msg.timestamp}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="border-t border-border p-4">
                <div className="flex items-center gap-2 max-w-3xl mx-auto">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Pergunte ao assistente..."
                    className="flex-1 bg-card border-border"
                  />
                  <Button size="icon" className="h-10 w-10">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  0 com tasks pendentes
                </p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <p className="mt-4 text-lg font-medium text-muted-foreground">
                  Selecione uma conversa
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
