import express from "express";

const app = express();
const PORT = Number(process.env.PORT ?? 8080);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "${{ values.name }}" });
});

app.listen(PORT, () => {
  console.log(`${{ values.name }} listening on http://localhost:${PORT}`);
});
