import { createBrowserRouter } from "react-router";
import App from "../App";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Roots from "../layouts/Roots";

import AuthCard from "../pages/admin/AuthCard";
import PortfolioDashboard from "../pages/admin/PortfolioDashboard";
import AddForm from "../pages/AddProjectForm";
import AddProjectForm from "../pages/AddProjectForm";
import AllProjectsPage from "../pages/AllProjectsPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App></App>,

    },
    {
        path: "/admin",
        element: <Roots></Roots>,
        children: [
            {
                index: true,
                element: <AuthCard></AuthCard>
            },
            {
                path: "/admin/dashboard",
                element: <PortfolioDashboard></PortfolioDashboard>
            },
            {
                path: '/admin/all-project',
                element: <AllProjectsPage></AllProjectsPage>

            },
            {
                path: "/admin/add-project",
                element: <AddProjectForm></AddProjectForm>

            }
        ]

    }

])