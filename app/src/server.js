const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.url} | PID: ${process.pid}`,
  );

  if (req.url === "/health") {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    return res.end(
      JSON.stringify({
        status: "healthy",
        pid: process.disconnect,
      }),
    );
  }

  if (req.url === "/crash") {
    console.log("Simulating application crash...");
    process.exit(1);
  }

  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Welcome to PM2 Hands-on Labs!",
      pid: process.pid,
      uptime: process.uptime(),
      environment: process.env.NODE_ENV,
    }),
  );
});

server.listen(PORT, () => {
  console.log(`Application running on port ${PORT}`);
  console.log(`Process ID: ${process.pid}`);
});

function shutdown(signal) {
  console.log(`${signal} received. Graceful shutdown started.`);

  server.close(() => {
    console.log("Server closed successfully.");
    process.exit(0);
  });

  setTimeout(() => {
    console.error("Graceful shutdown timed out.");
    process.exit(1);
  }, 10000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
