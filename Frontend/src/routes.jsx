import { createBrowserRouter } from "react-router-dom";
import { Navigate } from "react-router-dom";
import BaseLayout from "./layouts/BaseLayout";
import AuthLayout from "./layouts/AuthLayout";
import AdminLayout from "./layouts/AdminLayout";

// Admin pages
import AdminLoginPage from "./pages/Admin/AdminLoginPage";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminBookings from "./pages/Admin/AdminBookings";
import AdminServices from "./pages/Admin/AdminServices";
import AdminGallery from "./pages/Admin/AdminGallery";
import AdminInvoices from "./pages/Admin/AdminInvoices";
import AdminSlots from "./pages/Admin/AdminSlots";

// Client pages
import HomePage from "./pages/Client/HomePage";
import LoginPage from "./pages/Client/LoginPage";
import RegisterPage from "./pages/Client/RegisterPage";
import ServicesPage from "./pages/Client/ServicesPage";
import GalleryPage from "./pages/Client/GalleryPage";
import BookAppointmentPage from "./pages/Client/BookAppointmentPage";
import MyBookingsPage from "./pages/Client/MyBookingsPage";

export const router = createBrowserRouter([
  // Root redirect
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },

  // Client pages (public)
  {
    path: "/",
    element: <BaseLayout />,
    children: [
      {
        path: "/home",
        element: <HomePage />,
      },
      {
        path: "services",
        element: <ServicesPage />,
      },
      {
        path: "gallery",
        element: <GalleryPage />,
      },
      {
        path: "book-appointment",
        element: <BookAppointmentPage />,
      },
      {
        path: "my-bookings",
        element: <MyBookingsPage />,
      },
    ],
  },

  // Auth pages (without header)
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },

  // Admin login (public)
  {
    path: "/admin/login",
    element: <AdminLoginPage />,
  },

  // Admin dashboard and pages
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <AdminDashboard />,
      },
      {
        path: "bookings",
        element: <AdminBookings />,
      },
      {
        path: "services",
        element: <AdminServices />,
      },
      {
        path: "gallery",
        element: <AdminGallery />,
      },
      {
        path: "invoices",
        element: <AdminInvoices />,
      },
      {
        path: "slots",
        element: <AdminSlots />,
      },
    ],
  },

  // Catch-all - redirect unknown routes to home
  {
    path: "*",
    element: <Navigate to="/home" replace />,
  },
]);

export default router;
