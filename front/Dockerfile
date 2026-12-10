# Dev server: the production build currently fails on pre-existing front issues.
FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV BACKEND_URL=http://back:4000
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "-H", "0.0.0.0"]
