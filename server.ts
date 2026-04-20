import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import helmet from "helmet";
import { performForensicAudit } from "./src/api/audit.js";
import { auditTransaction } from "./src/api/chronos.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Security & CORS for Production
  app.use(helmet({
    contentSecurityPolicy: false, // Managed in index.html
  }));
  
  app.use(cors({
    origin: ['https://acasovereign.online', 'https://www.acasovereign.online', 'http://localhost:3000'],
    methods: ['GET', 'POST'],
    credentials: true
  }));

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/audit", async (req, res) => {
    const { region, input } = req.body;
    try {
      const result = await performForensicAudit(region, input);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Audit failed" });
    }
  });

  app.post("/api/chronos", async (req, res) => {
    const { txData } = req.body;
    try {
      const result = await auditTransaction(txData);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Chronos audit failed" });
    }
  });

  app.post("/api/verify-pi-payment", async (req, res) => {
    const { paymentId } = req.body;
    try {
      // In production, this would call the Pi Horizon API
      // For now, we simulate a successful verification for any valid-looking paymentId
      if (paymentId && paymentId.length > 5) {
        res.json({ status: "verified", paymentId });
      } else {
        res.status(400).json({ status: "failed", error: "Invalid paymentId" });
      }
    } catch (error) {
      res.status(500).json({ error: "Verification failed" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
