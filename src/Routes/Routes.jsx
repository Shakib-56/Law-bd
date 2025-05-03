import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Components/Root/Home/Home";
import MyBooking from "../Components/Root/MyBookings/MyBooking";
import Blogs from "../Components/Root/Blogs/Blogs";
import BlogDetails from "../Components/BlogDetails/BlogDetails";
import LawyerDetails from "../Components/LawyerDetails/LawyerDetails";
import BlogSingleDetails from "../Components/BlogDetails/BlogSingleDetails";
import { Suspense } from "react";
import Loader from "../Components/Loader/Loader";
import PageError from "../Components/Error/PageError";
import RouteError from "../Components/Error/RouteError";
import ErrorLayout from "../Components/ErrorLayout/ErrorLayout";

const loadLawyers = async () => {
  const response = await fetch('/lawyers.json');
  if (!response.ok) throw new Error('Failed to load lawyers');
  return response.json();
};
export const router = createBrowserRouter([
    {
      path: "/",
      Component:Root,
      children:[
        {
          index:true,
          loader: async () => {
            const lawyers = await loadLawyers();
            return { lawyers };
          },
          element:<Suspense fallback={<div className="max-w-7xl text-center mx-auto">
            <Loader></Loader>
          </div>}>
            <Home ></Home>
          </Suspense>
        },
        {
          path:"home",
          loader: async () => {
            const lawyers = await loadLawyers();
            return { lawyers };
          },
          element:<Suspense fallback={<div className="max-w-7xl text-center mx-auto">
            <Loader></Loader>
          </div>}>
            <Home></Home>
          </Suspense>

        },
        {
          path:"my-bookings",
          element:<MyBooking></MyBooking>
        },
        {
          path:"blogs",
          loader:()=>fetch('/blogs.json'),
          element:<Blogs></Blogs>
        },
  
        {
          path:"*",
          element:<ErrorLayout><PageError /></ErrorLayout>,
        },
        {
          path:"/blog-details",
          loader:()=>fetch('/blogs.json'),
          element:<BlogDetails></BlogDetails>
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
          element:<LawyerDetails></LawyerDetails>,
          errorElement:<ErrorLayout><RouteError /></ErrorLayout>, 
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
          element:<BlogSingleDetails></BlogSingleDetails>,
          errorElement:<RouteError></RouteError>

        },
        {
          path: "404",
          element: <ErrorLayout><PageError /></ErrorLayout>
        },
      ]
    },
    {
      path:"*",
      element:<PageError></PageError>
    },
  ]);