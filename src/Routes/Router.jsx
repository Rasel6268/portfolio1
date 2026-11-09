import React, { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
import App from "../App";
import Roots from "../layouts/Roots";
import LoadingFallback from "../components/LoadingFallback";
import api from "../api/api";
import BlogPage from "../pages/BlogPage";
import NotFound from "../pages/NotFound";

// Lazy-loaded Admin Components for bundle size optimization & code splitting
const AuthCard = lazy(() => import("../pages/admin/AuthCard"));
const PortfolioDashboard = lazy(() => import("../pages/admin/PortfolioDashboard"));
const AddProjectForm = lazy(() => import("../pages/admin/AddProjectForm"));
const AllProjectsPage = lazy(() => import("../pages/admin/AllProjectsPage"));
const UpdateProject = lazy(() => import("../pages/admin/UpdateProject"));
const Blogs = lazy(() => import("../pages/admin/Blogs"));
const BlogList = lazy(() => import("../pages/admin/BlogList"));
const Contacts = lazy(() => import("../pages/admin/Contacts"));

const withSuspense = (Component) => (
  <Suspense fallback={<LoadingFallback />}>
    {React.createElement(Component)}
  </Suspense>
);

export const router = createBrowserRouter([
{
  path: "/",
    element: <App />,
      errorElement: <NotFound />,
  },
{
  path: "/blog",
    element: <BlogPage />,
  },
{
  path: "/blogs",
    element: <BlogPage />,
  },
{
  path: "/login",
    element: withSuspense(AuthCard),
  },
{
  path: "/register",
    element: withSuspense(AuthCard),
  },
{
  path: "/admin",
    element: <Roots />,
      errorElement: <NotFound />,
        children: [
          {
            index: true,
            element: withSuspense(AuthCard),
          },
          {
            path: "dashboard",
            element: withSuspense(PortfolioDashboard),
          },
          {
            path: "all-project",
            element: withSuspense(AllProjectsPage),
          },
          {
            path: "add-project",
            element: withSuspense(AddProjectForm),
          },
          {
            path: "add-blogs",
            element: withSuspense(Blogs),
          },
          {
            path: "blog-list",
            element: withSuspense(BlogList),
          },
          {
            path: "project-update/:id",
            loader: async ({ params }) => {
              try {
                const response = await api.get(`/single_project/${params.id}`);
                return response;
              } catch (error) {
                console.error("Failed to load project:", error?.message || error);
                return { data: null };
              }
            },
            element: withSuspense(UpdateProject),
          },
          {
            path: "contact",
            element: withSuspense(Contacts),
          },
        ],
  },
{
  path: "*",
    element: <NotFound />,
  },
]);