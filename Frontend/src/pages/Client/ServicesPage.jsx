import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, DollarSign } from "lucide-react";
import * as serviceService from "../../services/serviceservice";

function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const data = await serviceService.getServicesList();
      const response = await data.json();
      setServices(response);
    } catch (error) {
      console.error("Failed to fetch services:", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "all",
    ...new Set(services.map((s) => s.category || "general")),
  ];
  const filteredServices =
    filter === "all"
      ? services
      : services.filter((s) => (s.category || "general") === filter);

  return (
    <div className="min-h-screen bg-dark text-light py-20 px-4 md:px-0">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold mb-4">Our Services</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover our comprehensive range of professional salon services
            tailored to your needs
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded capitalize font-semibold transition ${
                filter === cat
                  ? "bg-primary text-dark"
                  : "border border-primary/30 text-light hover:border-primary/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-12">
            Loading services...
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            No services found
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service._id}
                className="bg-dark border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition group"
              >
                <h3 className="text-2xl font-semibold text-light mb-2 group-hover:text-primary transition">
                  {service.name}
                </h3>
                <p className="text-gray-400 mb-4 text-sm">
                  {service.description}
                </p>

                <div className="flex gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock size={16} /> {service.duration}min
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign size={16} /> {service.price}
                  </div>
                </div>

                <Link
                  to="/book-appointment"
                  className="w-full px-4 py-2 bg-primary/20 text-primary rounded hover:bg-primary hover:text-dark transition font-semibold inline-block text-center"
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-4">
            Don't see what you're looking for?
          </p>
          <Link
            to="/book-appointment"
            className="text-primary font-semibold hover:underline"
          >
            Contact us for custom packages
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ServicesPage;
