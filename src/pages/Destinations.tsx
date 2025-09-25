import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Star, Eye, Calendar, Navigation } from "lucide-react";

const destinationsData = [
  {
    id: 1,
    name: "Kaziranga National Park",
    location: "Assam",
    rating: 4.8,
    visitors: 2340,
    status: "Open",
    image: "/placeholder.svg",
    description: "Famous for one-horned rhinoceros and rich biodiversity",
    popularMonths: ["Oct", "Nov", "Dec", "Jan", "Feb"]
  },
  {
    id: 2,
    name: "Majuli Island",
    location: "Assam", 
    rating: 4.6,
    visitors: 1850,
    status: "Open",
    image: "/placeholder.svg",
    description: "World's largest river island with unique culture",
    popularMonths: ["Nov", "Dec", "Jan", "Feb", "Mar"]
  },
  {
    id: 3,
    name: "Tawang Monastery",
    location: "Arunachal Pradesh",
    rating: 4.9,
    visitors: 980,
    status: "Restricted",
    image: "/placeholder.svg", 
    description: "Ancient Buddhist monastery with stunning mountain views",
    popularMonths: ["Apr", "May", "Jun", "Sep", "Oct"]
  },
  {
    id: 4,
    name: "Cherrapunji",
    location: "Meghalaya",
    rating: 4.7,
    visitors: 1650,
    status: "Open",
    image: "/placeholder.svg",
    description: "Known for living root bridges and heavy rainfall",
    popularMonths: ["Oct", "Nov", "Dec", "Jan", "Feb"]
  },
  {
    id: 5,
    name: "Kohima War Cemetery",
    location: "Nagaland",
    rating: 4.5,
    visitors: 720,
    status: "Open", 
    image: "/placeholder.svg",
    description: "Historic WWII memorial with beautiful gardens",
    popularMonths: ["Nov", "Dec", "Jan", "Feb", "Mar"]
  },
  {
    id: 6,
    name: "Loktak Lake",
    location: "Manipur",
    rating: 4.4,
    visitors: 1120,
    status: "Open",
    image: "/placeholder.svg",
    description: "Largest freshwater lake with floating islands",
    popularMonths: ["Oct", "Nov", "Dec", "Jan", "Feb"]
  }
];

const Destinations = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-gradient-hero rounded-xl p-8 text-primary-foreground">
          <h1 className="text-3xl font-bold mb-2">Tourist Destinations</h1>
          <p className="text-primary-foreground/80 text-lg">
            Manage and monitor popular destinations across Northeast India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinationsData.map((destination) => (
            <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gradient-subtle relative">
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                  <MapPin className="h-12 w-12" />
                </div>
                <div className="absolute top-4 right-4">
                  <Badge 
                    variant={destination.status === "Open" ? "secondary" : "destructive"}
                    className="shadow-sm"
                  >
                    {destination.status}
                  </Badge>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {destination.name}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {destination.location}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{destination.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {destination.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{destination.visitors}</span>
                    <span className="text-sm text-muted-foreground">visitors</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Best: {destination.popularMonths.slice(0, 3).join(", ")}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                  <Button size="sm" className="flex-1">
                    <Navigation className="h-4 w-4 mr-2" />
                    Navigate
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Destinations;