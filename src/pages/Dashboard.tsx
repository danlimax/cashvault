import { Balance } from "../components/Balance/Balance";
import { Outlet } from "react-router";
import { SideBar } from "../components/SideBar/SideBar";
import { PiCoinsDuotone, PiPlusCircle, PiSubtractSquare } from "react-icons/pi";
import { Table } from "../components/Table/Table";
export function Dashboard() {
  return (
    <>
      <div className="flex">
        <SideBar />
        {/* <header>
          <h2>Dashboard</h2>
          <input type="text" />
        </header> */}
        <main className="flex-1">
          <section className="flex  md:justify-center gap-6">
            <Balance
              text={"Saldo total"}
              NewIcon={PiCoinsDuotone}
              showBalance={true}
              balance={"3000"}
            />
            <Balance text={"Entrada"} NewIcon={PiPlusCircle} balance={"3000"} />
            <Balance
              text={"Saída"}
              NewIcon={PiSubtractSquare}
              balance={"3000"}
            />
          </section>
          <section className="flex justify-center overflow-x-auto w-206 rounded-lg">
            <Table />
          </section>
          <Outlet />
        </main>
      </div>
    </>
  );
}
