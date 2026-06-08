import Logo from "../../assets/Logo.png";
// import { useDisclosure } from "@mantine/hooks";
// import { Burger, Drawer } from "@mantine/core";

export function Header() {
  // const [opened, { toggle, close }] = useDisclosure();
  return (
    <header className="fixed top-0 right-0 left-0">
      {/* <nav className="lg:hidden flex justify-between items-center">
        <a href="#">
          <img src={Logo} alt="Home logo." />
        </a>
        <Burger
          size="lg"
          onClick={toggle}
          aria-label="Toggle navigation"
          color="white"
        />
        <Drawer offset={8} radius="md" opened={opened} onClose={close}>
          <ul className=" gap-8 flex flex-col">
            <li>
              <a href="#">Início</a>
            </li>
            <li>
              <a href="#">Sobre</a>
            </li>
            <li>
              <a href="#">App</a>
            </li>
          </ul>
        </Drawer>
      </nav> */}
      <nav
        className="hidden lg:flex justify-between
       items-center px-20"
      >
        <div className="flex items-center gap-20">
          <a href="#">
            <img src={Logo} alt="Home logo." />
          </a>
          {/* <ul className=" gap-8 md:flex text-white">
            <li>
              <a href="#">Início</a>
            </li>
            <li>
              <a href="#">Sobre</a>
            </li>
            <li>
              <a href="#">App</a>
            </li>
          </ul> */}
        </div>
        <a
          href="/register"
          className="bg-sky-500 hover:bg-sky-700 rounded-lg text-white cursor-pointer px-6 py-2 text-center"
        >
          Cadastro
        </a>
      </nav>
    </header>
  );
}
