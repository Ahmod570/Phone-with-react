import { createBrowserRouter } from "react-router";
import Root from "./root";
import Home from "../Home/home";
import Favourite from "../Components/Phones/Favourite/favourite";
import Contact from "../Contact/contact";
import PhoneDetails from "../Components/Phones/phoneDetails";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root/>,
    children:[
        {
            path:"/",
            element:<Home/>
        },
        {
            path:"/Favourite",
            element:<Favourite/>
        },
        {
            path:"/Contact",
            element:<Contact/>
        },
        {
            path:"/phone/:slug",
            element:<PhoneDetails/>,
            loader:({params})=>{fetch(`https://openapi.programming-hero.com/api/phone/${params.slug}`)}
        },
    ],
  },

]);
export default router;