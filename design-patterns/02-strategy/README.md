# Strategy Pattern (Behavioral)

## Amaç

Aynı problemin birden fazla algoritma/varyasyonunu ayrı sınıflara alıp,
bu algoritmaların **çalışma anında (runtime)** birbirinin yerine
kullanılabilmesini sağlamak.

## Örnekteki Senaryo

Bir e-ticaret sepetinde değişen indirim hesaplama kuralları.

- `bad.ts`: `if/else` yığını ile indirim türüne göre hesaplama
  yapılıyor; yeni bir indirim türü eklemek fonksiyonun içini
  büyütüyor (OCP ihlali).
- `good.ts`: Her indirim türünün mantığı ayrı bir `DiscountStrategy`
  implementasyonu. `ShoppingCart`, hangi stratejiyi kullandığını
  bilmeden çalışır; yeni indirim türü eklemek yalnızca yeni bir sınıf
  demektir.

## Nasıl Çalıştırılır

```bash
npm run strategy:bad
npm run strategy
```

## Ne Zaman Kullanılır

- Aynı işin plana, kampanyaya, kullanıcı tipine göre değişen birçok
  varyasyonu varsa (indirim kuralları, kargo ücreti, sıralama
  algoritmaları).
- Bu varyasyonlar çalışma anında değiştirilebilir olmalıysa.

## Ne Zaman Kullanılmamalı

Yalnızca bir veya iki sabit varyasyon varsa ve gelecekte artması
beklenmiyorsa, basit bir `if/else` yeterlidir — Strategy eklemek
gereksiz soyutlama olur.
