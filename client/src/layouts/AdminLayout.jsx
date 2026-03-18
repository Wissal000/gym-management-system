import React, { useState } from "react";
import { Home, Dumbbell, Plus, PanelLeft, Search, Bell, CalendarCheck } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { label: "Dashboard", path: "/admin", icon: Home },
    { label: "Services", path: "/admin/adminServices", icon: Dumbbell },
    { label: "Add Service", path: "/admin/addService", icon: Plus },
    { label: "Get All Bookings", path: "/admin/Booking", icon: CalendarCheck },
  ];

  return (
    <div className="flex h-screen bg-slate-100">
      {/* SIDEBAR */}
      <aside
        className={`bg-white/80 backdrop-blur-xl border-r border-slate-200 flex flex-col transition-all duration-300 shadow-sm ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        {/* Logo / Toggle */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200">
          {sidebarOpen && (
            <span className="font-bold text-lg text-orange-600 tracking-wide">
              Trainify
            </span>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <PanelLeft className="w-5 h-5 text-slate-600" />
          </Button>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 py-6">
          <nav className="flex flex-col gap-2 px-2">
            {navItems.map((item) => (
              <NavItem key={item.path} {...item} open={sidebarOpen} />
            ))}
          </nav>
        </ScrollArea>

        {/* Bottom User */}
        <div className="border-t border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <img src="/adminLogo.jpg" className="w-full h-full object-cover" />
          </div>

          {sidebarOpen && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Admin</span>
              <span className="text-xs text-gray-500">BackOffice</span>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          {/* Search */}
          <div className="flex items-center gap-3 w-[320px] bg-slate-100 px-3 py-2 rounded-lg">
            <Search className="w-4 h-4 text-slate-500" />
            <Input
              placeholder="Search..."
              className="border-none shadow-none bg-transparent focus-visible:ring-0"
            />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-5">
            <Bell className="w-5 h-5 text-slate-600 cursor-pointer hover:text-orange-500 transition" />

            <div className="w-9 h-9 rounded-full overflow-hidden border">
              <img
                src="/adminLogo.jpg"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon: Icon, label, path, open }) {
  return (
    <NavLink
      to={path}
      className="group flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all duration-200"
    >
      <div className="flex items-center justify-center w-9 h-9 rounded-lg">
        <Icon className="w-5 h-5" />
      </div>

      {open && <span className="font-medium">{label}</span>}
    </NavLink>
  );
}
