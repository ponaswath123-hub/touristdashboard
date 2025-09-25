import { 
  Users, 
  MapPin, 
  TrendingUp, 
  AlertTriangle, 
  Shield,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  CheckCircle
} from "lucide-react";

export const stats = [
    {
        title: "Total Tourists",
        value: "1,250",
        change: "+15.2%",
        changeType: "positive",
        description: "from last month",
        icon: Users,
    },
    {
        title: "Monitored Locations",
        value: "25",
        change: "+2",
        changeType: "positive",
        description: "new locations added",
        icon: MapPin,
    },
    {
        title: "Active Alerts",
        value: "3",
        change: "-1",
        changeType: "negative",
        description: "resolved yesterday",
        icon: AlertTriangle,
    },
];

export const touristLocations = [
  {
    id: 1,
    name: "Kaziranga National Park",
    lat: 26.5775,
    lng: 93.3639,
    tourists: 150,
    status: "safe",
  },
  {
    id: 2,
    name: "Tawang Monastery",
    lat: 27.5872,
    lng: 91.8573,
    tourists: 85,
    status: "safe",
  },
  {
    id: 3,
    name: "Cherrapunji",
    lat: 25.2702,
    lng: 91.7323,
    tourists: 120,
    status: "alert",
  },
  {
    id: 4,
    name: "Shillong",
    lat: 25.5788,
    lng: 91.8933,
    tourists: 250,
    status: "safe",
  },
];

export const activities = [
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