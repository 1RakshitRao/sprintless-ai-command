import { Search, Bell, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function TopNav() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-4 px-6">
        <SidebarTrigger className="hover:bg-muted" />
        
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search dashboard..."
              className="pl-10 bg-muted border-border focus-visible:ring-primary"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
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
