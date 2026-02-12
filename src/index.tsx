import { serve } from "bun";
import index from "./index.html";
import { join } from "path";

const server = serve({
  routes: {
    // API routes - specific routes first
    "/api/hello": {
      async GET(req) {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      },
      async PUT(req) {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": async (req) => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },

    // Serve static assets from public folder
    "/hero.jpg": async () => {
      const file = Bun.file(join(process.cwd(), "public", "hero.jpg"));
      return new Response(file, {
        headers: { "Content-Type": "image/jpeg" },
      });
    },

    "/logo-full.png": async () => {
      const file = Bun.file(join(process.cwd(), "public", "logo-full.png"));
      return new Response(file, {
        headers: { "Content-Type": "image/png" },
      });
    },

    // Serve product images from public/Products folder
    "/Products/*": async (req) => {
      const pathname = new URL(req.url).pathname;
      // URL decode the pathname to handle spaces and special characters
      const decodedPath = decodeURIComponent(pathname);
      const filePath = join(process.cwd(), "public", decodedPath);
      
      // Try the requested path first
      let file = Bun.file(filePath);
      
      // Check if file exists
      if (!(await file.exists())) {
        // Try without .png extension (some files are saved as .jpg.png)
        if (filePath.endsWith('.png')) {
          const jpgPath = filePath.replace(/\.png$/, '.jpg');
          file = Bun.file(jpgPath);
          if (await file.exists()) {
            return new Response(file, {
              headers: { "Content-Type": "image/jpeg" },
            });
          }
        }
        return new Response("Not found", { status: 404 });
      }
      
      return new Response(file, {
        headers: { "Content-Type": file.type || "image/jpeg" },
      });
    },

    // Serve index.html for all unmatched routes - catch-all LAST
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production",
});

console.log(`🚀 Server running at ${server.url}`);
