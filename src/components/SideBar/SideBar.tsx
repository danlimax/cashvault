import Logo from "../../assets/Logo.png";

export function SideBar() {
  return (
    <aside className="hidden md:flex flex-col items-center bg-indigo-950 w-60 h-screen ">
      <img src={Logo} alt="Logo" />
      <nav>
        <ul className="text-white">
          <li>
            <a href="#" className="md:hover:bg-white md:hover:text-black">
              Dashboard
            </a>
          </li>
          <li>
            <a href="#" className="md:hover:bg-white md:hover:text-black">
              Análises
            </a>
          </li>
          <li>
            <a href="#" className="md:hover:bg-white md:hover:text-black">
              Contabilidade
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
