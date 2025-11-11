const Button = ({
  width = "w-max",
  text = "Button",
  customStyle = "bg-gray-600 text-white",
  onClick = () => {},
}) => {
  return (
    <button
      onClick={onClick}
      className={`${width} p-2 ${customStyle} rounded text-lg font-semibold cursor-pointer`}
    >
      {text}
    </button>
  );
};

export default Button;
