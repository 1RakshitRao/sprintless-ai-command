import { Search, Bell, Settings, LayoutDashboard, TrendingUp, MessageSquare, ListChecks, Users, Plug, Brain, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { NavLink } from "@/components/NavLink";

const menuItems = [
  { title: "Overview", url: "/", icon: LayoutDashboard },
  { title: "Time Savings", url: "/time-savings", icon: TrendingUp },
  { title: "AI Summaries", url: "/summaries", icon: MessageSquare },
  { title: "Sprint Health", url: "/sprint-health", icon: ListChecks },
  { title: "Team Performance", url: "/team", icon: Users },
  { title: "Integrations", url: "/integrations", icon: Plug },
  { title: "AI Performance", url: "/ai-metrics", icon: Brain },
  { title: "ROI Dashboard", url: "/roi", icon: DollarSign },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-4 px-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Brain className="w-5 h-5 text-background" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">SprintLess AI</h2>
          </div>
        </div>

        <nav className="flex items-center gap-1 ml-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.title}
              to={item.url}
              end
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 hover:bg-muted text-muted-foreground"
              activeClassName="bg-primary/10 text-primary font-medium"
            >
              <item.icon className="w-4 h-4" />
              <span>{item.title}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="flex-1 max-w-md ml-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search dashboard..."
              className="pl-10 bg-muted border-border focus-visible:ring-primary"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative hover:bg-muted">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
          </Button>
          
          <Button variant="ghost" size="icon" className="hover:bg-muted">
            <Settings className="w-5 h-5" />
          </Button>

          <Avatar className="w-8 h-8 border border-primary/20">
            <AvatarImage src="" alt="User" />
            <AvatarFallback className="bg-gradient-primary text-background text-xs">AI</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
