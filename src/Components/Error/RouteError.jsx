import { useRouteError } from "react-router";

const RouteError = () => {
  const error = useRouteError();

  return (
    <div className="text-center items-center space-y-2 flex flex-col max-w-7xl mx-auto px-20 py-10 rounded-3xl bg-gray-200  my-20">
        <img className="max-w-80  rounded-4xl" src="/sad.avif" alt="" />
      <h1 className="text-2xl font-bold text-red-600">Oops! An error occurred.</h1>
      <p className="text-gray-700 text-xl font-bold mt-4">
        {error?.message || "Something went wrong."}
      </p>
    </div>
  );
};

export default RouteError;
