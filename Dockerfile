# ใช้ Bun official image
FROM oven/bun:alpine

# กำหนด working directory
WORKDIR /app

# คัดลอก package files ก่อน (ใช้ประโยชน์จาก Docker layer cache)
COPY package.json bun.lockb ./

# ติดตั้ง production dependencies เท่านั้น
RUN bun install --frozen-lockfile --production

# คัดลอก source code ทั้งหมด
COPY . .

# รันบอท
CMD ["bun", "run", "index.js"]