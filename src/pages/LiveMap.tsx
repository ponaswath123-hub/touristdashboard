import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MapView } from "@/components/dashboard/MapView";

const LiveMap = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-gradient-hero rounded-xl p-8 text-primary-foreground">
          <h1 className="text-3xl font-bold mb-2">Live Tourist Map</h1>
          <p className="text-primary-foreground/80 text-lg">
            Real-time tracking of tourists across Northeast India with interactive map interface.
          </p>
        </div>
        
        <MapView />
      </div>
    </DashboardLayout>
  );
};

export default LiveMap;