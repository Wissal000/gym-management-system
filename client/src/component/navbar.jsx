import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-4 text-white">
        {/* Logo */}
        <h1
          className="text-2xl font-bold tracking-wide cursor-pointer hover:text-orange-400 transition-colors"
          onClick={() => navigate("/")}
        >
          Trainify
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-7 font-mono ml-12">
          {navItems.map((item) => (
            <button
              key={item.name}
              className="relative px-1 py-2 font-medium text-white group transition-colors hover:text-orange-400"
              onClick={() => navigate(item.path)}
            >
              {item.name}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-orange-500 transition-all group-hover:w-full"></span>
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            className="p-2 hover:bg-white/10 transition-colors rounded-full"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-black/90 backdrop-blur-lg text-white px-6 py-6 space-y-4 rounded-b-2xl shadow-xl border-t border-white/10"
          >
            {navItems.map((item) => (
              <button
                key={item.name}
                className="block w-full text-left font-medium text-white hover:text-orange-400 transition-colors py-2"
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false);
                }}
              >
                {item.name}
              </button>
            ))}

            <Button
              variant="outline"
              className="w-full rounded-full py-2 text-orange-400 border-white/50 hover:bg-white/10 hover:text-orange-400 transition-all duration-300"
              onClick={() => {
                navigate("/auth");
                setMobileOpen(false);
              }}
            >
              Login
            </Button>

            <Button
              className="w-full rounded-full py-2 bg-gradient-to-r from-orange-400 to-pink-500 hover:from-pink-500 hover:to-orange-400 text-white shadow-lg transform transition duration-300 hover:scale-105"
              onClick={() => {
                navigate("/auth");
                setMobileOpen(false);
              }}
            >
              Book Now
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
