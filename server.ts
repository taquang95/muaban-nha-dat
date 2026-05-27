import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse bodies
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Route to proxy target Mautic submissions
  app.post("/api/mautic-submit", async (req, res) => {
    try {
      const { name, email } = req.body;

      const mauticUrl = "https://crm.nambds.vn";
      const mauticFormId = "13";
      const fieldName = "firstname";
      const fieldEmail = "email";

      const submitUrl = `${mauticUrl.replace(/\/$/, "")}/form/submit?formId=${mauticFormId}`;

      // Build x-www-form-urlencoded params matching native Mautic schemas
      const params = new URLSearchParams();
      params.append("mauticform[formId]", mauticFormId);
      params.append("mauticform[formName]", "cam_nang_bds_2026");
      params.append(`mauticform[${fieldName}]`, name || "");
      params.append(`mauticform[${fieldEmail}]`, email || "");

      console.log(`Starting secure server-side Mautic submit to ${submitUrl} ...`);

      const response = await fetch(submitUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Requested-With": "XMLHttpRequest",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        },
        body: params.toString()
      });

      const responseText = await response.text();

      if (!response.ok) {
        throw new Error(`Mautic response error status: ${response.status} - Content: ${responseText.slice(0, 300)}`);
      }

      console.log(`Mautic synchronized successfully. Response length: ${responseText.length}`);

      return res.json({
        success: true,
        message: "Synchronized with Mautic successfully via secure server-side tunnel.",
        status: response.status
      });
    } catch (err: any) {
      console.error("Mautic server-side proxy error:", err);
      // Return details cleanly
      return res.status(500).json({
        success: false,
        error: err.message || "Failed to contact Mautic CRM server"
      });
    }
  });

  // Vite middleware for development in preview container
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Full-Stack Server actively running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
