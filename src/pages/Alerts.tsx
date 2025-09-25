import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Shield, MapPin, Clock, Eye, CheckCircle, XCircle, Bell } from "lucide-react";

const alertsData = [
  {
    id: 1,
    title: "Tourist Missing Alert",
    description: "Michael Chen has not checked in for over 3 hours at Tawang Monastery",
    location: "Tawang Monastery, Arunachal Pradesh",
    priority: "high",
    status: "active",
    time: "2 hours ago",
    type: "missing_person"
  },
  {
    id: 2,
    title: "Weather Warning",
    description: "Heavy rainfall expected in Cherrapunji area, tourists advised to take shelter",
    location: "Cherrapunji, Meghalaya", 
    priority: "medium",
    status: "active",
    time: "30 minutes ago",
    type: "weather"
  },
  {
    id: 3,
    title: "Road Closure Alert",
    description: "Main road to Kaziranga National Park blocked due to flooding",
    location: "Kaziranga National Park, Assam",
    priority: "high",
    status: "resolved",
    time: "4 hours ago", 
    type: "infrastructure"
  },
  {
    id: 4,
    title: "Emergency Contact",
    description: "Tourist Amit Patel requested emergency assistance at Loktak Lake",
    location: "Loktak Lake, Manipur",
    priority: "critical",
    status: "active",
    time: "1 hour ago",
    type: "emergency"
  },
  {
    id: 5,
    title: "Group Separation",
    description: "College group members separated during trek, 2 members unaccounted",
    location: "Living Root Bridge, Meghalaya",
    priority: "high", 
    status: "investigating",
    time: "45 minutes ago",
    type: "group_issue"
  },
  {
    id: 6,
    title: "Medical Alert",
    description: "Tourist reported altitude sickness at high elevation area",
    location: "Bumla Pass, Arunachal Pradesh",
    priority: "medium",
    status: "resolved",
    time: "6 hours ago",
    type: "medical"
  }
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "critical": return "destructive";
    case "high": return "destructive";
    case "medium": return "default";
    default: return "secondary";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "active": return "destructive";
    case "investigating": return "default";
    case "resolved": return "secondary";
    default: return "outline";
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case "missing_person": return AlertTriangle;
    case "emergency": return Shield;
    case "weather": return Cloud;
    case "medical": return Heart;
    default: return Bell;
  }
};

// Import missing icons
import { Cloud, Heart } from "lucide-react";

const Alerts = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-gradient-hero rounded-xl p-8 text-primary-foreground">
          <h1 className="text-3xl font-bold mb-2">Safety Alerts</h1>
          <p className="text-primary-foreground/80 text-lg">
            Monitor and respond to safety alerts and emergency situations in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">3</p>
                <p className="text-sm text-muted-foreground">Active Alerts</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1</p>
                <p className="text-sm text-muted-foreground">Investigating</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">2</p>
                <p className="text-sm text-muted-foreground">Resolved</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Shield className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">6</p>
                <p className="text-sm text-muted-foreground">Total Today</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          {alertsData.map((alert) => {
            const TypeIcon = getTypeIcon(alert.type);
            return (
              <Card key={alert.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="p-2 bg-muted rounded-lg">
                      <TypeIcon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {alert.title}
                        </h3>
                        <Badge variant={getPriorityColor(alert.priority)}>
                          {alert.priority}
                        </Badge>
                        <Badge variant={getStatusColor(alert.status)}>
                          {alert.status}
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground mb-3">
                        {alert.description}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{alert.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{alert.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    {alert.status === "active" && (
                      <Button size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Respond
                      </Button>
                    )}
                    {alert.status === "resolved" && (
                      <Button variant="outline" size="sm" disabled>
                        <XCircle className="h-4 w-4 mr-2" />
                        Resolved
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Alerts;