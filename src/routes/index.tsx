/**
 * ROUTES — lazy-loaded (code-split) route table.
 * Each page downloads only when first visited.
 */
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ErrorState } from "@/components/shared/ErrorState";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Projects = lazy(() => import("@/pages/Projects"));
const Membership = lazy(() => import("@/pages/Membership"));
const Training = lazy(() => import("@/pages/Training"));
const News = lazy(() => import("@/pages/News"));
const Contact = lazy(() => import("@/pages/Contact"));
const NewsArticle = lazy(() => import("@/pages/NewsArticle"));
const NotFound = lazy(() => import("@/pages/NotFound"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorState />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "projects", element: <Projects /> },
      { path: "membership", element: <Membership /> },
      { path: "training", element: <Training /> },
      { path: "news", element: <News /> },
      { path: "news/:slug", element: <NewsArticle /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
