import AuthLayout from "../components/Layout/AuthLayout";
import RegisterForm from "../components/Fragments/RegisterForm";
import { Link } from "react-router-dom";

const RegisterPage = () => {
  return (
    <AuthLayout title="Register for your account">
      <RegisterForm />
      <p className="text-sm mt-5 text-center">
        Have an account?{" "}
        <Link to="/login" className="font-bold">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
