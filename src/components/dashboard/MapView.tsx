import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, AlertTriangle } from "lucide-react";

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Sample tourist data for the map
const touristLocations = [
  { id: 1, lat: 26.2006, lng: 92.9376, name: "Guwahati", tourists: 156, status: "safe" },
  { id: 2, lat: 27.4728, lng: 94.9120, name: "Jorhat", tourists: 89, status: "safe" },
  { id: 3, lat: 26.7509, lng: 94.2037, name: "Dibrugarh", tourists: 67, status: "alert" },
  { id: 4, lat: 26.1445, lng: 91.7362, name: "Nagaon", tourists: 43, status: "safe" },
  { id: 5, lat: 27.5330, lng: 95.0130, name: "Sivasagar", tourists: 32, status: "safe" },
];

export const MapView = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map centered on Assam, Northeast India
    const map = L.map(mapRef.current).setView([26.2006, 92.9376], 8);

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Custom icon for different statuses
    const createCustomIcon = (status: string, count: number) => {
      const color = status === "alert" ? "#ef4444" : "#22c55e";
      const iconHtml = `
        <div style="
          background: ${color};
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 12px;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        ">
          ${count}
        </div>
      `;

      return L.divIcon({
        html: iconHtml,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
        className: "custom-marker",
      });
    };

    // Add markers for each location
    touristLocations.forEach((location) => {
      const marker = L.marker([location.lat, location.lng], {
        icon: createCustomIcon(location.status, location.tourists),
      }).addTo(map);

      const popupContent = `
        <div class="p-2">
          <h3 class="font-semibold text-lg mb-2">${location.name}</h3>
          <div class="space-y-1 text-sm">
            <div class="flex items-center gap-2">
              <span class="text-blue-600">👥</span>
              <span><strong>Tourists:</strong> ${location.tourists}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="${location.status === 'alert' ? 'text-red-500' : 'text-green-500'}">
                ${location.status === 'alert' ? '⚠️' : '✅'}
              </span>
              <span><strong>Status:</strong> ${location.status === 'alert' ? 'Alert' : 'Safe'}</span>
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
    });

    mapInstanceRef.current = map;

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Live Tourist Map</h2>
          <p className="text-muted-foreground">Real-time tourist locations across Northeast India</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 rounded-full bg-green-500"></div>
            <span className="text-sm text-muted-foreground">Safe Zones</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 rounded-full bg-red-500"></div>
            <span className="text-sm text-muted-foreground">Alert Zones</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div ref={mapRef} className="h-[500px] w-full rounded-lg" />
        </div>
        
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Location Status</h3>
          {touristLocations.map((location) => (
            <div key={location.id} className="p-3 rounded-lg bg-muted/50 border">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">{location.name}</span>
                <Badge
                  variant={location.status === "alert" ? "destructive" : "secondary"}
                  className="text-xs"
                >
                  {location.status === "alert" ? (
                    <AlertTriangle className="h-3 w-3 mr-1" />
                  ) : (
                    <MapPin className="h-3 w-3 mr-1" />
                  )}
                  {location.status}
                </Badge>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Users className="h-4 w-4 mr-1" />
                {location.tourists} tourists
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};