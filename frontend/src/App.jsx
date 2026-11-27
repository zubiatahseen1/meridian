import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import HomePage from "./pages/Home/HomePage";
import ClientsPage from "./pages/Clients/ClientsPage";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import { Home } from "lucide-react";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "clients", element: <ClientsPage /> },
      { path: "unauthorized", element: <Unauthorized /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
