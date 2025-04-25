import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Components/Root/Home/Home";
import MyBooking from "../Components/Root/MyBookings/MyBooking";
import Blogs from "../Components/Root/Blogs/Blogs";
import Error from "../Components/Error/Error";

export const router = createBrowserRouter([
    {
      path: "/",
      Component:Root,
      children:[
        {
          index:true,
          path:"/",
          loader:()=>fetch('/lawyers.json'),
          Component:Home
        },
        {
          index:true,
          path:"/my-bookings",
          Component:MyBooking
        },
        {
          index:true,
          path:"/blogs",
          Component:Blogs
        },
  
        {
          path:"*",
          Component:Error,
        }

        
      ]
    },
  ]);