/**
 * App — router provider. Global context providers (auth, theme,
 * member portal, etc.) plug in here later without touching pages.
 */
import { RouterProvider } from "react-router-dom";
import { router } from "@/routes";

export default function App() {
  return <RouterProvider router={router} />;
}
