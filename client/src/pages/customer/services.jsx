import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import Navbar from "@/component/navbar";
import BookingModal from "./booking";
import Footer from "@/component/footer";

function Services() {
  const [services, setServices] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/services");
        setServices(res.data);
      } catch (error) {
        toast.error("Error fetching services");
        console.error("Error fetching services", error);
      }
    };
    fetchServices();
  }, []);

  const handleBook = (service) => {
    setSelectedService(service);
    setOpenModal(true);
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-800 via-purple-700 to-pink-600">
      <Navbar />

      {/* Adjusted spacing */}
      <div className="max-w-6xl mx-auto px-6 pt-30 pb-16">
        <h1 className="text-5xl font-extrabold text-white text-center mb-4">
          Available Services
        </h1>
        <p className="text-center text-white/70 mb-12">
          Choose your class, check trainer and timings, then reserve your spot!
        </p>

        {services.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                {/* Image */}
                {service.image ? (
                  <img
                    src={`http://localhost:4000/uploads/${service.image}`}
                    alt={service.name}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}

                {/* Info */}
                <div className="p-4">
                  <h2 className="text-lg font-semibold mb-1">{service.name}</h2>
                  <p className="text-gray-600 text-sm mb-2">
                    {service.description || "No description"}
                  </p>
                  <p className="text-gray-600 text-sm">
                    Trainer:{" "}
                    <span className="font-medium">
                      {service.trainer || "N/A"}
                    </span>
                  </p>
                  <p className="text-gray-600 text-sm">
                    Capacity:{" "}
                    <span className="font-medium">{service.capacity}</span>
                  </p>
                  <p className="text-gray-600 text-sm mb-3">
                    Time:{" "}
                    <span className="font-medium">
                      {formatTime(service.startTime)} -{" "}
                      {formatTime(service.endTime)}
                    </span>
                  </p>
                  <button
                    onClick={() => handleBook(service)}
                    className="w-full bg-white/20 backdrop-blur-md hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 text-purple-600 font-semibold py-2 rounded-lg shadow-lg transition-all duration-300"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No services available
          </p>
        )}
      </div>

      {/* Booking Modal */}
      {selectedService && (
        <BookingModal
          open={openModal}
          setOpen={setOpenModal}
          gymClass={selectedService}
        />
      )}
      <Footer />
    </div>
  );
}

export default Services;
