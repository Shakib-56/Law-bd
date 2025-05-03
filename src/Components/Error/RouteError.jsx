// src/Components/Error/RouteError.jsx
import React from 'react';
import { useRouteError } from 'react-router';

const RouteError = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div className="text-center p-10">
      <h1 className="text-3xl font-bold text-red-600">Oops!</h1>
      <p className="text-lg mt-2">Something went wrong:</p>
      <p className="text-gray-700">{error.message || "Unknown error"}</p>
    </div>
  );
};

export default RouteError;
