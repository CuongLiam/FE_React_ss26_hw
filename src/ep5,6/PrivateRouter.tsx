import { Navigate, Outlet } from "react-router";

interface PrivateRouterProps {
  isAuth: boolean;
}

export default function PrivateRouter({ isAuth }: PrivateRouterProps) {
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
}
