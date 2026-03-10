# Imagem base leve do Node 20 (LTS)
FROM node:20-alpine

WORKDIR /app

# Copia os manifestos antes do código-fonte para aproveitar cache de camadas:
# enquanto package.json não mudar, o "npm install" não roda de novo no rebuild.
COPY package*.json ./
RUN npm install --omit=dev

COPY . .

EXPOSE 3000

CMD ["node", "src/server.js"]
