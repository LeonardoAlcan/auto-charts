import React from "react";
import { modeOrMax } from "../utils/dataUtils";

export default function ModeOrMax({ rows }) {
    return (
        <div>
            <h3 className="font-semibold mb-2">Resultado: modo (ou máximo)</h3>
            <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse">
                    <thead>
                        <tr>
                            <th className="border p-2 bg-gray-100">Linha</th>
                            <th className="border p-2 bg-gray-100">Valor (modo ou máximo)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((r, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                                <td className="border p-2">{r.join(", ")}</td>
                                <td className="border p-2">{String(modeOrMax(r))}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}