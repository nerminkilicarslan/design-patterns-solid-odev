# Repository Pattern (Structural)

## Amaç

Veri erişim kodunu (SQL, ORM, REST API çağrıları) iş mantığından
soyutlamak. İş mantığı, verinin nereden/nasıl geldiğini bilmeden bir
arayüz (repository) üzerinden çalışır.

## Örnekteki Senaryo

Bir ürünün stoğunu azaltan `ProductService`.

- `bad.ts`: Veri erişim kodu (sözde-SQL sorguları) doğrudan
  `ProductService`'in içine karışmış — test etmek için gerçek veri
  kaynağına ihtiyaç var.
- `good.ts`: `ProductRepository` arayüzü veri erişimini gizliyor.
  `ProductService`, `InMemoryProductRepository` (test) ile de gerçek
  bir SQL implementasyonuyla da (üretim) çalışabilir.

## Nasıl Çalıştırılır

```bash
npm run repository:bad
npm run repository
```

## Ne Zaman Kullanılır

- İş mantığını veri kaynağından bağımsız test etmek istediğinizde.
- Veri kaynağını değiştirme ihtimali olduğunda (SQL → NoSQL, REST API,
  vb.).

## Ne Zaman Kullanılmamalı

Çok küçük, tek seferlik bir script'te tek bir sabit veri kaynağı
kullanılıyorsa ve bunun değişmesi ya da ayrı test edilmesi
beklenmiyorsa, doğrudan veri erişim kodu yeterlidir.
