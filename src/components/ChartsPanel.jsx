import React, { useState } from "react";
import {
    BarChart, Bar,
    LineChart, Line,
    PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

// Paleta de cores (pode trocar se quiser)
const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function ChartsPanel({ headers, rows }) {
    const [xIndex, setXIndex] = useState(0); // coluna eixo X
    const [yIndex, setYIndex] = useState(1); // coluna eixo Y

    if (!headers.length || !rows.length) {
        return (
            <p className="text-gray-500 italic">
                Nenhum dado disponível para gerar gráficos.
            </p>
        );
    }

    // Montar dados para os gráficos
    const chartData = rows.map((row) => ({
        x: row[xIndex],
        y: parseFloat(row[yIndex]) || 0,
    }));

    return (
        <div className="space-y-6">
            {/* Seletor de colunas */}
            <div className="flex flex-wrap gap-4 items-center">
                <label className="text-sm font-medium text-gray-700">
                    Eixo X:
                    <select
                        value={xIndex}
                        onChange={(e) => setXIndex(Number(e.target.value))}
                        className="ml-2 border px-2 py-1 rounded focus:ring focus:ring-blue-300"
                    >
                        {headers.map((h, i) => (
                            <option key={i} value={i}>
                                {h}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="text-sm font-medium text-gray-700">
                    Eixo Y:
                    <select
                        value={yIndex}
                        onChange={(e) => setYIndex(Number(e.target.value))}
                        className="ml-2 border px-2 py-1 rounded focus:ring focus:ring-blue-300"
                    >
                        {headers.map((h, i) => (
                            <option key={i} value={i}>
                                {h}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            {/* Gráfico de Barras */}
            <div className="card">
                <h4 className="font-semibold mb-2">Gráfico de Barras</h4>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="y" fill="#3b82f6" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Gráfico de Linhas */}
            <div className="card">
                <h4 className="font-semibold mb-2">Gráfico de Linhas</h4>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="y" stroke="#10b981" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Gráfico de Pizza */}
            <div className="card">
                <h4 className="font-semibold mb-2">Gráfico de Pizza</h4>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="y"
                            nameKey="x"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label
                        >
                            {chartData.map((_, index) => (
                                <Cell key={index} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}