import { Dumbbell, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Dumbbell className="text-orange-500" />
            <h2 className="text-xl font-bold text-orange-500">Trainify</h2>
          </div>

          <p className="text-gray-400 mr-25">
            Train smarter and book your favorite gym classes easily with
            Trainify. Stay consistent and reach your fitness goals.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4 text-orange-500">Quick Links</h3>

          <ul className="space-y-2 text-gray-400 font-semibold">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Trainers</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-semibold mb-4 text-orange-500">Follow Us</h3>

          <div className="flex gap-4">
            <Instagram className="cursor-pointer hover:text-orange-500" />
            <Facebook className="cursor-pointer hover:text-orange-500" />
            <Twitter className="cursor-pointer hover:text-orange-500" />
          </div>

          <p className="text-gray-400 mt-4">
            Stay updated with new classes and fitness tips.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 text-center py-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} Trainify. All rights reserved.
      </div>
    </footer>
  );
}
