import { Clock, TrendingUp, Zap, Target } from "lucide-react";
import { KPICard } from "@/components/KPICard";
import { TimeChart } from "@/components/TimeChart";
import { AISummaryPanel } from "@/components/AISummaryPanel";
import { SprintHealthPanel } from "@/components/SprintHealthPanel";
import { RetroInsights } from "@/components/RetroInsights";
import { TeamHeatmap } from "@/components/TeamHeatmap";
import { IntegrationStatus } from "@/components/IntegrationStatus";
import { AIModelPerformance } from "@/components/AIModelPerformance";
import { ROIDashboard } from "@/components/ROIDashboard";
import { KanbanBoard } from "@/components/KanbanBoard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-primary bg-clip-text text-transparent">
          SprintLess AI Dashboard
        </h1>
        <p className="text-muted-foreground">
          Your AI-powered command center for productivity and team alignment
        </p>
      </div>

      {/* AI-Powered Kanban Board */}
      <KanbanBoard />

      {/* Top KPIs - Time Savings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Meeting Time Saved"
          value="42.5 hrs"
          change="+68% this week"
          trend="up"
          icon={Clock}
          variant="primary"
        />
        <KPICard
          title="Meeting Reduction"
          value="65%"
          change="+12% from last sprint"
          trend="up"
          icon={TrendingUp}
          variant="secondary"
        />
        <KPICard
          title="Deep Work Hours"
          value="156 hrs"
          change="+45 hrs recovered"
          trend="up"
          icon={Zap}
          variant="success"
        />
        <KPICard
          title="Sprint Alignment"
          value="94%"
          change="+8% improvement"
          trend="up"
          icon={Target}
          variant="primary"
        />
      </div>

      {/* Time Savings Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TimeChart />
        </div>
        <div>
          <AISummaryPanel />
        </div>
      </div>

      {/* Sprint Health & Retro */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SprintHealthPanel />
        <RetroInsights />
      </div>

      {/* Team Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TeamHeatmap />
        <IntegrationStatus />
      </div>

      {/* AI Performance & ROI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AIModelPerformance />
        <ROIDashboard />
      </div>
    </div>
  );
};

export default Index;
