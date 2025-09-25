import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatsOverview } from "@/components/dashboard/StatsOverview";
import { MapView } from "@/components/dashboard/MapView";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { QuickActions } from "@/components/dashboard/QuickActions";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-hero rounded-xl p-8 text-primary-foreground">
          <h1 className="text-3xl font-bold mb-2">Welcome to Touro Guardian</h1>
          <p className="text-primary-foreground/80 text-lg">
            Monitor and protect tourists across Northeast India with real-time tracking and alerts.
          </p>
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Stats Overview */}
        <StatsOverview />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Map takes 2 columns on large screens */}
          <div className="xl:col-span-2">
            <MapView />
          </div>
          
          {/* Recent Activity sidebar */}
          <div className="xl:col-span-1">
            <RecentActivity />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
