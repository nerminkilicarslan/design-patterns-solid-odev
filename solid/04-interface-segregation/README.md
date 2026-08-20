# I — Interface Segregation Principle (Arayüz Ayrımı İlkesi)

## Amaç

Bir sınıf, **kullanmadığı** metotlara bağımlı bırakılmamalıdır. Büyük,
"her şeyi yapan" arayüzler yerine küçük, odaklı arayüzler tercih edilmeli.

## Örnekteki Senaryo

Ofis cihazlarını temsil eden `OfficeDevice` arayüzü ve onu implement eden
`AllInOnePrinter` / `BasicPrinter` sınıfları.

- `bad.ts`: Tek bir `OfficeDevice` arayüzü hem `print()` hem `scan()` hem
  `fax()` zorunlu kılıyor. `BasicPrinter` tarama/faks yapamadığı halde
  bu metotları implement etmek (ve içlerinde hata fırlatmak) zorunda
  kalıyor.
- `good.ts`: `Printable`, `Scannable`, `Faxable` olarak üçe bölündü.
  `BasicPrinter` sadece `Printable`'ı implement ediyor; ilgisiz
  davranışlara hiç bağımlı değil.

## Nasıl Çalıştırılır

```bash
npm run isp:bad
npm run isp
```

## Ne Zaman Uygulanır

Bir sınıfta, arayüzden gelen bir metodu boş bırakıyor veya
"desteklenmiyor" hatası fırlatıyorsanız, arayüz muhtemelen çok büyük —
onu daha küçük parçalara bölmeyi düşünün.
