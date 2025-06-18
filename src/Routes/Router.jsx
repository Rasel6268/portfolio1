import { createBrowserRouter } from "react-router";
import App from "../App";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Roots from "../layouts/Roots";

import AuthCard from "../pages/admin/AuthCard";
import PortfolioDashboard from "../pages/admin/PortfolioDashboard";
import AddForm from "../pages/admin/AddProjectForm";
import AddProjectForm from "../pages/admin/AddProjectForm";
import AllProjectsPage from "../pages/admin/AllProjectsPage";
import UpdateProject from "../pages/admin/UpdateProject";
import axios from "axios";
import Blogs from "../pages/admin/Blogs";
import BlogList from "../pages/admin/BlogList";
import Contacts from "../pages/admin/Contacts";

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

            },
            {
                path:"/admin/add-blogs",
                element: <Blogs></Blogs>

            },
            {
                path:"/admin/blog-list",
                element:<BlogList></BlogList>
            },
            {
                path:"/admin/project-update/:id",
                loader: ({params}) => axios.get(`http://localhost:3000/single_project/${params.id}`),
                element:<UpdateProject></UpdateProject>
            },
            {
                path:"/admin/contact",
                element: <Contacts></Contacts>
            }
        ]

    }

])