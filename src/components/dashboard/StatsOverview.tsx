import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  AlertTriangle, 
  Shield,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { stats as statsData } from "@/data";
import { useEffect, useState } from "react";

export const StatsOverview = () => {
  const [stats, setStats] = useState<typeof statsData>([]);

  useEffect(() => {
    // In a real application, you would fetch this data from an API
    setStats(statsData);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="relative overflow-hidden group hover:shadow-elevated transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
            
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <Icon className="h-5 w-5 text-primary" />
            </CardHeader>
            
            <CardContent>
              <div className="flex items-baseline justify-between">
                <div className="text-2xl font-bold text-foreground">
                  {stat.value}
                </div>
                
                <Badge
                  variant={stat.changeType === "positive" ? "secondary" : "outline"}
                  className={`flex items-center space-x-1 ${
                    stat.changeType === "positive" 
                      ? "text-green-700 bg-green-50 border-green-200" 
                      : "text-red-700 bg-red-50 border-red-200"
                  }`}
                >
                  {stat.changeType === "positive" ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  <span className="text-xs font-medium">{stat.change}</span>
                </Badge>
              </div>
              
              <p className="text-xs text-muted-foreground mt-2">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
