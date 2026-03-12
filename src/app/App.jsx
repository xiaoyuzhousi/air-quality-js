var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { RouterProvider } from "react-router";
import { router } from "./routes";
function App() {
  return <RouterProvider router={router} />;
}
__name(App, "App");
export {
  App as default
};
