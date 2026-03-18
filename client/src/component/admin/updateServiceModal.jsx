import React, { useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Edit } from "lucide-react";

function UpdateServiceModal({ service, isOpen, onClose, onSave }) {
  const [form, setForm] = React.useState({
    name: "",
    description: "",
    capacity: "",
    trainer: "",
    startTime: "",
    endTime: "",
  });

  useEffect(() => {
    if (service) {
      setForm({
        name: service.name || "",
        description: service.description || "",
        capacity: service.capacity || "",
        trainer: service.trainer || "",
        startTime: service.startTime
          ? new Date(service.startTime).toISOString().slice(0, 16)
          : "",
        endTime: service.endTime
          ? new Date(service.endTime).toISOString().slice(0, 16)
          : "",
      });
    }
  }, [service]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSave({ ...service, ...form });
  };

  if (!service) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg w-full p-6">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-semibold">
            Edit Service
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 mt-4">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="name">Service Name</Label>
            <Input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter service name"
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="capacity">Capacity</Label>
              <Input
                id="capacity"
                name="capacity"
                type="number"
                value={form.capacity}
                onChange={handleChange}
                placeholder="Capacity"
              />
            </div>

            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="trainer">Trainer</Label>
              <Input
                id="trainer"
                name="trainer"
                value={form.trainer}
                onChange={handleChange}
                placeholder="Trainer name"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                name="startTime"
                type="datetime-local"
                value={form.startTime}
                onChange={handleChange}
              />
            </div>

            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="endTime">End Time</Label>
              <Input
                id="endTime"
                name="endTime"
                type="datetime-local"
                value={form.endTime}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <DialogFooter className="mt-6 flex gap-4">
          <Button
            className="flex-1 flex items-center justify-center gap-2"
            onClick={handleSave}
          >
            <Edit className="w-4 h-4" /> Save
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
          >
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default UpdateServiceModal;