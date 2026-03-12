import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { SearchPage } from "./pages/SearchPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { SettingsPage } from "./pages/SettingsPage";
import { CompareLocationsPage } from "./pages/CompareLocationsPage";
import { LocationDetailPage } from "./pages/LocationDetailPage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "search", element: <SearchPage /> },
      { path: "favorites", element: <FavoritesPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "compare", element: <CompareLocationsPage /> },
      { path: "location/:cityName", element: <LocationDetailPage /> }
    ]
  }
]);
export {
  router
};
