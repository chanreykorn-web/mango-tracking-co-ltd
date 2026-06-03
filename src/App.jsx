import Themplate from "./templates/Themplate";
import "./themes/themes.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Analysis from "./pages/Analysis";
import SignIn from "./pages/Auth/SignIn";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Themplate />}>
          <Route index element={<Dashboard />} />
          <Route path="trip" element={<Dashboard />} />
          <Route path="driver-performance" element={<Dashboard />} />
          <Route path="speed-violation" element={<Dashboard />} />
          <Route path="idle-analysis" element={<Analysis />} />
          <Route path="connectivity" element={<Dashboard />} />
          <Route path="inspection" element={<Dashboard />} />
          <Route path="maintenance" element={<Dashboard />} />
          <Route path="reports" element={<Dashboard />} />
          <Route path="compliance" element={<Dashboard />} />
          <Route path="geofence" element={<Dashboard />} />
          <Route path="integration" element={<Dashboard />} />
          <Route path="settings" element={<Dashboard />} />
          <Route path="users" element={<Dashboard />} />
        </Route>
        <Route path="/signin" element={<SignIn />} />
      </Routes>
    </BrowserRouter>
  );
}
