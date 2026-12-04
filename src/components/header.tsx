import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, ListOrdered, Menu, Moon, Sun, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

export const APP_NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/transactions", label: "Transactions", icon: ListOrdered },
] as const;

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      className="shrink-0"
    >
      {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}

export function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const currentPage = APP_NAV.find((item) => pathname.startsWith(item.to))?.label ?? "Dashboard";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur md:px-8">
      <Button
        variant="ghost"
        size="icon"
        className="shrink-0 md:hidden"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <Link to="/dashboard" className="flex min-w-0 items-center gap-2 md:hidden">
        <Wallet className="h-5 w-5 shrink-0 text-primary" />
        <span className="truncate font-semibold tracking-tight">FinTrack Pro</span>
      </Link>
      <h1 className="hidden min-w-0 truncate text-lg font-semibold tracking-tight md:block">{currentPage}</h1>

      <nav aria-label="Quick navigation" className="ml-auto hidden items-center gap-1 md:flex">
        {APP_NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors",
              pathname.startsWith(item.to)
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto md:ml-1">
        <ThemeToggle />
      </div>
    </header>
  );
}
