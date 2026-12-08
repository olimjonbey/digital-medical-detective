# DIGITAL MEDICAL DETECTIVE

## Muhim
Bu loyiha Netlify Functions + Firebase Realtime Database bilan ishlash uchun boshlang‘ich deploy paketi. Firebase va Netlify hisoblaridagi sozlashlar bajarilmaguncha sayt internetda to‘liq ishlamaydi. Kod ishlab chiqish muhiti va real deployda alohida sinovdan o‘tkazilishi kerak.

## 1. Firebase sozlash
1. Firebase Console’da loyiha yarating.
2. Authentication → Sign-in method: Anonymous va Email/Password usullarini yoqing.
3. Realtime Database yarating.
4. `firebase-config.example.json` faylidan nusxa olib `firebase-config.json` deb nomlang va Firebase Web App konfiguratsiyasini kiriting.
5. `database.rules.json` qoidalarini Realtime Database → Rules bo‘limiga joylashtiring.
6. Authentication → Users orqali admin uchun Email/Password hisob yarating. Uning UID qiymatini saqlab oling.

## 2. Netlify sozlash
Netlify’da yangi site yarating va ushbu papkani deploy qiling. Site settings → Environment variables bo‘limiga:
- `FIREBASE_SERVICE_ACCOUNT_JSON`: Firebase Console → Project settings → Service accounts → Generate new private key orqali olingan JSON faylning to‘liq mazmuni.
- `FIREBASE_DATABASE_URL`: Realtime Database URL.
- `ADMIN_UID`: Firebase’da yaratilgan admin foydalanuvchisining UID qiymati.

Service account JSON hech qachon frontendga yoki GitHub’ga joylanmasin. Firebase Admin SDK service account kaliti maxfiy saqlanishi shart.

## 3. Deploy
1. `firebase-config.json` faylini to‘ldiring.
2. Netlify’ga papkani yuklang yoki GitHub repository ulang.
3. Environment variables kiriting.
4. Deploy qiling.
5. Sayt URL manzilida admin login qiling va xona yarating.

## 4. Hozirgi funksional holat va cheklovlar
- 25 ta savol PDF matniga asoslangan; to‘g‘ri javob kaliti serverdagi `question-bank.js` faylida.
- Ishtirokchi qo‘shish, xona yaratish, savolni olish va javobni serverda tekshirish funksiyalari yozilgan.
- Firebase/Netlify hisoblari va maxfiy kalitlar foydalanuvchi tomonidan kiritilishi kerak.
- Ushbu versiyada admin uchun bosqichni ochish/pauza/davom ettirish/yakunlash server endpointlari mavjud; admin panel UI’da hozircha xona yaratish va o‘yinni boshlash tugmalari chiqarilgan.
- Savol taymeri client tomonida ko‘rsatiladi; server-side vaqt muddati va javobni kechikish bo‘yicha rad etish keyingi mustahkamlash bosqichida qo‘shilishi kerak. Sahifani yangilashda qayta javob yuborish serverdagi javob lock’i bilan to‘siladi.
- Bosqichlar o‘rtasidagi avtomatik yakuniy tekshiruv va sertifikatdagi o‘rin/raqam hozircha to‘liq ulanmagan.
- 25 savolning ballari 10/15/20/10/15 maksimal bosqich ballariga mos taqsimlangan.
- PDF matnida birlamchi yordam modelini butun mamlakatga 2027-yildan bosqichma-bosqich joriy etish rejalashtirilgani yozilgan. Shu sababli master promptdagi 2026-yil haqidagi farqli ifoda savolga ko‘chirilmagan.

## 5. Mahalliy ishga tushirish
Node.js 20+ o‘rnating, so‘ng terminalda:
```bash
npm install
npx netlify dev
```
Netlify Functions muhit o‘zgaruvchilari lokal `.env` faylida berilishi mumkin. `.env` faylini ommaga yuklamang.

## 6. Keyingi majburiy sinovlar
Deploydan keyin 10–15 ta alohida telefon/brauzer bilan parallel qo‘shilish, javob lock’i, timeout, leaderboard real-time yangilanishi, admin vakolatlari va sertifikatni alohida tekshiring. Bu sinovlar bajarilmaguncha loyiha production-ready deb hisoblanmaydi.
