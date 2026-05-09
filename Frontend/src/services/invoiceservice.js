import { CREATE_INVOICE, GET_ALL_INVOICES, GET_INVOICE_BY_BOOKING, MARK_INVOICE_PAID } from "../constant/apiEndpoints";
import Service from "./lib/service"

export const createInvoice = async (invoiceData) => {
    try {
        const response = await Service.post(CREATE_INVOICE, invoiceData);
        return response;
    } catch (error) {
        console.error("Create Invoice api error", error);
        throw error;
    }
};

export const getAllInvoices = async () => {
    try {
        const response = await Service.get(GET_ALL_INVOICES);
        return response.data;
    } catch (error) {
        console.error("Get All Invoices api error", error);
        throw error;
    }
};

export const getInvoiceByBooking = async (bookingId) => {
    try {
        const response = await Service.get(`${GET_INVOICE_BY_BOOKING}/${bookingId}`);
        return response.data;
    } catch (error) {
        console.error("Get Invoice By Booking api error", error);
        throw error;
    }
};

export const markInvoicePaid = async (id) => {
    try {
        const response = await Service.put(`${MARK_INVOICE_PAID}/${id}`);
        return response;
    } catch (error) {
        console.error("Mark Invoice Paid api error", error);
        throw error;
    }
};
