# Discord Voice Log Bot

บอท Discord สำหรับตรวจจับคนเข้า/ออกห้อง Voice Chat แล้วส่ง webhook แจ้งเตือน

## วิธีติดตั้ง

1. ติดตั้ง dependencies
```
npm install
```

2. สร้างไฟล์ `.env` แล้วใส่ bot token:
```
DISCORD_TOKEN=your_bot_token_here
WEBHOOK=your_webhook_url_here
```

3. รันบอท
```
npm start
```

## ความสามารถ
- ตรวจจับเข้าห้อง Voice
- ตรวจจับออกห้อง Voice
- ตรวจจับย้ายห้อง Voice
