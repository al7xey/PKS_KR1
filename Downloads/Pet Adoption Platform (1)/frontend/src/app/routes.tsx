import { createBrowserRouter } from "react-router";
import { Layout } from "./Layout";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Profile } from "./pages/Profile";
import { ListingDetails } from "./pages/ListingDetails";
import { SellerProfile } from "./pages/SellerProfile";
import { AdminPanel } from "./pages/AdminPanel";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      { path: "profile", Component: Profile },
      { path: "listing/:id", Component: ListingDetails },
      { path: "seller/:id", Component: SellerProfile },
      { path: "admin", Component: AdminPanel },
      { path: "*", Component: Home },
    ],
  },
]);
