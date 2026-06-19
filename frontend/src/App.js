import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmployeeDirectory from "@/pages/EmployeeDirectory";
import EmployeeProfile from "@/pages/EmployeeProfile";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EmployeeDirectory />} />
          <Route path="/employee/:slug" element={<EmployeeProfile />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;