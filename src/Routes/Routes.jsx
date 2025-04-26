import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Components/Root/Home/Home";
import MyBooking from "../Components/Root/MyBookings/MyBooking";
import Blogs from "../Components/Root/Blogs/Blogs";
import Error from "../Components/Error/Error";
import BlogDetails from "../Components/BlogDetails/BlogDetails";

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
          loader:()=>fetch('/blogs.json'),
          Component:Blogs
        },
  
        {
          path:"*",
          Component:Error,
        },
        {
          index:true,
          path:"/blog-details",
          loader:()=>fetch('/blogs.json'),
          Component:BlogDetails,
        }

        
      ]
    },
  ]);