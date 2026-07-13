// Vercel serverless entrypoint for the shared API.
//
// This file lives at the repo root (not inside artifacts/api-server) because
// Vercel's zero-config Node runtime auto-detects any file under a top-level
// `/api` directory as a serverless function and routes matching requests to
// it directly - no rewrites needed. The catch-all filename ([...path]) makes
// it match every `/api/*` request.
//
// It re-exports the same Express app used by the Replit workflow
// (artifacts/api-server) unmodified. Express apps are callable with the
// `(req, res) => void` signature, which Vercel's Node runtime accepts
// directly as a serverless function handler.
import app from "../artifacts/api-server/src/app";

export default app;
