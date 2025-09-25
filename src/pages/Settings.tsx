import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  MapPin, 
  Smartphone, 
  Mail, 
  Save,
  Key,
  Database,
  Wifi
} from "lucide-react";

const Settings = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-gradient-hero rounded-xl p-8 text-primary-foreground">
          <h1 className="text-3xl font-bold mb-2">System Settings</h1>
          <p className="text-primary-foreground/80 text-lg">
            Configure and manage your Touro Guardian dashboard settings and preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Settings */}
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <User className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Profile Settings</h2>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-gradient-primary text-primary-foreground text-lg">
                  AU
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-foreground">Admin User</h3>
                <p className="text-sm text-muted-foreground">Guardian System</p>
                <Badge variant="secondary" className="mt-1">Administrator</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" defaultValue="Admin User" />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="admin@touroguardian.com" />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" defaultValue="+91 98765 43210" />
              </div>
              <Button className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Profile
              </Button>
            </div>
          </Card>

          {/* Notification Settings */}
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <Bell className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Notifications</h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Emergency Alerts</p>
                  <p className="text-sm text-muted-foreground">Critical safety notifications</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Tourist Check-ins</p>
                  <p className="text-sm text-muted-foreground">Location updates from tourists</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Weather Warnings</p>
                  <p className="text-sm text-muted-foreground">Weather-related alerts</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">System Updates</p>
                  <p className="text-sm text-muted-foreground">Software and security updates</p>
                </div>
                <Switch />
              </div>

              <Separator />

              <div>
                <Label htmlFor="emailNotifications">Email Notifications</Label>
                <div className="flex items-center space-x-2 mt-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <Input id="emailNotifications" placeholder="notification@email.com" />
                </div>
              </div>

              <div>
                <Label htmlFor="smsNotifications">SMS Notifications</Label>
                <div className="flex items-center space-x-2 mt-2">
                  <Smartphone className="h-4 w-4 text-muted-foreground" />
                  <Input id="smsNotifications" placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>
            </div>
          </Card>

          {/* Security & System */}
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Security & System</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3 flex items-center">
                  <Key className="h-4 w-4 mr-2" />
                  Authentication
                </h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    Change Password
                  </Button>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Two-Factor Authentication</span>
                    <Switch />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-medium mb-3 flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  Map Settings
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Auto-refresh location data</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Show tourist paths</span>
                    <Switch defaultChecked />
                  </div>
                  <div>
                    <Label htmlFor="refreshInterval" className="text-sm">Refresh Interval (seconds)</Label>
                    <Input id="refreshInterval" type="number" defaultValue="30" className="mt-1" />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-medium mb-3 flex items-center">
                  <Database className="h-4 w-4 mr-2" />
                  System Status
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Database Connection</span>
                    <Badge variant="secondary" className="flex items-center space-x-1">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      <span>Online</span>
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Map Service</span>
                    <Badge variant="secondary" className="flex items-center space-x-1">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      <span>Active</span>
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Alert System</span>
                    <Badge variant="secondary" className="flex items-center space-x-1">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      <span>Running</span>
                    </Badge>
                  </div>
                </div>
              </div>

              <Button className="w-full">
                <SettingsIcon className="h-4 w-4 mr-2" />
                Apply Settings
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;