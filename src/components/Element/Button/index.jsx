const Button = (props) => {
  const { children, type = "button", custom = "" } = props;

  return (
    <button
      type={type}
      className={`h-10 px-6 font-semibold rounded-md bg-zinc-900 text-white ${custom}`}
    >
      {children}
    </button>
  );
};

export default Button;
