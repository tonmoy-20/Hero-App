import { createBrowserRouter } from "react-router";
import App from "../App";

import Home from "./../Pages/Home";
import MainLayout from "../Layout/MainLayout";
import Allapps from "../Pages/AllApps";
import Installation from "../Pages/Installation";
import ErrorPage from "../Pages/ErrorPage";
import AppsDetails from "../Pages/AppsDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading.....</p>,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetch("./appData.json"),
      },
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/apps",
        element: <Allapps />,
      },
      {
        path: "/install",
        element: <Installation />,
      },
      {
        path: "/apps/:id",
        element: <AppsDetails />,
      },
    ],
  },
]);
export default router;
