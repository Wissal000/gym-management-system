import express from 'express';
import {createBooking, getBookings, getBookingsCount, updateBookingStatus, getBookingStatusCounts} from '../controllers/booking.controller.js';

const router = express.Router();

router.post('/', createBooking);

router.get('/', getBookings);

router.get('/count', getBookingsCount);

router.put('/:id/status', updateBookingStatus);

router.get("/status-counts", getBookingStatusCounts);

export default router;