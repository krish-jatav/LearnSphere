import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const roleRoutes = {
  student: "/student/dashboard",
  instructor: "/instructor/dashboard",
  institute_admin: "/institute/dashboard",
  super_admin: "/superadmin/dashboard",
};

export default function GuestRoute() {
  const { isAuthenticated, user } = useSelector(
    (state) => state.auth
  );

  if (isAuthenticated && user) {
    return (
      <Navigate
        to={roleRoutes[user.role] || "/login"}
        replace
      />
    );
  }

  return <Outlet />;
}