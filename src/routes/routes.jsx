import { createBrowserRouter } from "react-router";
import Root from "../layout/Root/Root";
import ErrorPage from "../components/ErrorPage/ErrorPage";
import Home from "../pages/Home";
import Apps from "../pages/Apps";
import Installation from "../pages/installation";
import NoAppFound from "../components/NoAppFound/NoAppFound";
import AppsDetails from "../components/AppsDetails/AppsDetails";



const router = createBrowserRouter([
    {
        path: "/",
        element: <Root></Root>,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/apps',
                Component: Apps
            },
            {
                path: '/installation',
                Component: Installation
            },
            {
                path: '/app/:appId',
                Component: AppsDetails
            }
        ]
    },
    {
        path: '/apps/*',
        Component: NoAppFound
    }
]);

export default router