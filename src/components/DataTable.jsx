import React from "react";

export default function DataTable({ headers, rows, setHeaders, setRows }) {
    if (!headers.length) {
        return (
            <p className="text-gray-500 italic">
                Nenhum dado carregado ainda. Faça upload de um CSV/Excel.
            </p>
        );
    }

    // Função para atualizar o nome de uma coluna
    function handleHeaderChange(index, newName) {
        const updatedHeaders = [...headers];
        updatedHeaders[index] = newName;
        setHeaders(updatedHeaders);
    }

    // Função para atualizar células da tabela
    function handleCellChange(rowIndex, colIndex, newValue) {
        const updatedRows = [...rows];
        updatedRows[rowIndex][colIndex] = newValue;
        setRows(updatedRows);
    }

    return (
        <div className="overflow-x-auto">
            <table className="table-auto border-collapse border border-gray-300 w-full text-sm shadow-sm">
                <thead className="bg-slate-100">
                    <tr>
                        {headers.map((header, i) => (
                            <th
                                key={i}
                                className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-700"
                            >
                                <input
                                    type="text"
                                    value={header}
                                    onChange={(e) => handleHeaderChange(i, e.target.value)}
                                    className="w-full px-1 py-0.5 border rounded focus:ring focus:ring-blue-300"
                                />
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, rowIndex) => (
                        <tr
                            key={rowIndex}
                            className={rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50"}
                        >
                            {row.map((cell, colIndex) => (
                                <td
                                    key={colIndex}
                                    className="border border-gray-300 px-3 py-1"
                                >
                                    <input
                                        type="text"
                                        value={cell}
                                        onChange={(e) =>
                                            handleCellChange(rowIndex, colIndex, e.target.value)
                                        }
                                        className="w-full px-1 py-0.5 border rounded focus:ring focus:ring-blue-300"
                                    />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}