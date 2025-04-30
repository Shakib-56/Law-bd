import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Components/Root/Home/Home";
import MyBooking from "../Components/Root/MyBookings/MyBooking";
import Blogs from "../Components/Root/Blogs/Blogs";
import Error from "../Components/Error/Error";
import BlogDetails from "../Components/BlogDetails/BlogDetails";
import LawyerDetails from "../Components/LawyerDetails/LawyerDetails";
import BlogSingleDetails from "../Components/BlogDetails/BlogSingleDetails";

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
          Component:MyBooking,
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
        },
        {
          path: 'lawyer/:lawyerId',
          loader:  ({ params }) => 
            fetch(`/lawyers.json`)
              .then(res => res.json())
              .then(lawyers => {
                const lawyer = lawyers.find(l => l.id === parseInt(params.lawyerId));
                if (!lawyer) throw new Error("Lawyer not found");
                return lawyer;
              }),
          Component: LawyerDetails,
        },
        {
          path:"blog/:blogId",
          loader:({params})=>fetch("/blogs.json").
          then(res=>res.json())
          .then(blogs=>{
            const blog=blogs.find(bl=>bl.id==parseInt(params.blogId));
            if(!blog) throw new Error("blog not found");
            return blog;
          }),
          Component:BlogSingleDetails,
        }
      ]
    },
  ]);