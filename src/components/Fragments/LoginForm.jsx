import Button from "../Element/Button";
import InputForm from "../Element/input/Index";

const LoginForm = () => {
  return (
    <form action="">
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
      <Button
        type="submit"
        custom="w-full hover:bg-zinc-700 cursor-pointer transition duration-500"
      >
        Login
      </Button>
    </form>
  );
};

export default LoginForm;
