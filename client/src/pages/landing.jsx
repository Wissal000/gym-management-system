import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Calendar, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "@/component/footer";
import Navbar from "@/component/navbar";

export default function LandingPage() {
  const navigate = useNavigate();

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" },
    }),
  };

  const features = [
    {
      icon: Dumbbell,
      title: "Professional Classes",
      description:
        "Yoga, HIIT, Strength Training and more guided by expert trainers.",
    },
    {
      icon: Calendar,
      title: "Quick & Easy Booking",
      description:
        "Reserve your spot in seconds with our simple booking system.",
    },
    {
      icon: Users,
      title: "Limited Capacity",
      description:
        "Classes have limited spots to ensure a personal and quality experience.",
    },
  ];

  return (
    <div className="min-h-screen w-full relative font-sans">
      {/* Background */}
      <img
        src="/hero.avif"
        className="absolute inset-0 w-full h-full object-cover"
        alt="gym"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70"></div>

      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="relative z-10 flex flex-col items-center justify-center text-center text-white min-h-[80vh] px-6 md:px-12">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
            Train Smarter.
            <br />
            Book Your Gym Classes Effortlessly.
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mb-10">
            Discover expert trainers, book your favorite classes, and stay
            consistent with your fitness journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-400 to-pink-500 hover:from-pink-500 hover:to-orange-400 text-white rounded-full px-10 py-3 shadow-lg transform transition duration-300 hover:scale-105"
              onClick={() => navigate("/auth")}
            >
              Browse Classes
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-black rounded-full px-10 py-3 hover:bg-white hover:text-black transition-all duration-300"
              onClick={() => navigate("/auth")}
            >
              Get Started
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6 py-24">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ scale: 1.06 }}
            >
              <Card className="bg-white/20 backdrop-blur-xl shadow-2xl rounded-3xl hover:shadow-3xl transition-shadow duration-300 border border-white/20">
                <CardContent className="p-8 text-center">
                  <feature.icon
                    className="mx-auto mb-5 text-orange-400"
                    size={50}
                  />
                  <h3 className="text-2xl font-semibold mb-3 text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-200">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>

        {/* Footer */}
        <Footer className="backdrop-blur-md text-white mt-10" />
      </div>
    </div>
  );
}
