import { createBrowserRouter } from "react-router-dom";
import LayoutSite from "../components/layout/LayoutSite";
import HomePage from "../components/pages/home";
import Details from "../components/pages/home/details";
import ActorsDetails from "../components/pages/home/details/actorsDetails/ActorsDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutSite />,
    children: [
      {
        path: "",
        element: <HomePage />,
      },
      {
        path: "details/:type/:id",
        element: <Details />,
      },
      {
        path: "actor/:id",
        element: <ActorsDetails />,
      },
    ],
  },
]);
