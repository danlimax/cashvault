import { Button } from "../Button/Button";
import { Input } from "../Input/Input";

export function LoginForm() {
  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Formulário enviado");
  }

  return (
    <form
      action=""
      onSubmit={handleSubmit}
      className="flex flex-col justify-center items-center rounded-lg shadow-lg bg-gray-50 w-80 h-80"
    >
      <div className="flex flex-col items-center gap-3 self-center">
        <label>Login</label>
        <Input
          id="email"
          type="email"
          placeholder="Digite seu e-mail"
          className="text-center w-60 bg-white py-2 border border-solid border-black rounded focus:placeholder:text-transparent"
          required
        />
        <Input
          id="password"
          type="password"
          placeholder="Digite sua senha"
          className="text-center w-60 bg-white py-2 border border-solid border-black rounded focus:placeholder:text-transparent"
          required
        />
        <Button type="submit">Enviar</Button>
      </div>
      <span>
        Ainda não tem uma conta?{" "}
        <a href="/register" className="text-blue-400 hover:text-red-400">
          Clique aqui.
        </a>
      </span>
    </form>
  );
}
