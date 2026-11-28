import React from "react";
import { useDispatch } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Login from "../../features/auth/ui/pages/Login";
import Register from "../../features/auth/ui/pages/Register";
import Home from "../../features/dashboard/ui/pages/Home";
import { useEffect } from "react";
import { currentLoggedEmployee } from "../../features/auth/state/auth/authAction.jsx";
import PublicRoute from "../protectedRoutes/PublicRoute.jsx";
import ProtectedRoute from "../protectedRoutes/ProtectedRoute.jsx";
import { commonRoutes } from "./commonRoutes.jsx";
import RoleBasedRoute from "../protectedRoutes/RoleBasedRoute.jsx";
import { adminRoutes } from "./adminRoutes.jsx";
import { employeeRoutes } from "./employeeRoutes.jsx";

const AppRoutes = () => {
  let dispatch = useDispatch();
  useEffect(() => {
    (() => {
      dispatch(currentLoggedEmployee());
    })();
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoute />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <Login />,
            },
            {
              path: "register",
              element: <Register />,
            },
          ],
        },
      ],
    },
    {
      path: "/home",
      element: <ProtectedRoute />,
      children: [
        {
          path: "",
          element: <DashboardLayout />,
          children: [
            ...commonRoutes,
            {
              element: <RoleBasedRoute allowedRoles={"admin"} />,
              children: adminRoutes,
            },
            {
              element: <RoleBasedRoute allowedRoles={"employee"} />,
              children: employeeRoutes,
            },
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
export default AppRoutes;
