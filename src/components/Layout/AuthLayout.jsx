import React from "react";

const AuthLayout = (props) => {
  const { children, title } = props;
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="w-full max-w-xs">
        <h1 className="text-3xl font-bold mb-2 text-zinc-900">{title}</h1>
        <p className="font-medium text-zinc-500 mb-8">
          Welcome, Enter yours details
        </p>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
