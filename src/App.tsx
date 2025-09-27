import { Route, Routes, Navigate } from "react-router-dom";
import Reception from "./page/reception";
import Login from "./page/login";
import { RoleRoute } from "./routes/role-route";
import { AuthRefresh } from "./bootstrap/auth-refref";
import Doktor from "./page/doktor";
import Admin from "./page/admin";
import AdminProfile from "./page/admin-profile";

function App() {
  return (
    <AuthRefresh>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <RoleRoute roles={["admin"]}>
              <Admin />
            </RoleRoute>
          }
        />

        {/* Admin Profile */}
        <Route
          path="/admin/profile"
          element={
            <RoleRoute roles={["admin"]}>
              <AdminProfile />
            </RoleRoute>
          }
        />

        {/* Doctor sahifasi */}
        <Route
          path="/doctor"
          element={
            <RoleRoute roles={["doctor"]}>
              <Doktor />
            </RoleRoute>
          }
        />

        {/* Reception sahifasi */}
        <Route
          path="/reception"
          element={
            <RoleRoute roles={["reception"]}>
              <Reception />
            </RoleRoute>
          }
        />
      </Routes>
    </AuthRefresh>
  );
}

export default App;
