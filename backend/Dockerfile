FROM node:20-alpine

WORKDIR /app

COPY package.json ./

RUN npm install --no-audit --no-fund
RUN npm install dotenv bcryptjs cors express jsonwebtoken morgan uuid --no-audit --no-fund

COPY . .

EXPOSE 3001

CMD ["node", "src/server.js"]