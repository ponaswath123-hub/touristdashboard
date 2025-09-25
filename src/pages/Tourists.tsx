import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Phone, Calendar, Clock, Filter, UserCheck, AlertTriangle } from "lucide-react";

const touristsData = [
  {
    id: 1,
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    location: "Kaziranga National Park",
    lastSeen: "2 min ago",
    status: "safe",
    group: "Family Tour",
    checkInTime: "09:30 AM",
    nationality: "Indian"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    phone: "+1 555 0123",
    location: "Majuli Island", 
    lastSeen: "15 min ago",
    status: "safe",
    group: "Solo Traveler",
    checkInTime: "11:45 AM",
    nationality: "American"
  },
  {
    id: 3,
    name: "Michael Chen",
    phone: "+65 9876 5432",
    location: "Tawang Monastery",
    lastSeen: "1 hr ago",
    status: "alert",
    group: "Adventure Group",
    checkInTime: "08:15 AM", 
    nationality: "Singaporean"
  },
  {
    id: 4,
    name: "Priya Sharma",
    phone: "+91 87654 32109",
    location: "Cherrapunji",
    lastSeen: "30 min ago",
    status: "safe",
    group: "College Trip",
    checkInTime: "10:20 AM",
    nationality: "Indian"
  },
  {
    id: 5,
    name: "David Williams",
    phone: "+44 7700 900123",
    location: "Kohima War Cemetery",
    lastSeen: "5 min ago", 
    status: "safe",
    group: "Historical Tour",
    checkInTime: "12:00 PM",
    nationality: "British"
  },
  {
    id: 6,
    name: "Amit Patel",
    phone: "+91 99887 76543",
    location: "Loktak Lake",
    lastSeen: "3 hr ago",
    status: "alert", 
    group: "Photography Tour",
    checkInTime: "07:45 AM",
    nationality: "Indian"
  }
];

const Tourists = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-gradient-hero rounded-xl p-8 text-primary-foreground">
          <h1 className="text-3xl font-bold mb-2">Tourist Management</h1>
          <p className="text-primary-foreground/80 text-lg">
            Monitor and track all tourists in Northeast India for their safety and assistance.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tourists by name, phone, or location..."
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {touristsData.map((tourist) => (
            <Card key={tourist.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                      {tourist.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-foreground">{tourist.name}</h3>
                    <p className="text-sm text-muted-foreground">{tourist.nationality}</p>
                  </div>
                </div>
                <Badge 
                  variant={tourist.status === "safe" ? "secondary" : "destructive"}
                  className="flex items-center space-x-1"
                >
                  {tourist.status === "safe" ? (
                    <UserCheck className="h-3 w-3" />
                  ) : (
                    <AlertTriangle className="h-3 w-3" />
                  )}
                  <span>{tourist.status}</span>
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{tourist.phone}</span>
                </div>

                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{tourist.location}</span>
                </div>

                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Check-in: {tourist.checkInTime}</span>
                </div>

                <div className="flex items-center space-x-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Last seen: {tourist.lastSeen}</span>
                </div>

                <div className="pt-2 border-t border-border">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Group</p>
                  <p className="text-sm text-foreground">{tourist.group}</p>
                </div>
              </div>

              <div className="flex space-x-2 mt-4 pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="h-4 w-4 mr-2" />
                  Call
                </Button>
                <Button size="sm" className="flex-1">
                  <MapPin className="h-4 w-4 mr-2" />
                  Track
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Tourists;