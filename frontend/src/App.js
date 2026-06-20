import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import EmployeeProfile from "@/pages/EmployeeProfile";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import AddEmployee from "@/pages/AddEmployee";
import EditEmployee from "@/pages/EditEmployee";
import IDCardGenerator from "@/pages/IDCardGenerator";
import ProtectedRoute from "@/components/ProtectedRoute";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Public Routes - Only Employee Profiles */}
          <Route path="/employee/:slug" element={<EmployeeProfile />} />
          
          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLogin />} />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/add-employee" 
            element={
              <ProtectedRoute>
                <AddEmployee />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/edit-employee/:slug" 
            element={
              <ProtectedRoute>
                <EditEmployee />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/id-cards" 
            element={
              <ProtectedRoute>
                <IDCardGenerator />
              </ProtectedRoute>
            } 
          />
          
          {/* Redirect root to admin login */}
          <Route path="/" element={<Navigate to="/admin/login" replace />} />
          
          {/* 404 - Redirect to login */}
          <Route path="*" element={<Navigate to="/admin/login" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;