import Papa from "papaparse";

/* helpers para detecção/transformação de dados */

export function isNumeric(value) {
    if (value === null || value === undefined) return false;
    const s = String(value).trim().replace(/,/g, ".").replace(/%/g, "");
    if (s === "") return false;
    return !Number.isNaN(Number(s));
}

export function parseCSVText(text) {
    // retorna { headers: [...], rows: [[...], ...] }
    const res = Papa.parse(text.trim(), { skipEmptyLines: true });
    const all = res.data || [];
    if (all.length === 0) return { headers: [], rows: [] };

    const first = all[0];
    const numericInFirst = first.filter((c) => isNumeric(c)).length;

    let headers = [], rows = [];
    if (numericInFirst < first.length) {
        headers = first.map((c) => String(c ?? "").trim() || "COL");
        rows = all.slice(1).map((r) => r.map((c) => String(c ?? "").trim()));
    } else {
        headers = all[0].map((_, i) => `C${i+1}`);
        rows = all.map((r) => r.map((c) => String(c ?? "").trim()));
    }
    return { headers, rows };
}

export function detectColumnTypes(headers, rows) {
    // retorna array com 'number' | 'percentage' | 'text'
    if (!headers || headers.length === 0) return [];
    const types = headers.map((_) => "text");
    const cols = headers.length;
    for (let c = 0; c < cols; c++) {
        let numCount = 0, pctCount = 0, textCount = 0;
        for (let r = 0; r < rows.length; r++) {
            const cell = String(rows[r][c] ?? "");
            if (cell.includes("%")) pctCount++;
            else if (isNumeric(cell)) numCount++;
            else textCount++;
        }
        if (pctCount >= Math.max(1, Math.floor(rows.length / 2))) types[c] = "percentage";
        else if (numCount >= Math.max(1, Math.floor(rows.length / 2))) types[c] = "number";
        else types[c] = "text";
    }
    return types;
}

export function modeOrMax(arr) {
    // arr = ['15000','30000','15000', ...]
    const cleaned = arr
        .map ((v) => {
            const s = String(v ?? "").replace(/,/g, ".").replace(/%/g, "").trim();
            return isNaN(Number(s)) ? NaN : Number(s);
        })
        .filter((x) => !Number.isNaN(x));
    if (cleaned.length === 0) return null;
    const freq = {};
    let maxCount = 0;
    let node = null;
    for (const v of cleaned) {
        freq[v] = (freq[v] || 0) + 1;
        if (freq[v]> maxCount) {
            maxCount = freq[v];
            mode = v;
        }
    }
    if (maxCount > 1) return mode;
    return Math.max(...cleaned);
}

export function invertCase(s) {
    return String(s ?? "")
        .split("")
        . map((ch) => {
            if (ch >= "a" && ch <= "z") return ch.toUpperCase();
            if (ch >= "A" && ch <= "Z") return ch.toLowerCase();
            return ch;
        })
        .join("");
}

export function downloadCSV(headers, rows, filename = "export.csv") {
    const csv = Papa.unparse({ fields: headers, data: rows });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
}