// 本機轉送：127.0.0.1 → Ollama Cloud。本機的 Worker 不走系統 proxy，所以經過這裡。
// 只記模型、狀態、時間與用量，不記內容與金鑰。
import http from "node:http";
export function startUpstream(port, records = []) {
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = Buffer.concat(chunks);
    const row = { model: JSON.parse(body).model, startedAt: Date.now() };
    records.push(row);
    try {
      const up = await fetch((process.env.OLLAMA_TARGET || "https://ollama.com") + req.url, { method: "POST", body, headers: { "Content-Type": "application/json", Authorization: req.headers.authorization || "" } });
      row.status = up.status;
      res.writeHead(up.status, { "Content-Type": up.headers.get("content-type") || "text/plain" });
      let text = "";
      for await (const c of up.body) { text += Buffer.from(c).toString("utf8"); res.write(c); }
      for (const line of text.split("\n")) if (line.startsWith("data:") && line.includes('"usage"')) { try { row.usage = JSON.parse(line.slice(5)).usage || row.usage; } catch { /* 略 */ } }
      if (!up.ok) row.error = text.slice(0, 300);
    } catch (e) { row.error = String(e.cause || e); if (!res.headersSent) res.writeHead(502); }
    row.ms = Date.now() - row.startedAt;
    res.end();
  });
  return new Promise((r) => server.listen(port, "127.0.0.1", () => r(server)));
}
