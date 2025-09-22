import React, { useRef, useState } from "react";
import * as XLSX from "xlsx";
import { parseCSVText } from "../utils/dataUtils";

export default function Uploader({ onData }) {
    const fileRef = useRef(null);
    const [fileName, setFileName] = useState("");
    const [textAreaValue, setTextAreaValue] = useState("");

    // Recebe um CSV cru (string), converte usanndo utils e sobe para App via onData
    function parseCSV(text) {
        try {
        const parsed = parseCSVText(text);
        onData(parsed);
        } catch (err) {
        console.error("Erro ao parsear CSV:", err);
        alert("Erro ao ler dados. Verifique o formato do CSV.");
        }
    }

    // Handle file input: CSV ou Excel
    function handleFile(e) {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        setFileName(f.name);
        const name = f.name.toLowerCase();
        if (name.endsWith(".csv") || name.endsWith(".txt")) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                const text = String(ev.target.result);
                setTextAreaValue(text); // mostra no textarea
                parseCSV(text);
            };
            reader.readAsText(f, "utf-8");
        } else if (name.endsWith(".xls") || name.endsWith(".xlsx")) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                const data = new Uint8Array(ev.target.result);
                const wb = XLSX.read(data, { type: "array" });
                const firstSheet = wb.SheetNames[0];
                const csv = XLSX.utils.sheet_to_csv(wb.Sheets[firstSheet]);
                setTextAreaValue(csv);
                parseCSV(csv);
            };
            reader.readAsArrayBuffer(f);
        } else {
            alert("Formato não suportado. Use .csv, .txt, .xls ou .xlsx");
        }
    }

    // Colar do clipboard: atualiza textarea e já tenta parsear
    function handlePaste(e) {
        const text = e.clipboardData.getData("text");
        if (!text) return;
        setTextAreaValue(text);
        // parse imediato para conveniência
        parseCSV(text);
        e.preventDefault();
    }

    // Botões de UI
    function handleParseButton() {
        if (!textAreaValue.trim()) return alert("Cole ou digite os dados antes de parsear.");
        parseCSV(textAreaValue);
    }

    function loadExample() {
        const sample = `Produto,Jan,Fev,Mar
A,15000,30000,15000
B,20000,20000,20000
C,10%,20%,70%
TXT,HELLO,world,Test`;
        textAreaValue(sample);
        parseCSV(sample);
    }

    function clear() {
        setTextAreaValue("");
        setFileName("");
        onData({ headers: [], rows: [] });
    }

    return (
        <div className="card">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                    <label className="text-sm font-medium text-slate-700">Cole CSV aqui (Ctrl+V) ou carregue um arquivo</label>
                    <div className="text-xs text-slate-500">Suporta CSV, TXT e Excel (.xls/.xlsx)</div>
                </div>

                <div className="flex items-center gap-2">
                    <input ref={fileRef} type="file" accept=".csv,.txt,.xls,.xlsx" onChange={handleFile} className="hidden" />
                    <button
                    onClick={() => fileRef.current && fileRef.current.click()}
                    className="px-3 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                    aria-label="Upload CSV or Excel"
                    >
                        Upload CSV / Excel
                    </button>
                    <button onClick={loadExample} className="px-3 py-2 border rounded">Carregar exemplo</button>
                    <button onClick={clear} className="px-3 py-2 border rounded">Limpar</button>
                </div>
            </div>

            <div className="mt-3">
                <textarea
                    value={textAreaValue}
                    onChange={(e) => setTextAreaValue(e.target.value)}
                    onPaste={handlePaste}
                    placeholder="Cole dados CSV aqui (ex.: cabeçalho,valor1,valo2...)"
                    className="w-full h-36 p-3 border rounded resize-vertical"
                />
            </div>

            <div className="mt-3 flex items-center gap-2">
                <button onClick={handleParseButton} className="px-3 py-2 bg-green-600 text-white rounded">Parsear dados</button>
                <div className="text-sm text-slate-500">Arquivo: <span className="font-medium text-slate-700">{fileName || "nenhum"}</span></div>
            </div>
        </div>
        );
    }