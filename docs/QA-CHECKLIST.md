# BEKIUZ Usta — QA tekshiruv ro‘yxati

Ushbu ro‘yxat joriy `index.html` dagi hisoblash va brauzer funksiyalarini qo‘lda tekshirish uchun.

## Uy hisoblagichi

- [ ] Standart qiymatlar bilan hisoblash: 10 × 8 m, 1 qavat, 3 m balandlik.
- [ ] Maydon natijasi: 80 m².
- [ ] Perimetr natijasi: 36 m.
- [ ] Devorning yalpi yuzasi: 108 m² (eshik-deraza 0 bo‘lsa).
- [ ] Eshik-deraza maydonini kiritganda devor yuzasi mos ravishda kamayadi.
- [ ] Eshik-deraza maydoni yalpi devor yuzasiga teng yoki undan katta bo‘lsa, hisob rad etiladi.
- [ ] Nol/manfiy uzunlik, eni yoki balandlik kiritilsa, xabar ko‘rsatiladi.
- [ ] Narx 0 bo‘lsa, budjet 0 sifatida hisoblanadi.

## Materiallar

- [ ] G‘isht soni zaxira koeffitsiyenti bilan yuqoriga yaxlitlanadi.
- [ ] Narx va miqdor manfiy qiymatlarni qabul qilmaydi.
- [ ] 10%, 5% va zaxirasiz variantlar tekshiriladi.

## Saqlash va qayta ochish

- [ ] Hisob saqlangach, sahifa yangilanganda tarix qoladi.
- [ ] Saqlangan hisob qayta ochilganda kiritilgan parametrlar tiklanadi.
- [ ] Hisobni o‘chirish faqat tanlangan yozuvga ta’sir qiladi.
- [ ] Brauzer localStorage o‘chirilsa, lokal tarix ham yo‘qolishi foydalanuvchiga tushunarli.

## Mobil va foydalanish qulayligi

- [ ] 320 px kenglikdagi ekranda gorizontal scroll paydo bo‘lmaydi.
- [ ] Formadagi label har bir input bilan bog‘langan.
- [ ] Tab tugmalari klaviatura bilan ishlaydi.
- [ ] Nusxalash HTTPS yoki localhost muhitida tekshiriladi.
- [ ] WhatsApp ulashish oynasi foydalanuvchi bosganidan keyin ochiladi.

## Muhim mahsulot cheklovlari

Natijalar dastlabki taxmin hisoblanadi. Bu tekshiruv muhandislik yoki professional smeta tasdig‘i emas. Haqiqiy qurilishdan oldin o‘lchamlar, konstruksiya va mahalliy narxlar mutaxassis tomonidan tekshirilishi kerak.

## Keyingi avtomatlashtirish

Hisoblash formulalarini UI kodidan ajratib, Node.js yoki brauzer testida ishlaydigan birlik testlariga ko‘chirish; keyin Playwright bilan mobil va desktop oqimlarini tekshirish.
