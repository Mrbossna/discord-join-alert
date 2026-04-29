# ใช้ Node.js LTS บน Alpine (เล็กและเบา)
FROM node:20-alpine

# ติดตั้ง dependencies ที่จำเป็น
RUN apk add --no-cache tini

# กำหนด working directory
WORKDIR /app

# คัดลอก package files ก่อน (ใช้ประโยชน์จาก Docker layer cache)
COPY package*.json ./

# ติดตั้ง production dependencies เท่านั้น
RUN npm ci --omit=dev

# คัดลอก source code ทั้งหมด
COPY . .

# ใช้ tini เป็น init process (จัดการ signal ได้ถูกต้อง)
ENTRYPOINT ["/sbin/tini", "--"]

# รันบอท
CMD ["node", "index.js"]