import prisma from "../config/prisma.js";

//create booking
export const createBooking = async (req, res) => {
  try {
    const { name, email, phone, gymClassId } = req.body;

    // Basic validation
    if (!name || !email || !gymClassId) {
      return res
        .status(400)
        .json({ error: "Name, email, and gymClassId are required." });
    }

    // Optional: You can also validate email format here
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email format." });
    }

    // Check if the class exists
    const gymClass = await prisma.gymClass.findUnique({
      where: { id: gymClassId },
    });

    if (!gymClass) {
      return res.status(404).json({ error: "Gym class not found." });
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        name,
        email,
        phone, // optional
        gymClassId,
        status: "PENDING", // default status
      },
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//get all booking
export const getBookings = async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany(
      {
        include: {
          gymClass: true, // Include the related GymClass data
        },
      }
    );
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//get booking count
export const getBookingsCount = async (req, res) => {
  try {
    const count = await prisma.booking.count();
    res.status(200).json({ count });
  } catch (error) {
    console.error("Error fetching bookings count:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//update booking status (optional, not currently used in routes)
export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    const validStatuses = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status value." });
    }

    const booking = await prisma.booking.update({
      where: { id },
      data: { status },
    });

    res.status(200).json(booking);
  } catch (error) {
    console.error("Error updating booking status:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//get number of booking based on the status
export const getBookingStatusCounts = async (req, res) => {
  try {
    // Count bookings for each status
    const pendingCount = await prisma.booking.count({
      where: { status: "PENDING" },
    });

    const confirmedCount = await prisma.booking.count({
      where: { status: "CONFIRMED" },
    });

    const completedCount = await prisma.booking.count({
      where: { status: "COMPLETED" },
    });

    const cancelledCount = await prisma.booking.count({
      where: { status: "CANCELLED" },
    });

    // Return counts as JSON
    return res.json({
      pending: pendingCount,
      confirmed: confirmedCount,
      completed: completedCount,
      cancelled: cancelledCount,
    });
  } catch (error) {
    console.error("Error fetching booking status counts:", error);
    return res.status(500).json({ error: "Failed to fetch booking status counts" });
  }
};