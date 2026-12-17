// PM2 config for Hostinger VPS deployments: `pm2 start ecosystem.config.cjs && pm2 save`
module.exports = { apps: [{ name: "modelgate", script: "server.js", env: { NODE_ENV: "production", PORT: 3000 }, max_memory_restart: "600M" }] };
