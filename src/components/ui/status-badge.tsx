import { cn } from "@/lib/utils";

type StatusType = "pending" | "approved" | "rejected" | "executed";
type PriorityType = "high" | "medium" | "low";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

interface PriorityBadgeProps {
  priority: PriorityType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  pending: {
    label: "Pendente",
    className: "bg-status-pending/20 text-status-pending border-status-pending/30",
  },
  approved: {
    label: "Aprovado",
    className: "bg-status-approved/20 text-status-approved border-status-approved/30",
  },
  rejected: {
    label: "Rejeitado",
    className: "bg-status-rejected/20 text-status-rejected border-status-rejected/30",
  },
  executed: {
    label: "Executado",
    className: "bg-status-executed/20 text-status-executed border-status-executed/30",
  },
};

const priorityConfig: Record<PriorityType, { label: string; className: string }> = {
  high: {
    label: "Alta",
    className: "bg-priority-high/20 text-priority-high border-priority-high/30",
  },
  medium: {
    label: "Média",
    className: "bg-priority-medium/20 text-priority-medium border-priority-medium/30",
  },
  low: {
    label: "Baixa",
    className: "bg-priority-low/20 text-priority-low border-priority-low/30",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}

export function AutopilotBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium",
        "bg-success/20 text-success border-success/30",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
      Autopilot
    </span>
  );
}
