import { CREATE_BOOKING, GET_MY_BOOKINGS, GET_ALL_BOOKINGS, GET_BOOKINGS_BY_DATE, CANCEL_BOOKING, COMPLETE_BOOKING } from "../constant/apiEndpoints";
import Service from "./lib/service"

export const createBooking = async (bookingData) => {
    try {
        const response = await Service.post(CREATE_BOOKING, bookingData);
        return response;
    } catch (error) {
        console.error("Create Booking api error", error);
        throw error;
    }
};

export const getMyBookings = async () => {
    try {
        const response = await Service.get(GET_MY_BOOKINGS);
        return response.data;
    } catch (error) {
        console.error("Get My Bookings api error", error);
        throw error;
    }
};

export const getAllBookings = async () => {
    try {
        const response = await Service.get(GET_ALL_BOOKINGS);
        return response.data;
    } catch (error) {
        console.error("Get All Bookings api error", error);
        throw error;
    }
};

export const getBookingsByDate = async (date) => {
    try {
        const response = await Service.get(`${GET_BOOKINGS_BY_DATE}/${date}`);
        return response.data;
    } catch (error) {
        console.error("Get Bookings By Date api error", error);
        throw error;
    }
};

export const cancelBooking = async (id) => {
    try {
        const response = await Service.put(`${CANCEL_BOOKING}/${id}`);
        return response;
    } catch (error) {
        console.error("Cancel Booking api error", error);
        throw error;
    }
};

export const completeBooking = async (id) => {
    try {
        const response = await Service.put(`${COMPLETE_BOOKING}/${id}`);
        return response;
    } catch (error) {
        console.error("Complete Booking api error", error);
        throw error;
    }
};
