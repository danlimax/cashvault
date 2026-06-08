import { Button } from "../Button/Button";
import { Input } from "../Input/Input";

export function RegisterForm() {
  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Formulário enviado");
  }

  return (
    <form
      action=""
      onSubmit={handleSubmit}
      className="flex flex-col justify-center items-center shadow-lg rounded-lg bg-gray-50 w-80 h-80"
    >
      <div className="flex flex-col items-center gap-3 self-center">
        <label>Cadastro</label>
        <Input
          id="email"
          type="email"
          placeholder="exemplo@gmail.com"
          className="text-center w-60 bg-white py-2 border border-solid border-black rounded focus:placeholder:text-transparent"
        />
        <Input
          id="email-confirmation"
          type="email"
          placeholder="Confirme seu e-mail"
          className="text-center w-60 bg-white py-2 border border-solid border-black rounded focus:placeholder:text-transparent"
        />
        <Input
          id="password"
          type="password"
          placeholder="Digite sua senha"
          className="text-center w-60 bg-white py-2 border border-solid border-black rounded focus:placeholder:text-transparent"
        />
        <Button type="submit">Enviar</Button>
      </div>
      <span>
        Já possui uma conta?{" "}
        <a href="/login" className="text-blue-400 hover:text-red-400">
          Clique aqui.
        </a>
      </span>
    </form>
  );
}
