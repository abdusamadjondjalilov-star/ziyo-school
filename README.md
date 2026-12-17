# Ziyo School — React + Vite

Ziyo School — 6 xil rol uchun namuna maktab boshqaruv interfeysi.

## Ishga tushirish

1. Node.js 18 yoki undan yangi versiyasini o‘rnating.
2. Terminalda loyiha papkasiga kiring.
3. `npm install` buyrug‘ini bajaring.
4. `npm run dev` buyrug‘ini bajaring.
5. Terminal ko‘rsatgan localhost manzilini brauzerda oching.

## Demo akkauntlar

Barcha demo akkauntlar uchun parol: `123456`.

| Rol | Email |
|---|---|
| Direktor | direktor@maktab.uz |
| Menejer | menejer@maktab.uz |
| Administrator | admin@maktab.uz |
| O‘qituvchi | oqituvchi@maktab.uz |
| O‘quvchi | oquvchi@maktab.uz |
| Ota-ona | otaona@maktab.uz |

## Saqlash va tekshiruv holati

- O‘quvchilar, sinflar, jadval, to‘lovlar, xarajatlar, maoshlar, arizalar, e’lonlar, baholar, uy vazifalari, topshiriqlar, xabarlar, davomat, audit yozuvlari va interfeys sozlamalari brauzerning `localStorage` xotirasiga saqlanadi.
- O‘quvchi kabinetida baholar va uy vazifalari alohida menyu bandlari sifatida mavjud.
- Ota-ona kabinetida farzandni tanlab, uning baholari, to‘lovlari va kelolmaslik arizalarini alohida sahifalarda ko‘rish hamda ariza yuborish mumkin. Ota-ona xabarlari ham tanlangan farzandga bog‘lanadi.
- JSX/JavaScript sintaksisi TypeScript transpiler orqali tekshirildi (0 ta diagnostika); CSS PostCSS parser orqali tekshirildi. Ota-ona sahifalarining marshrutlari va localStorage o‘qish/yozish nuqtalari statik tekshiruvdan o‘tdi.
- To‘liq Vite production build ushbu muhitda bajarilmadi: npm registry DNS ulanishi (`EAI_AGAIN`) ishlamadi, shuning uchun paketlarni o‘rnatib bo‘lmadi.

## Muhim eslatma

Bu demo front-end loyiha. `localStorage` ma’lumotlari faqat shu brauzer va qurilmada saqlanadi; boshqa qurilmalar bilan sinxronlashmaydi. Bu haqiqiy server bazasi emas va demo akkauntlar xavfsiz autentifikatsiya o‘rnini bosa olmaydi. Haqiqiy maktabda ishlatish uchun backend, ma’lumotlar bazasi va server tomonidagi autentifikatsiya kerak.
