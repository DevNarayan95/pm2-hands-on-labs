FROM node:22-alpine

WORKDIR /app

# Install PM2 inside Docker
RUN npm install -g pm2

# Copy application files
COPY app/package.json ./package.json
COPY app/src ./src

# Create log directory
RUN mkdir -p logs

# Application port
EXPOSE 3000

# Run application through PM2
CMD ["pm2-runtime", "start", "ecosystem.config.js"]