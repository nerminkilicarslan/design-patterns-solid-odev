# S — Single Responsibility Principle (Tek Sorumluluk İlkesi)

## Amaç

Bir sınıfın **değişmek için yalnızca tek bir sebebi** olmalıdır. Birden fazla
sorumluluğu tek bir sınıfa yüklemek, o sınıfı kırılgan hale getirir: bir
sorumluluk için yapılan değişiklik, diğerlerini de riske atar.

## Örnekteki Senaryo

Bir kütüphane otomasyonunda `LibraryLoan` sınıfı; makbuz **oluşturma**,
makbuzu **yazdırma** ve son teslim tarihi için **SMS hatırlatma** işlerini
tek başına yapıyor.

- `bad.ts`: Üç sorumluluk tek sınıfta → makbuz formatı değişikliği,
  yazdırma ya da SMS mantığını bozma riski taşır; sınıfı test etmek için
  yazıcı ve SMS altyapısını simüle etmek gerekir.
- `good.ts`: Sorumluluklar üç ayrı sınıfa bölündü (`LoanReceipt`,
  `ReceiptPrinter`, `DueDateReminderSender`). Her biri bağımsız değişebilir
  ve bağımsız test edilebilir.

## Nasıl Çalıştırılır

Kök dizinde bağımlılıkları kurduktan sonra (bkz. ana `README.md`):

```bash
npm run srp:bad   # ihlalli örnek
npm run srp       # düzeltilmiş örnek
```

## Ne Zaman Uygulanır

Bir sınıfı tarif ederken cümlede "ve" kullanmak zorunda kalıyorsanız
("...makbuzu oluşturur **ve** yazdırır **ve** SMS gönderir"), sınıf
muhtemelen birden fazla sorumluluk taşıyor demektir.
