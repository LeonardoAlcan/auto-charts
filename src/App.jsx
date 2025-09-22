import React, { useState } from "react";
import Header from "./components/Header";
import Uploader from "./components/Uploader";
import DataTable from "./components/DataTable";
import ChartsPanel from "./components/ChartsPanel";
import TextTools from "./components/TextTools";
import ModeOrMax from "./components/ModeOrMax";
import { detectColumnTypes, invertCase, downloadCSV } from "./utils/dataUtils";

export default function App() {
  const [headers, setHeaders] = useState([]);
  const [rows, setRows] = useState([]);

  function handleData({ headers: h, rows: r }) {
    setHeaders(h);
    setRows(r);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <Header title="AutoCharts" subtitle="ferramenta para ADM" />

      <main className="max-w-6xl mx-auto space-y-6">
        <Uploader onData={handleData} />

        {/* Preview da tabela (componente separado) */}
        <div className="card">
          <h3 className="font-semibold mb-3">Tabela (preview)</h3>
          <DataTable headers={headers} rows={rows} setHeaders={setHeaders} setRows={setRows} />
        </div>

        {/* Gráficos */}
        <div className="card">
          <h3 className="font-semibold mb-3">Gráficos</h3>
          <ChartsPanel headers={headers} rows={rows} types={[]} />
        </div>
      </main>
    </div>
  );
}