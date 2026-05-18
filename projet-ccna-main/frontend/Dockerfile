FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
# On lance le mode dev de Vite
CMD ["npm", "run", "dev", "--", "--host"]