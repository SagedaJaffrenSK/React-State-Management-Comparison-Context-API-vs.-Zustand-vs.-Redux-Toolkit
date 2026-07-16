# Multi-stage build: build the Redux Toolkit version, then serve the static
# assets with a lightweight Nginx image.

# ---- Stage 1: build ----
FROM node:20-alpine AS build
WORKDIR /app
COPY redux-version/package*.json ./
RUN npm install
COPY redux-version/ ./
RUN npm run build

# ---- Stage 2: serve ----
FROM nginx:1.27-alpine AS serve
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=5 \
  CMD wget -qO- http://localhost:80/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
