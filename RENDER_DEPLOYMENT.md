# Deploy Makazi on Render

The repository includes a Render Blueprint in `render.yaml` for two services:

- `makazi`: the React/Vite static site
- `makazi-api`: the Express API backed by MongoDB Atlas

## Deploy

1. Push this repository to GitHub or another Git provider connected to Render.
2. In Render, choose **New** then **Blueprint**, and select the repository.
3. Set the three secret values requested by the Blueprint on the API service:
   - `MONGODB_URI`: an Atlas connection string for the Makazi database. In Atlas, allow Render's outbound IPs or temporarily allow `0.0.0.0/0` and use a strong database password.
   - `ACCESS_TOKEN_SECRET`: a randomly generated secret with at least 32 characters.
   - `REFRESH_TOKEN_SECRET`: a different randomly generated secret with at least 32 characters.
4. Review the services and deploy the Blueprint. The frontend is configured to call `https://makazi-api.onrender.com/api`; the API CORS allowlist is configured for `https://makazi.onrender.com`.
5. Check `https://makazi-api.onrender.com/api/health`. A healthy response includes `"database":"connected"`.

If you rename either Render service, update `VITE_API_URL` in the static service and `FRONTEND_URL` in the API service to their new HTTPS URLs, then redeploy both services.

## Local development

Use Node.js 20.19 or later. Set `MONGODB_URI`, `ACCESS_TOKEN_SECRET`, and `REFRESH_TOKEN_SECRET` in `server/.env` using `server/.env.example` as a template. Start the API from `server/` with `npm install` and `npm run dev`. In another terminal, run `npm install` and `npm run dev` from `client/`; Vite proxies `/api` requests to `http://localhost:5000`.

Run the client checks with `npm run lint` and `npm run build` from `client/`.
