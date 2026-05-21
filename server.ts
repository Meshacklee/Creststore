import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import helmet from "helmet";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Security Headers
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        "script-src": ["'self'", "'unsafe-inline'", "https://js.paystack.co", "https://*.paystack.co", "https://*.paystack.com"],
        "connect-src": ["'self'", "https://*.paystack.co", "https://*.paystack.com", "https://*.googleapis.com", "https://*.firebaseio.com", "wss://*.firebaseio.com"],
        "frame-src": ["'self'", "https://js.paystack.co", "https://*.paystack.co", "https://*.paystack.com", "https://*.firebaseapp.com"],
        "img-src": ["'self'", "data:", "https://images.unsplash.com", "https://lh3.googleusercontent.com", "https://*.googleapis.com"],
        "frame-ancestors": ["*"]
      },
    },
    frameguard: false,
    crossOriginOpenerPolicy: false,
    crossOriginResourcePolicy: false
  }));

  app.use(express.json({ limit: '10kb' })); // Limit body size to prevent DoS

  // Paystack Verification Endpoint
  app.post("/api/verify-payment", async (req, res) => {
    const { reference } = req.body;
    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    if (!reference || typeof reference !== 'string' || reference.length > 100) {
      return res.status(400).json({ status: false, message: "Invalid transaction reference format" });
    }

    if (!secretKey) {
      console.error("CRITICAL: Paystack Secret Key not configured");
      return res.status(500).json({ status: false, error: "Server configuration error" });
    }

    try {
      const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${secretKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("Paystack API error:", response.status, errorData);
        return res.status(response.status).json({ status: false, message: "Provider verification failed" });
      }

      const data = await response.json();
      
      // Strict status check
      if (data.status && data.data && data.data.status === 'success') {
        res.json(data);
      } else {
        console.warn(`Unsuccessful payment verification attempt for ref: ${reference}`, data);
        res.status(400).json({ status: false, message: "Transaction was not successful", data: data.data });
      }
    } catch (error) {
      console.error("Paystack verification exception:", error);
      res.status(500).json({ status: false, error: "Internal verification error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        host: '0.0.0.0',
        port: 3000
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
