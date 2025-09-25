import { useState } from "react";
import { 
  Map,
  BarChart3,
  Users,
  MapPin,
  Settings,
  Shield,
  Bell,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "react-router-dom";
import logoImage from "@/assets/logo.jpg";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: "Overview", href: "/", icon: BarChart3 },
  { name: "Live Map", href: "/live-map", icon: Map },
  { name: "Destinations", href: "/destinations", icon: MapPin },
  { name: "Tourists", href: "/tourists", icon: Users },
  { name: "Alerts", href: "/alerts", icon: Bell },
  { name: "Settings", href: "/settings", icon: Settings },
];

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const location = useLocation();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-sidebar border-r border-sidebar-border shadow-elevated transition-all duration-300 ease-in-out",
        isOpen ? "w-64" : "w-16 lg:w-16"
      )}>
        {/* Logo and brand */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <img
                src={logoImage}
                alt="Touro Guardian"
                className="h-10 w-10 rounded-lg object-cover shadow-md"
              />
            </div>
            {isOpen && (
              <div className="flex flex-col">
                <h1 className="text-lg font-bold text-sidebar-foreground">
                  Touro Guardian
                </h1>
                <p className="text-xs text-sidebar-foreground/70">
                  Tourist Dashboard
                </p>
              </div>
            )}
          </div>
          
          {isOpen && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="lg:hidden hover:bg-sidebar-accent"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-2 py-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={onClose}
                className={cn(
                  "group flex items-center rounded-lg px-2 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-primary"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  !isOpen && "justify-center"
                )}
              >
                <Icon className={cn(
                  "flex-shrink-0",
                  isOpen ? "mr-3 h-5 w-5" : "h-5 w-5"
                )} />
                
                {isOpen && (
                  <span className="truncate">{item.name}</span>
                )}
                
                {/* Tooltip for collapsed state */}
                {!isOpen && hoveredItem === item.name && (
                  <div className="absolute left-16 ml-2 rounded-md bg-sidebar-primary px-2 py-1 text-xs text-sidebar-primary-foreground shadow-lg z-50">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-sidebar-border p-4">
          <div className={cn(
            "flex items-center space-x-3",
            !isOpen && "justify-center"
          )}>
            <div className="flex-shrink-0">
              <div className="h-8 w-8 rounded-full bg-gradient-primary flex items-center justify-center">
                <Shield className="h-4 w-4 text-primary-foreground" />
              </div>
            </div>
            {isOpen && (
              <div className="flex flex-col">
                <p className="text-sm font-medium text-sidebar-foreground">
                  Admin User
                </p>
                <p className="text-xs text-sidebar-foreground/70">
                  Guardian System
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};