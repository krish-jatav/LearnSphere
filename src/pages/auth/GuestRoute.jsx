
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { roleRoutes } from "../../routes/roleRoutes";

export default function GuestRoute() {
  const { user } = useAuth();

  if (user) {
    return (
      <Navigate
        to={roleRoutes[user.role] || "/login"}
        replace
      />
    );
  }

  return <Outlet />;
}
