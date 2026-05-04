# 🌟 NatPortfolio - Premium Portfolio System

ยินดีต้อนรับสู่โปรเจค **NatPortfolio**! โปรเจคพอร์ตโฟลิโอแบบ Full-stack ขั้นสูงที่มาพร้อมกับระบบหลังบ้าน (Admin CMS) ให้คุณสามารถจัดการข้อมูล โปรเจค และทักษะของคุณได้โดยไม่ต้องคอยแก้โค้ด

## ✨ ฟีเจอร์เด่น (Features)
- 🎨 **Dynamic UI:** ดีไซน์เรียบหรูพร้อม Animation ลื่นไหล (Vue.js + GSAP + Lottie)
- 💻 **Admin Dashboard:** ระบบจัดการหลังบ้าน ปรับแต่ง Profile, Skills, และเพิ่ม Projects ได้เอง
- 🧩 **Block-based Project Builder:** สร้างหน้าแสดงผลงานด้วยบล็อก Text, Image, Video ได้อย่างอิสระ
- 📸 **Media Management:** อัปโหลดและจัดการรูปภาพและวิดีโอจากเครื่องของคุณ (Local Device) ได้โดยตรง
- 🔒 **Secret Admin URL:** ซ่อนหน้าล็อกอินแอดมินเพื่อความปลอดภัย (ค่าเริ่มต้นที่ซ่อนไว้คือ: `/nat-studio/login`)
- 🌗 **Light/Dark Mode:** ปรับเปลี่ยนธีมอัตโนมัติตามระบบ

## 🛠️ Tech Stack
- **Frontend:** Vue 3, Vite, GSAP, Lottie-web (รันบน Port 3000)
- **Backend:** Node.js, Express, Sequelize (รันบน Port 4000)
- **Database:** PostgreSQL
- **DevOps:** Docker & Docker Compose

---

## 🚀 คู่มือการติดตั้งและโคลนโปรเจคลงเครื่องแบบละเอียด

### 1. สิ่งที่ต้องมีในเครื่อง (Prerequisites)
ก่อนเริ่มใช้งาน คุณจำเป็นต้องดาวน์โหลดและติดตั้งโปรแกรมเหล่านี้:
1. **[Git](https://git-scm.com/downloads)** - สำหรับดาวน์โหลดและจัดการโค้ด
2. **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** - สำหรับจำลองเซิร์ฟเวอร์ให้ทำงานจบในคลิกเดียว
3. *(ทางเลือก)* **[Node.js](https://nodejs.org/)** - หากต้องการรันระบบแบบแมนนวล (Manual)

### 2. วิธีการโคลนโปรเจค (Clone the Project)
เปิด Terminal (Mac/Linux) หรือ Command Prompt/PowerShell (Windows) แล้วรันคำสั่งทีละบรรทัด:

```bash
# 1. ดาวน์โหลดโค้ดลงเครื่อง
git clone https://github.com/Nattiesz/NatPortfolio.git

# 2. เข้าไปในโฟลเดอร์โปรเจค
cd NatPortfolio
```

### 3. การตั้งค่า Environment Variables
ระบบต้องการไฟล์ค่าติดตั้ง (`.env`) เพื่อใช้รหัสผ่านเชื่อมต่อฐานข้อมูล:
```bash
# บน Mac/Linux:
cp .env.example .env

# บน Windows (Command Prompt):
copy .env.example .env
```
*(ค่าพื้นฐานในไฟล์ถูกตั้งค่าไว้ให้พร้อมรันผ่าน Docker แล้ว คุณไม่จำเป็นต้องแก้ไขอะไรเพิ่มเติมในขั้นตอนนี้)*

### 4. รันโปรเจคด้วย Docker (วิธีที่ง่ายและแนะนำที่สุด 🌟)
เพียงคำสั่งเดียว Docker จะทำการสร้างฐานข้อมูล, ระบบ Backend และ Frontend ให้คุณอัตโนมัติ:
```bash
docker-compose up -d --build
```
*(ครั้งแรกอาจใช้เวลา 2-5 นาทีในการโหลดเครื่องมือที่จำเป็นทั้งหมด กรุณารอสักครู่)*

---

## 🌐 การเข้าใช้งาน (Access URLs)
เมื่อคำสั่งด้านบนรันสำเร็จ คุณสามารถเข้าเว็บผ่านเบราว์เซอร์ได้ตามลิงก์นี้:

- 🏠 **หน้าเว็บพอร์ตโฟลิโอหลัก (Frontend):** [http://localhost:3000](http://localhost:3000)
- ⚙️ **ระบบจัดการหลังบ้าน (Admin):** [http://localhost:3000/nat-studio/login](http://localhost:3000/nat-studio/login)
- 🔌 **API (Backend):** [http://localhost:4000](http://localhost:4000)

**🔑 บัญชีผู้ดูแลระบบ (Admin Login เริ่มต้น):**
- **Email:** `admin@yourportfolio.com`
- **Password:** `admin1234`
*(คุณสามารถแก้ไขอีเมลและรหัสผ่านเริ่มต้นได้ในไฟล์ `.env`)*

---

## 💻 วิธีการรันโปรเจคแบบแมนนวล (ไม่ใช้ Docker)
ถ้าคุณมีความคุ้นเคยกับ Node.js อยู่แล้ว คุณสามารถรันเองได้ (แต่คุณต้องมี PostgreSQL รันอยู่บนเครื่องก่อน):

1. **เปิดรัน Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
2. **เปิดรัน Frontend:**
   เปิด Terminal อีกหน้าต่าง (แท็บใหม่)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 📦 การจัดการโปรเจคเบื้องต้น (Cheat Sheet)

**การปิดระบบเมื่อไม่ใช้งาน:**
```bash
docker-compose down
```

**การล้างฐานข้อมูล (Reset Database):**
หากคุณเพิ่มข้อมูลพลาด และต้องการรีเซ็ตฐานข้อมูลใหม่หมด ให้ใช้คำสั่ง:
```bash
docker-compose down -v
```
จากนั้นค่อยสั่ง `docker-compose up -d` เพื่อเริ่มต้นใหม่

---

## 🤝 การบันทึกและการอัปเดตโค้ดขึ้น Git
เมื่อคุณทำการปรับแต่งโค้ดเสร็จเรียบร้อยและต้องการเซฟงาน ให้รันคำสั่งเหล่านี้:
```bash
# 1. ตรวจสอบไฟล์ที่มีการแก้ไข
git status

# 2. เตรียมไฟล์ทั้งหมดเพื่อบันทึก
git add .

# 3. ใส่ข้อความอธิบายการเปลี่ยนแปลง
git commit -m "อัปเดตฟีเจอร์พอร์ตโฟลิโอและระบบจัดการหลังบ้าน"

# 4. อัปโหลดขึ้น GitHub ของคุณ
git push origin main
```

---
*Crafted with ♥ by Nattiesz*
