import React from "react";

export default function TextTools({ invertChecked, setInvertChecked }) {
    return (
        <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
                <input type="checkbox" checked={invertChecked} onChange={(e) => setInvertChecked(e.target.checked)} />
                Inverter maiúsculas / minúsculas (visual)
            </label>
            <div className="text-sm text-slate-500">Marca para visualizar os dados invertidos (não altera origem até confirmar).</div>
        </div>
    );
}