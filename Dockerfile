FROM oven/bun:alpine

WORKDIR /app

# เปลี่ยนจาก bun.lockb เป็น bun.lock
COPY package.json bun.lock ./

RUN bun install --frozen-lockfile --production

COPY . .

CMD ["bun", "run", "index.js"]
