import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function AdminCreateService() {
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    capacity: "",
    trainer: "",
    startTime: "",
    endTime: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (imageFile) formData.append("image", imageFile);

      await axios.post("http://localhost:4000/api/services", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Service created successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to create service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6">
      <div className="relative z-10 w-full max-w-xl">
        <Card className="shadow-2xl bg-white/90 backdrop-blur-xl rounded-2xl">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold">
              Create Gym Service
            </CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div className="space-y-1">
                <Label>Service Name</Label>
                <Input
                  name="name"
                  placeholder="Yoga Class"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <Label>Description</Label>
                <Input
                  name="description"
                  placeholder="Morning yoga session"
                  value={form.description}
                  onChange={handleChange}
                />
              </div>

              {/* Capacity */}
              <div className="space-y-1">
                <Label>Capacity</Label>
                <Input
                  name="capacity"
                  placeholder="20"
                  value={form.capacity}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Trainer */}
              <div className="space-y-1">
                <Label>Trainer</Label>
                <Input
                  name="trainer"
                  placeholder="John Smith"
                  value={form.trainer}
                  onChange={handleChange}
                />
              </div>

              {/* Start Time */}
              <div className="space-y-1">
                <Label>Start Time</Label>
                <Input
                  type="datetime-local"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* End Time */}
              <div className="space-y-1">
                <Label>End Time</Label>
                <Input
                  type="datetime-local"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <Label>Service Image</Label>

                <div
                  className="relative w-full h-20 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center cursor-pointer hover:border-orange-400 transition-colors bg-gray-50"
                  onClick={() =>
                    document.getElementById("service-image").click()
                  }
                >
                  <input
                    type="file"
                    id="service-image"
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={handleImageChange}
                  />

                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-gray-400">
                      <span className="text-l font-semibold mb-2">
                        Click or Drag & Drop
                      </span>
                      <span className="text-sm">Upload service image</span>
                    </div>
                  )}
                </div>

                {imagePreview && (
                  <button
                    type="button"
                    className="mt-2 text-red-500 text-sm hover:underline"
                    onClick={() => setImagePreview(null)}
                  >
                    Remove Image
                  </button>
                )}
              </div>

              <Button className="w-full h-9 mt-4 hover:bg-orange-600 bg-orange-500 text-white">
                {loading ? "Creating..." : "Create Service"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AdminCreateService;
