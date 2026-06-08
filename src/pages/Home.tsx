import { Header } from "../components/Header/Header";
import Hero from "/Hero.png";

export function Home() {
  return (
    <>
      <Header />
      <section className="flex flex-col md:flex-row bg-slate-600">
        <main className="flex flex-col mt-20 md:mt-0 self-center md:w-150 md:h-100 mx-auto">
          <h1 className="text-6xl text-white">
            Tome as rédias da sua vida financeira.
          </h1>
          <p className="text-white text-xl">
            Quando cada gasto é compreendido e cada meta ganha um propósito, o
            caos dá lugar à tranquilidade de navegar rumo aos seus sonhos.
          </p>
        </main>
        <img src={Hero} className="w-200" alt="Imagem da aplicação" />
      </section>

      {/* <footer>
        <h1>Rodapé da página.</h1>
      </footer> */}
    </>
  );
}
