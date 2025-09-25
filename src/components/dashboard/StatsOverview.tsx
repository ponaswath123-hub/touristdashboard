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

const stats = [
  {
    title: "Active Tourists",
    value: "2,847",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: Users,
    description: "Currently in Northeast India"
  },
  {
    title: "Monitored Locations",
    value: "156",
    change: "+3",
    changeType: "positive" as const,
    icon: MapPin,
    description: "Tourist destinations tracked"
  },
  {
    title: "Today's Bookings",
    value: "89",
    change: "+18.2%",
    changeType: "positive" as const,
    icon: Calendar,
    description: "New reservations today"
  },
  {
    title: "Safety Score",
    value: "94.8%",
    change: "-0.2%",
    changeType: "negative" as const,
    icon: Shield,
    description: "Overall safety rating"
  },
  {
    title: "Active Alerts",
    value: "3",
    change: "-2",
    changeType: "positive" as const,
    icon: AlertTriangle,
    description: "Requiring attention"
  },
  {
    title: "Revenue Today",
    value: "₹1.2M",
    change: "+25.4%",
    changeType: "positive" as const,
    icon: TrendingUp,
    description: "Tourism revenue generated"
  }
];

export const StatsOverview = () => {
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