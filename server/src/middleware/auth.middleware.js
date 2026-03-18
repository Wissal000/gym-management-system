import prisma from '../config/prisma.js';

const authMiddleware = async (req, res, next) => {
  try {
    const { userId } = req.cookies;

    if (!userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid user" });
    }

    req.user = user;

    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Authentication error" });
  }
};

export default authMiddleware;