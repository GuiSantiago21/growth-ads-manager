import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  BarChart3, 
  CheckSquare, 
  MessageSquare, 
  FileText, 
  Bot, 
  Megaphone, 
  Settings,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PlatformSwitcher } from "./PlatformSwitcher";
import { usePlatform } from "@/contexts/PlatformContext";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Resultados", href: "/resultados", icon: BarChart3 },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Chat", href: "/chat", icon: MessageSquare },
  { name: "Relatórios", href: "/relatorios", icon: FileText },
  { name: "Optimization Agents", href: "/optimization-agents", icon: Bot },
  { name: "Campaign Agents", href: "/campaign-agents", icon: Megaphone },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const location = useLocation();
  const { platform } = usePlatform();

  const brandName = platform === "meta" ? "MetaMind" : "GoogleMind";
  const brandColor = platform === "meta" ? "bg-blue-600" : "bg-green-600";

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 px-6 border-b border-sidebar-border">
          <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", brandColor)}>
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-semibold text-foreground">{brandName}</span>
        </div>

        {/* Platform Switcher */}
        <div className="px-3 py-3 border-b border-sidebar-border">
          <PlatformSwitcher />
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-muted-foreground">Sistema Online</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
