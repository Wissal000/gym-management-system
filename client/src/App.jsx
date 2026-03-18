import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Auth from "./pages/auth";
import Services from "./pages/customer/services";
import Landing from "./pages/landing";
import About from "./pages/about";
import ServiceAdd from "./pages/admin/addService";
import AdminServices from "./pages/admin/serviceActions";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/dashboard";
import GetAllBookings from "./pages/admin/getAllBookings";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="adminServices" element={<AdminServices />} />
            <Route path="" element={<Dashboard />} />
            <Route path="addService" element={<ServiceAdd />} />
            <Route path="Booking" element={<GetAllBookings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
