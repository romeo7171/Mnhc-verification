import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmployeeDirectory from "@/pages/EmployeeDirectory";
import EmployeeProfile from "@/pages/EmployeeProfile";
import AddEmployee from "@/pages/AddEmployee";
import AdminDashboard from "@/pages/AdminDashboard";
import EditEmployee from "@/pages/EditEmployee";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EmployeeDirectory />} />
          <Route path="/employee/:slug" element={<EmployeeProfile />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/add-employee" element={<AddEmployee />} />
          <Route path="/admin/edit-employee/:slug" element={<EditEmployee />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;