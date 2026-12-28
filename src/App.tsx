import { Navigate, Route, Routes } from "react-router-dom";
import CoordinatorLayout from "./components/CoordinatorLayout";
import { CoordinatorLogin, CoordinatorRegister, VictimLogin, VictimRegister } from "./pages/Auth";
import {
  Administration,
  Alerts,
  IncidentManagement,
  IncidentMap,
  Overview,
  RescuePlanning,
  ResourceAnalysis,
  Resources,
  Shelters,
  Tasks,
  Verification,
  Welfare
} from "./pages/CoordinatorPages";
import SOS from "./pages/SOS";
import VictimDashboard from "./pages/VictimDashboard";
import Welcome from "./pages/Welcome";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/coordinator/login" element={<CoordinatorLogin />} />
      <Route path="/coordinator/register" element={<CoordinatorRegister />} />
      <Route path="/victim/login" element={<VictimLogin />} />
      <Route path="/victim/register" element={<VictimRegister />} />
      <Route path="/sos" element={<SOS />} />
      <Route path="/victim" element={<VictimDashboard />} />
      <Route path="/coordinator" element={<CoordinatorLayout />}>
        <Route index element={<Overview />} />
        <Route path="incidents" element={<IncidentManagement />} />
        <Route path="map" element={<IncidentMap />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="resources" element={<Resources />} />
        <Route path="planning" element={<RescuePlanning />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="shelters" element={<Shelters />} />
        <Route path="analysis" element={<ResourceAnalysis />} />
        <Route path="welfare" element={<Welfare />} />
        <Route path="verification" element={<Verification />} />
        <Route path="admin" element={<Administration />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
