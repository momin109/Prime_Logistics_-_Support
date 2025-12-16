import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Service from "../pages/Service";
import About from "../pages/About";
import Qhse from "../pages/Qhse";
import Contact from "../pages/Contact";
import WebActivities from "../pages/WebActivities";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true, // default route
        element: <Home />,
      },
      {
        path: "service",
        element: <Service />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "qhse",
        element: <Qhse />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "work_activities",
        element: <WebActivities />,
      },
    ],
  },
]);

export default router;
