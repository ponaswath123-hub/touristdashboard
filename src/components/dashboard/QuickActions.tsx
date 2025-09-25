import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddNewLocation } from "./AddNewLocation";
import { RegisterTourist } from "./RegisterTourist";
import { SendBroadcast } from "./SendBroadcast";
import { UpdateMapData } from "./UpdateMapData";

export const QuickActions = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <AddNewLocation />
        <RegisterTourist />
        <SendBroadcast />
        <UpdateMapData />
      </CardContent>
    </Card>
  );
};