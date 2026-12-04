FROM node:22-alpine

WORKDIR /tarun

COPY package*.json ./

RUN npm install

RUN npm install -g nodemon

COPY . .

EXPOSE 3001

CMD ["node", "index.js"]