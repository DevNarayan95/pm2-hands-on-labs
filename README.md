# PM2 Hands-On Labs

A practical, Docker-based learning repository for mastering **PM2 process management in Node.js applications** through real-world exercises.

Learn process management, automatic restarts, crash recovery, monitoring, clustering, logging, and production operations — without installing Node.js or PM2 locally.

## Tech Stack

- **Node.js 22** – Application runtime
- **PM2** – Process management
- **Docker** – Containerization
- **Docker Compose** – Container orchestration
- **JavaScript** – Application development

## Architecture

```mermaid
flowchart TD
    A[Developer / curl]
    B[Docker Compose]
    C[Docker Container]
    D[PM2 Runtime]
    E[Node.js Application]
    F[Application Logs]

    A --> B --> C --> D --> E
    E --> F
    E -. Crash .-> D
    D -. Auto Restart .-> E
```

## Prerequisites

- Docker Desktop / Docker Engine
- Docker Compose v2
- Git
- Terminal

No local Node.js, npm, or PM2 installation required.

## Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/DevNarayan95/pm2-hands-on-labs.git
cd pm2-hands-on-labs
```

**2. Build and start the application**

```bash
docker compose up -d --build
```

**3. Check container status**

```bash
docker compose ps
```

**4. Check PM2 processes**

```bash
docker compose exec pm2-app pm2 list
```

**5. Test the application**

```bash
curl http://localhost:3000
curl http://localhost:3000/health
```

## Project Structure

```text
pm2-hands-on-labs/
├── app/
│   ├── package.json
│   └── src/
│       └── server.js
├── config/
│   └── ecosystem.config.js
├── docker/
│   └── Dockerfile
├── docs/
│   ├── architecture.md
│   ├── prerequisites.md
│   └── troubleshooting.md
├── labs/
├── logs/
│   └── .gitkeep
├── scripts/
│   ├── start.sh
│   ├── stop.sh
│   └── clean.sh
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Application Endpoints

| Endpoint      | Description                                             |
| ------------- | ------------------------------------------------------- |
| `GET /`       | Application information and process ID                  |
| `GET /health` | Application health check                                |
| `GET /crash`  | Simulates an application crash for PM2 recovery testing |

Example:

```bash
curl http://localhost:3000/crash
```

PM2 should automatically restart the crashed application.

## PM2 Commands

All commands run inside Docker.

| Operation       | Command                                            |
| --------------- | -------------------------------------------------- |
| List processes  | `docker compose exec pm2-app pm2 list`             |
| Process details | `docker compose exec pm2-app pm2 show pm2-demo`    |
| Start           | `docker compose exec pm2-app pm2 start pm2-demo`   |
| Stop            | `docker compose exec pm2-app pm2 stop pm2-demo`    |
| Restart         | `docker compose exec pm2-app pm2 restart pm2-demo` |
| Reload          | `docker compose exec pm2-app pm2 reload pm2-demo`  |
| Delete          | `docker compose exec pm2-app pm2 delete pm2-demo`  |
| Monitor         | `docker compose exec pm2-app pm2 monit`            |
| View logs       | `docker compose exec pm2-app pm2 logs pm2-demo`    |

## Hands-On Labs

| #   | Lab                     | Topics                                        |
| --- | ----------------------- | --------------------------------------------- |
| 01  | Process Lifecycle       | Start, stop, restart, reload, delete          |
| 02  | Automatic Restart       | Crash recovery, restart delay, restart limits |
| 03  | Process Monitoring      | CPU, memory, uptime, PM2 monit                |
| 04  | Memory Management       | Memory limits, automatic restart              |
| 05  | Cluster Mode            | Multiple instances, load balancing            |
| 06  | Graceful Reload         | Zero-downtime reload, graceful shutdown       |
| 07  | Logging                 | Application logs, error logs, log rotation    |
| 08  | Ecosystem Configuration | Environment variables, process configuration  |
| 09  | Production Operations   | Deployment, recovery, troubleshooting         |

## Docker Commands

```bash
# Start
docker compose up -d

# Rebuild
docker compose up -d --build

# Stop
docker compose stop

# Remove containers
docker compose down

# View logs
docker compose logs -f

# Container status
docker compose ps

# Open container shell
docker compose exec pm2-app sh
```

## PM2 Configuration

Configuration file: `config/ecosystem.config.js`

Key settings:

- `instances` – Number of application instances
- `exec_mode` – Fork or cluster mode
- `autorestart` – Automatic restart
- `max_memory_restart` – Memory-based restart threshold
- `restart_delay` – Restart delay
- `min_uptime` – Minimum stable uptime
- `max_restarts` – Unstable restart protection
- `out_file` / `error_file` – Log locations

## Learning Goals

By completing these labs, you will gain practical experience with:

- PM2 process lifecycle management
- Automatic crash recovery
- Process monitoring and memory management
- Cluster mode and load balancing
- Graceful shutdown and zero-downtime reloads
- Logging and troubleshooting
- Docker-based PM2 operations
- Production process management

## Author

**Narayan Shaw**

- GitHub: [@DevNarayan95](https://github.com/DevNarayan95)
- Repository: [pm2-hands-on-labs](https://github.com/DevNarayan95/pm2-hands-on-labs)

## License

MIT License

---

**Learn by doing. Experiment, break things, recover, and understand how PM2 works in real-world Node.js environments.**
