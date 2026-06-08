export function Button({
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className=" bg-sky-500 hover:bg-sky-700 rounded-lg w-24 h-8 text-white cursor-pointer "
      {...rest}
    >
      {children}
    </button>
  );
}
