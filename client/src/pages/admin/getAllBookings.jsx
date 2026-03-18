import React, { useState, useEffect } from "react";
import axios from "axios";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { toast } from "sonner";

function GetAllBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const resp = await axios.get("http://localhost:4000/api/booking");
        setBookings(resp.data);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };

    fetchBookings();
  }, []);

  const statusColor = (status) => {
    switch (status) {
      case "CONFIRMED":
        return "bg-green-100 text-green-800";
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      case "COMPLETED":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const updateBookingStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:4000/api/booking/${id}/status`, {
        status: newStatus,
      });

      toast.success("Booking status updated successfully!");

      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === id ? { ...booking, status: newStatus } : booking,
        ),
      );
    } catch (error) {
      console.error("Error updating booking status:", error);
      toast.error("Failed to update booking status.");
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Booking Management
          </h1>
          <p className="text-slate-500 mt-2">
            Monitor and manage all gym class bookings
          </p>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Update Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {bookings.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center text-slate-400 py-6"
                  >
                    No bookings found.
                  </TableCell>
                </TableRow>
              ) : (
                bookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium">
                      {booking.name}
                    </TableCell>

                    <TableCell>{booking.email}</TableCell>

                    <TableCell>{booking.phone || "—"}</TableCell>

                    <TableCell>{booking.gymClass?.name || "—"}</TableCell>

                    <TableCell>
                      {booking.gymClass
                        ? `${booking.gymClass.startTime.split("T")[1].split(":")[0]}-${
                            booking.gymClass.endTime.split("T")[1].split(":")[0]
                          }`
                        : "—"}
                    </TableCell>

                    <TableCell>
                      <Badge className={`${statusColor(booking.status)}`}>
                        {booking.status}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <Select
                        value={booking.status}
                        onValueChange={(value) =>
                          updateBookingStatus(booking.id, value)
                        }
                      >
                        <SelectTrigger className="w-[140px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PENDING">Pending</SelectItem>
                          <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                          <SelectItem value="COMPLETED">Completed</SelectItem>
                          <SelectItem value="CANCELLED">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

export default GetAllBookings;
