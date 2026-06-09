export function Table() {
  return (
    <table className="w-full">
      <thead className="bg-blue-500 text-white">
        <tr>
          <th className="border-b">Entrada/saída</th>
          <th className="border-b">Categoria</th>
          <th className="border-b">Data</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border-b">+ 100</td>
          <td className="border-b">Alimentação</td>
          <td className="border-b">20/05/2026</td>
        </tr>
        <tr>
          <td className="border-b">+ 100</td>
          <td className="border-b">Alimentação</td>
          <td className="border-b">20/05/2026</td>
        </tr>
        <tr>
          <td className="border-b">+ 100</td>
          <td className="border-b">Alimentação</td>
          <td className="border-b">20/05/2026</td>
        </tr>
      </tbody>
    </table>
  );
}
