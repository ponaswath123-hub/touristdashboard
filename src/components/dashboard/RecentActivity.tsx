import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  MapPin, 
  Users, 
  Calendar, 
  AlertTriangle, 
  CheckCircle,
  Clock
} from "lucide-react";

const activities = [
  {
    id: 1,
    type: "booking",
    title: "New group booking",
    description: "25 tourists booked Kaziranga Safari",
    time: "2 minutes ago",
    icon: Calendar,
    status: "success"
  },
  {
    id: 2,
    type: "alert",
    title: "Weather alert",
    description: "Heavy rainfall warning in Cherrapunji area",
    time: "15 minutes ago",
    icon: AlertTriangle,
    status: "warning"
  },
  {
    id: 3,
    type: "location",
    title: "New location added",
    description: "Mawlynnong Village now being monitored",
    time: "32 minutes ago",
    icon: MapPin,
    status: "info"
  },
  {
    id: 4,
    type: "tourists",
    title: "Tourist group arrived",
    description: "45 tourists checked in at Shillong",
    time: "1 hour ago",
    icon: Users,
    status: "success"
  },
  {
    id: 5,
    type: "safety",
    title: "Safety check completed",
    description: "All tourists in Tawang confirmed safe",
    time: "2 hours ago",
    icon: CheckCircle,
    status: "success"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "success":
      return "text-green-600 bg-green-50 border-green-200";
    case "warning":
      return "text-amber-600 bg-amber-50 border-amber-200";
    case "info":
      return "text-blue-600 bg-blue-50 border-blue-200";
    default:
      return "text-gray-600 bg-gray-50 border-gray-200";
  }
};

export const RecentActivity = () => {
  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Clock className="h-5 w-5 text-primary" />
          <span>Recent Activity</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200">
              <div className={`rounded-full p-2 ${getStatusColor(activity.status)}`}>
                <Icon className="h-4 w-4" />
              </div>
              
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-foreground">
                  {activity.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {activity.description}
                </p>
                <p className="text-xs text-muted-foreground flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {activity.time}
                </p>
              </div>
            </div>
          );
        })}
        
        <div className="pt-4 border-t">
          <button className="w-full text-sm text-primary hover:text-primary-dark font-medium transition-colors duration-200">
            View all activities →
          </button>
        </div>
      </CardContent>
    </Card>
  );
};