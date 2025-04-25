import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Components/Root/Home/Home";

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
        }
        
      ]
    },
  ]);