import Button from "../Element/Button";
import InputForm from "../Element/input/Index";

const RegisterForm = () => {
  return (
    <form action="">
      <InputForm
        label="Name"
        placeholder="Enter your name"
        name="name"
        type="text"
      />
      <InputForm
        label="Email"
        placeholder="example@gmail.com"
        name="email"
        type="email"
      />
      <InputForm
        label="Password"
        placeholder="Enter your password"
        name="password"
        type="password"
      />
      <InputForm
        label="Confirm Password"
        placeholder="Enter password"
        name="confirmpassword"
        type="password"
      />
      <Button
        type="submit"
        custom="w-full hover:bg-zinc-700 cursor-pointer transition duration-500"
      >
        Register
      </Button>
    </form>
  );
};

export default RegisterForm;
