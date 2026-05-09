import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, ArrowRight, Zap } from "lucide-react";
import * as serviceService from "../../services/serviceservice";
import * as bookingService from "../../services/bookingservice";

function HomePage() {
  const [upcomingBookings, setUpcomingBookings] = useState(0);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const data = await bookingService.getMyBookings();
      const upcoming = data.filter(
        (b) => new Date(b.slotId?.date) > new Date(),
      );
      setUpcomingBookings(upcoming.length);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    }
  };

  const fetchData = async () => {
    try {
      const serviceData = await serviceService.getServicesList();
      setServices(serviceData.slice(0, 3));
    } catch (error) {
      console.error("Failed to fetch services:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark text-light">
      <section className="pt-20 pb-32 px-4 md:px-0">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-light mb-6 leading-tight">
                Elevate Your Beauty
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Experience luxury salon services designed to make you feel
                beautiful, confident, and pampered.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  to="/book-appointment"
                  className="px-8 py-3 bg-primary text-dark font-semibold rounded hover:bg-opacity-90 transition flex items-center gap-2"
                >
                  Book Now <ArrowRight size={20} />
                </Link>
                <Link
                  to="/services"
                  className="px-8 py-3 border border-primary text-primary rounded hover:bg-primary hover:text-dark transition font-semibold"
                >
                  Explore Services
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 h-96 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Zap size={64} className="mx-auto mb-4 text-primary" />
                <p className="text-primary text-lg">Premium Salon Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-0 bg-dark/50 border-y border-primary/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-4 text-light">
            Our Services
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Choose from our curated selection of professional salon services
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-3 text-center text-gray-400">
                Loading services...
              </div>
            ) : services.length > 0 ? (
              services.map((service) => (
                <div
                  key={service._id}
                  className="bg-dark border border-primary/20 p-6 rounded hover:border-primary/50 transition group"
                >
                  <h3 className="text-xl font-semibold text-light mb-2 group-hover:text-primary transition">
                    {service.name}
                  </h3>
                  <p className="text-gray-400 mb-4 text-sm">
                    {service.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-primary font-bold text-lg">
                      ${service.price}
                    </span>
                    <span className="text-xs text-gray-500">
                      {service.duration}min
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center text-gray-400">
                No services available
              </div>
            )}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="text-primary font-semibold flex items-center justify-center gap-2 hover:gap-3 transition"
            >
              View All Services <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-0">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-12 text-light">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Stylists",
                desc: "Highly trained and experienced professionals",
              },
              {
                title: "Premium Products",
                desc: "Only the finest salon products used",
              },
              {
                title: "Comfortable Space",
                desc: "Luxurious and welcoming environment",
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-light mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 md:px-0 bg-gradient-to-r from-primary/10 to-primary/5 border-y border-primary/20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold text-light mb-4">
            Ready to Transform?
          </h2>
          <p className="text-gray-400 mb-8">
            Book your appointment today and experience the difference
          </p>
          <Link
            to="/book-appointment"
            className="px-8 py-3 bg-primary text-dark font-semibold rounded hover:bg-opacity-90 transition inline-block"
          >
            Schedule Your Visit
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
