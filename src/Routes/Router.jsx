import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Layout from "../Layout/Layout";
import Results from "../Pages/Results";
import Audits from "../Pages/Audits";
import Process from "../Pages/Process";
import Services from "../Pages/Services";

const router = createBrowserRouter([
    {
        path:'/',
        element : <Layout/>,
        children: [
            {
              path: '/',
              element: <Home/>
            },
            {
                path: '/results',
                element: <Results/>
            },
            {
                path: '/audits',
                element: <Audits/>
            },
            {
                path: '/services',
                element :<Services/>
            },
            {
                path:'/process',
                element:<Process/>
            }
        ]
    }
])
export {router}