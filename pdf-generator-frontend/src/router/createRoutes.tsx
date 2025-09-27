import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "../layouts";
import { Brothers } from "../pages/PDFGenerator/Brothers/Brothers";
import { Copart } from "../pages/PDFGenerator/Copart/Copart";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <Navigate to="brothers" replace />,
        },
        {
          path: "brothers",
          element: <Brothers />,
        },
        {
          path: "copart",
          element: <Copart />,
        },
        {
          path: "*",
          element: <Navigate to="brothers" replace />,
        },
      ],
    },
  ],
  { basename: "/pdf-generator" }
);

export { router };
