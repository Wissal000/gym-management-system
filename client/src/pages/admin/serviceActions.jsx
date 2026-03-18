import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import UpdateModal from "@/component/admin/updateServiceModal";

function ServiceActions() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/services");
        setServices(response.data);
      } catch (err) {
        console.error("Failed to fetch services", err);
        toast.error("Failed to load services");
      }
    };
    fetchServices();
  }, []);

  const handleDelete = (id) => {
    toast.warning("Delete this service?", {
      description: "This action cannot be undone.",
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await axios.delete(`http://localhost:4000/api/services/${id}`);
            setServices((prev) => prev.filter((s) => s.id !== id));
            toast.success("Service deleted successfully");
          } catch (err) {
            console.error("Failed to delete service", err);
            toast.error("Failed to delete service");
          }
        },
      },
    });
  };

  const handleEditClick = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleUpdate = async (updatedService) => {
    try {
      const res = await axios.put(
        `http://localhost:4000/api/services/${updatedService.id}`,
        {
          name: updatedService.name,
          description: updatedService.description,
          capacity: Number(updatedService.capacity),
          trainer: updatedService.trainer,
          startTime: updatedService.startTime,
          endTime: updatedService.endTime,
          image: updatedService.image,
        },
      );

      setServices((prev) =>
        prev.map((s) => (s.id === res.data.id ? res.data : s)),
      );
      toast.success("Service updated successfully");
      setIsModalOpen(false);
    } catch (err) {
      console.error("Failed to update service", err);
      toast.error("Failed to update service");
    }
  };

  const formatTime = (dateString) =>
    new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">
          Manage Services
        </h1>
        <p className="text-slate-600 mb-8">
          View, edit or delete your gym services below
        </p>
        <img
          src="/hero.avif"
          alt="Services"
          className="w-full h-100 object-fill rounded-xl mb-6"
        />

        {services.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden flex flex-col"
              >
                {/* Image */}
                {service.image ? (
                  <img
                    src={`http://localhost:4000/uploads/${service.image}`}
                    alt={service.name}
                    className="w-full h-40 object-cover"
                  />
                ) : (
                  <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}

                {/* Info */}
                <div className="p-4 flex-1 flex flex-col gap-1">
                  <h2 className="text-lg font-semibold text-slate-800">
                    {service.name}
                  </h2>
                  <p className="text-sm text-slate-500 min-h-[40px]">
                    {service.description || "No description"}
                  </p>
                  <p className="text-sm text-slate-600">
                    Trainer:{" "}
                    <span className="font-medium">
                      {service.trainer || "N/A"}
                    </span>
                  </p>
                  <p className="text-sm text-slate-600">
                    Capacity:{" "}
                    <span className="font-medium">{service.capacity}</span>
                  </p>
                  <p className="text-sm text-slate-600">
                    Time:{" "}
                    <span className="font-medium">
                      {formatTime(service.startTime)} -{" "}
                      {formatTime(service.endTime)}
                    </span>
                  </p>
                </div>

                {/* Buttons */}
                <div className="p-4 flex gap-2">
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => handleDelete(service.id)}
                  >
                    Delete
                  </Button>
                  <Button
                    variant="default"
                    className="flex-1 bg-orange-500 text-white hover:bg-orange-600"
                    onClick={() => handleEditClick(service)}
                  >
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-20">
            No services available
          </p>
        )}
      </div>

      <UpdateModal
        service={selectedService}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleUpdate}
      />
    </div>
  );
}

export default ServiceActions;
