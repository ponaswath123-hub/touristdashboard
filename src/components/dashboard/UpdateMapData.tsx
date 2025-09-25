import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Map } from "lucide-react";

export const UpdateMapData = () => {
  const [open, setOpen] = useState(false);

  const handleUpdate = () => {
    console.log("Updating map data...");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-muted/50 hover:bg-muted/80 transition-colors duration-200 cursor-pointer">
          <div className="mb-3">
            <Map className="h-5 w-5 text-primary" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-sm mb-1">Update Map Data</p>
            <p className="text-xs text-muted-foreground">Refresh the live tourist map.</p>
          </div>
          <Button variant="outline" size="sm" className="mt-4 w-full">
            Go
          </Button>
        </div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Map Data</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <p>Are you sure you want to refresh the live tourist map? This action may take a few moments to complete.</p>
        </div>
        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleUpdate}>Update</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};