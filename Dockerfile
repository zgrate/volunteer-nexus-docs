FROM node:22-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY . ./
# Publiczny adres strony: od niego zależą wątki komentarzy (commentsPageBase w docusaurus.config.js)
ARG DOCS_PUBLIC_URL
RUN DOCS_PUBLIC_URL=$DOCS_PUBLIC_URL npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/build /usr/share/nginx/html
