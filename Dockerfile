# Tahap 1: build situs statis dengan Node.
# Image alpine dipakai supaya kecil; versi 22 sesuai syarat Astro 7.
FROM node:22-alpine AS build
WORKDIR /app

# Salin file dependency dulu, supaya layer `npm ci` di-cache
# dan tidak diulang selama package*.json tidak berubah.
COPY package.json package-lock.json ./
RUN npm ci

# Baru salin sisa kode, lalu build ke dist/.
COPY . .
RUN npm run build

# Tahap 2: sajikan hasil build dengan Nginx.
# Node tidak ikut ke image akhir, jadi image jauh lebih kecil.
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
