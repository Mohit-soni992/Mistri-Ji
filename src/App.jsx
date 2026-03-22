import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { LangProvider } from "./context/LangContext"
import Navbar            from "./components/Navbar"
import HomePage          from "./pages/HomePage"
import Workers           from "./pages/Workers"
import Booking           from "./pages/Booking"
import CustomerDashboard from "./pages/CustomerDashboard"
import WorkerDashboard   from "./pages/WorkerDashboard"
import Login             from "./pages/Login"
import Register          from "./pages/Register"

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("mistriji_token");
  const user  = JSON.parse(localStorage.getItem("mistriji_user") || "{}");
  if (!token) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"         element={<HomePage />} />
          <Route path="/workers"  element={<Workers />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/booking"  element={<ProtectedRoute><Booking /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute role="customer"><CustomerDashboard /></ProtectedRoute>} />
          <Route path="/worker-dashboard" element={<ProtectedRoute role="worker"><WorkerDashboard /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LangProvider>
  )
}
