module.exports = {
  apps: [
    {
      name: "pm2-demo",
      script: "./src/server.js",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "200M",
      restart_delay: 3000,
      min_uptime: "10s",
      max_restarts: 10,
      env: {
        NODE_ENV: "development",
        PORT: 3000,
      },
      out_file: "/app/logs/out.log",
      error_file: "/app/logs/error.log",
      merge_logs: true,
      time: true,
    },
  ],
};
