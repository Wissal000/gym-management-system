import React, { useState, useEffect } from "react";
import axios from "axios";
import { Dumbbell, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [servicesCount, setServicesCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [bookingStatusCounts, setBookingStatusCounts] = useState({
    confirmed: 0,
    pending: 0,
    cancelled: 0,
    completed: 0,
  });

  const navigate = useNavigate();

  const getServicesCount = async () => {
    try {
      const resp = await axios.get("http://localhost:4000/api/services/count");
      setServicesCount(resp.data.count);
    } catch (error) {
      console.error("Error fetching services count:", error);
    }
  };

  const getUsersCount = async () => {
    try {
      const resp = await axios.get("http://localhost:4000/api/users/count");
      setUserCount(resp.data.count);
    } catch (error) {
      console.error("Error fetching user count:", error);
    }
  };

  const getBookingCount = async () => {
    try {
      const resp = await axios.get("http://localhost:4000/api/booking/count");
      setBookingCount(resp.data.count);
    } catch (error) {
      console.error("Error fetching booking count:", error);
    }
  };

  const getBookingStatusCounts = async () => {
    try {
      const resp = await axios.get(
        "http://localhost:4000/api/booking/status-counts",
      );
      setBookingStatusCounts(resp.data);
    } catch (error) {
      console.error("Error fetching booking status counts:", error);
    }
  };

  useEffect(() => {
    getServicesCount();
    getBookingCount();
    getUsersCount();
    getBookingStatusCounts();
  }, []);

  return (
    <div className="p-8 min-h-screen space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-slate-800 tracking-tight font-serif">
          Dashboard
        </h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Services */}
        <div
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4 hover:shadow-md transition"
          onClick={() => {
            navigate("/admin/adminServices");
          }}
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-50">
            <Dumbbell className="w-6 h-6 text-blue-600" />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Total Services
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {servicesCount}
            </p>
          </div>
        </div>

        {/* Total Bookings */}
        <div
          className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex items-center gap-4 hover:shadow-md transition"
          onClick={() => navigate("/admin/Booking")}
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-50">
            <Dumbbell className="w-6 h-6 text-green-600" />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Total Bookings
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {bookingCount}
            </p>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex items-center gap-4 hover:shadow-md transition">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-purple-50">
            <User className="w-6 h-6 text-purple-600" />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Total Users
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {userCount}
            </p>
          </div>
        </div>

        {/* Booking Status */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 space-y-3 hover:shadow-md transition">
          <h1 className="text-lg font-semibold text-slate-900">
            Booking Status
          </h1>
          <Badge className="w-full justify-center bg-green-100 text-green-800 py-2 font-medium">
            Confirmed: {bookingStatusCounts.confirmed}
          </Badge>

          <Badge className="w-full justify-center bg-yellow-100 text-yellow-800 py-2 font-medium">
            Pending: {bookingStatusCounts.pending}
          </Badge>

          <Badge className="w-full justify-center bg-red-100 text-red-800 py-2 font-medium">
            Cancelled: {bookingStatusCounts.cancelled}
          </Badge>

          <Badge className="w-full justify-center bg-blue-100 text-blue-800 py-2 font-medium">
            Completed: {bookingStatusCounts.completed}
          </Badge>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
