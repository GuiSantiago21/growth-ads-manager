import { MessageSquare, X, Check } from "lucide-react";
import { StatusBadge, PriorityBadge, AutopilotBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";

export interface Task {
  id: string;
  title: string;
  description: string;
  type: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "approved" | "rejected" | "executed";
  autopilot: boolean;
  createdAt: string;
  campaign: string;
  rejectionReason?: string;
}

interface TaskCardProps {
  task: Task;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
}

export function TaskCard({ task, onApprove, onReject }: TaskCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/30 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <PriorityBadge priority={task.priority} />
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
            {task.type}
          </span>
          {task.autopilot && <AutopilotBadge />}
          <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <MessageSquare className="h-3.5 w-3.5" />
            Chat
          </button>
        </div>
        <StatusBadge status={task.status} />
      </div>

      {/* Title */}
      <h3 className="mt-3 text-base font-semibold text-foreground">
        {task.title}
      </h3>

      {/* Description */}
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        {task.description}
      </p>

      {/* Rejection reason */}
      {task.status === "rejected" && task.rejectionReason && (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-destructive/10 border border-destructive/20 p-3">
          <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-destructive">
              Rejeitado: {task.rejectionReason}
            </p>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Criado em {task.createdAt}
        </p>

        {task.status === "pending" && (
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              className="h-8 border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => onReject?.(task.id)}
            >
              <X className="h-4 w-4 mr-1" />
              Rejeitar
            </Button>
            <Button
              size="sm"
              className="h-8 bg-success hover:bg-success/90 text-success-foreground"
              onClick={() => onApprove?.(task.id)}
            >
              <Check className="h-4 w-4 mr-1" />
              Aprovar
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
