FROM node:18-alpine

# On se place dans le dossier de travail du conteneur
WORKDIR /app

# On copie d'abord les fichiers de dépendances
# Docker va chercher ces fichiers dans le dossier où se trouve le Dockerfile
COPY package*.json ./

# Installation des dépendances (bcryptjs est top car il ne nécessite pas de compilation)
RUN npm install

# On copie tout le reste du code du dossier backend
COPY . .

EXPOSE 5000

# On lance le serveur
CMD ["node", "server.js"]