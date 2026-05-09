import { BASE_URL } from "../config/baseURL"

// Authentication Endpoints
export const REGISTER = `${BASE_URL}/api/auth/register`
export const LOGIN = `${BASE_URL}/api/auth/login`
export const GET_ME = `${BASE_URL}/api/auth/me`

// Services Endpoints
export const SERVICES_LIST = `${BASE_URL}/api/services`
export const GET_SERVICE_BY_ID = `${BASE_URL}/api/services/:id`
export const CREATE_SERVICE = `${BASE_URL}/api/services`
export const UPDATE_SERVICE = `${BASE_URL}/api/services/:id`
export const DELETE_SERVICE = `${BASE_URL}/api/services/:id`

// Slots Endpoints
export const SLOTS_LIST = `${BASE_URL}/api/slots`
export const GENERATE_SLOTS = `${BASE_URL}/api/slots/generate`
export const DELETE_SLOT = `${BASE_URL}/api/slots/:id`

// Bookings Endpoints
export const CREATE_BOOKING = `${BASE_URL}/api/bookings`
export const GET_MY_BOOKINGS = `${BASE_URL}/api/bookings/my`
export const GET_ALL_BOOKINGS = `${BASE_URL}/api/bookings/admin`
export const GET_BOOKINGS_BY_DATE = `${BASE_URL}/api/bookings/date/:date`
export const CANCEL_BOOKING = `${BASE_URL}/api/bookings/cancel/:id`
export const COMPLETE_BOOKING = `${BASE_URL}/api/bookings/complete/:id`

// Gallery Endpoints
export const GALLERY_LIST = `${BASE_URL}/api/gallery`
export const ADD_GALLERY_IMAGE = `${BASE_URL}/api/gallery`
export const DELETE_GALLERY_IMAGE = `${BASE_URL}/api/gallery/:id`

// Invoices Endpoints
export const CREATE_INVOICE = `${BASE_URL}/api/invoices`
export const GET_ALL_INVOICES = `${BASE_URL}/api/invoices`
export const GET_INVOICE_BY_BOOKING = `${BASE_URL}/api/invoices/:bookingId`
export const MARK_INVOICE_PAID = `${BASE_URL}/api/invoices/:id/pay`

// Dashboard Endpoints
export const DASHBOARD_DATA = `${BASE_URL}/api/dashboard`
