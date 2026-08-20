# Observer Pattern (Behavioral)

## Amaç

Bir nesnenin durumu değiştiğinde, buna bağımlı olan birden çok nesnenin
otomatik olarak haberdar edilmesini sağlamak — kaynağın, kimin dinlediğini
bilmesine gerek kalmadan.

## Örnekteki Senaryo

Bir hava durumu istasyonunda sıcaklık değiştiğinde birden çok ekranın
(telefon uygulaması, web sitesi, uyarı sistemi) güncellenmesi.

- `bad.ts`: `WeatherStation`, `updatePhoneDisplay` ve
  `updateWebsiteDisplay`'i doğrudan çağırıyor — yeni bir tepki eklemek
  için `WeatherStation`'ın kaynak koduna girmek gerekiyor (sıkı
  bağlılık).
- `good.ts`: `WeatherStation` bir `EventEmitter` ile "sıcaklık değişti"
  olayını yayınlıyor. Dinleyiciler (`updatePhoneDisplay`,
  `updateWebsiteDisplay`, `triggerFrostAlert`) kendilerini dışarıdan
  abone ediyor.

## Nasıl Çalıştırılır

```bash
npm run observer
```

## Ne Zaman Kullanılır

- UI olayları (buton tıklama, form değişikliği).
- Sensör/ölçüm sistemleri, bildirim / pub-sub sistemleri.
- Bir olaya tepki veren taraf sayısının zamanla değişmesi beklenen
  event-driven mimariler.

## Ne Zaman Kullanılmamalı

Yalnızca tek bir sabit dinleyici varsa ve bunun değişmesi beklenmiyorsa,
doğrudan fonksiyon çağrısı yeterlidir — event emitter eklemek gereksiz
dolaylılık (indirection) yaratır.
