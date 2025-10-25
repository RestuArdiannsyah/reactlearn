import AuthLayout from "../components/Layout/AuthLayout";
import LoginForm from "../components/Fragments/LoginForm";
import { Link } from "react-router-dom";

const loginPage = () => {
  return (
    <AuthLayout title="Login to your account">
      <LoginForm />
      <p className="text-sm mt-5 text-center">
        Don't have an account?{" "}
        <Link to="/register" className="font-bold">
          Register
        </Link>
      </p>
    </AuthLayout>
  );
};

export default loginPage;
