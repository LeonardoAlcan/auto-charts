import React from "react";

export default function Header ({ title = "AutoCharts", subtitle = "ferramenta para ADM" }) {
    return (
        <header className="max-w-6xl mx-auto mb-6">
            <div className="bg-white rounded-2x1 shadow p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3x1 font-bold text-slate-800">
                        {title} <span className="text-blue-600">- {subtitle}</span>
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Cole ou carregue um CSV/Excel e a ferramente sugere gráficos automaticamente.
                    </p>
                </div>

                <div className="text-sm text-slate-500">
                    <div>Pronto para transformar dados em gráficos.</div>
                </div>
            </div>
        </header>
    );
}