FROM node:18-alpine

# Backend
WORKDIR /app/server
COPY server/package*.json ./
RUN npm install
COPY server/ .

# Frontend
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ .
RUN npm run build

# Start backend
WORKDIR /app/server
EXPOSE 5000
CMD ["npm", "start"]
