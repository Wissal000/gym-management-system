-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_gymClassId_fkey";

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_gymClassId_fkey" FOREIGN KEY ("gymClassId") REFERENCES "GymClass"("id") ON DELETE CASCADE ON UPDATE CASCADE;
