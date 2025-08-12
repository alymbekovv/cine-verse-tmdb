import { RouterProvider } from "react-router";
import AntdProviders from "./providers/AntdProviders";
import ReactQueryProviders from "./providers/ReactQueryProviders";
import { router } from "./routes/MainRoutes";

const App = () => {
  return (
    <AntdProviders>
      <ReactQueryProviders>
        <RouterProvider router={router} />
      </ReactQueryProviders>
    </AntdProviders>
  );
};

export default App;
