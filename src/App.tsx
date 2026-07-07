/**
 * App — content provider (Google Sheets CMS with built-in
 * fallback) wrapping the router.
 */
import { RouterProvider } from "react-router-dom";
import { router } from "@/routes";
import { ContentProvider } from "@/context/ContentContext";

export default function App() {
  return (
    <ContentProvider>
      <RouterProvider router={router} />
    </ContentProvider>
  );
}
