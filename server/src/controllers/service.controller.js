import prisma from "../config/prisma.js";

// Create a new GymClass
export const createGymClass = async (req, res) => {
  try {
    const { name, description, capacity, trainer, startTime, endTime } =
      req.body;

    if (!name || !capacity || !startTime || !endTime) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const gymClass = await prisma.gymClass.create({
      data: {
        name,
        description,
        capacity: Number(capacity),
        trainer,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        image: req.file ? req.file.filename : null, // store filename
      },
    });

    res.status(201).json(gymClass);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create gym class" });
  }
};

// Fetch all GymClasses
export const getAllGymClasses = async (req, res) => {
  try {
    const classes = await prisma.gymClass.findMany({
      orderBy: { startTime: "asc" }, // order by date/time
    });

    res.status(200).json(classes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch gym classes" });
  }
};

//delete a gym class by id
export const deleteGymClass = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedClass = await prisma.gymClass.delete({
      where: { id },
    });

    return res.status(200).json({
      message: "Gym class deleted successfully",
      deletedClass,
    });
  } catch (error) {
    console.error("Delete error:", error);

    return res.status(500).json({
      message: "Failed to delete gym class",
      error: error.message,
    });
  }
};

//update a gym class by id
export const updateGymClass = async (req, res) => {
  const { id } = req.params;
  const { name, description, capacity, trainer, startTime, endTime } = req.body;

  try {
    // Check if the class exists first (optional, but nice for error clarity)
    const existingClass = await prisma.gymClass.findUnique({ where: { id } });
    if (!existingClass) {
      return res.status(404).json({ message: "Gym class not found" });
    }

    // Update only the provided fields
    const updatedClass = await prisma.gymClass.update({
      where: { id },
      data: {
        name: name ?? existingClass.name,
        description: description ?? existingClass.description,
        capacity:
          capacity !== undefined ? Number(capacity) : existingClass.capacity,
        trainer: trainer ?? existingClass.trainer,
        startTime: startTime ? new Date(startTime) : existingClass.startTime,
        endTime: endTime ? new Date(endTime) : existingClass.endTime,
      },
    });

    return res.status(200).json(updatedClass);
  } catch (error) {
    console.error("Update error:", error);
    return res.status(500).json({
      message: "Failed to update gym class",
      error: error.message,
    });
  }
};

//total count of gym classes
export const getGymClassCount = async (req, res) => {
  try {
    const count = await prisma.gymClass.count();
    res.status(200).json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to get gym class count" });
  }
};
