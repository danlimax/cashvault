export function Input({
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="w-60 bg-white py-2 border border-solid border-black rounded focus:placeholder:text-transparent"
      {...rest}
    />
  );
}
