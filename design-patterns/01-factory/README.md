# Factory Pattern (Creational)

## Amaç

Nesne oluşturma mantığını çağıran koddan ayırıp tek bir yere (fabrika)
toplamak. Böylece çağıran kod, hangi somut sınıfın örnekleneceğini
bilmek zorunda kalmaz.

## Örnekteki Senaryo

Belgeleri PDF veya Excel formatında dışa aktaran bir sistem.

- `bad.ts`: `if/else` ile hangi sınıfın oluşturulacağı mantığı her
  kullanım noktasında (`exportInvoice`, `exportPayrollReport`)
  tekrarlanıyor.
- `good.ts`: `DocumentExporterFactory.create(format)` üretim mantığını
  tek bir yere topluyor; çağıran kod sadece formatı belirtiyor.

## Nasıl Çalıştırılır

```bash
npm run factory:bad
npm run factory
```

## Ne Zaman Kullanılır

- Oluşturulacak nesnenin tipi bir koşula (config, kullanıcı girdisi vb.)
  göre değişiyorsa.
- Nesne oluşturma adımları karmaşıksa (birden fazla parametre hazırlama,
  doğrulama vb.) ve bu karmaşıklığın tekrarlanmasını istemiyorsanız.

## Ne Zaman Kullanılmamalı

Tek bir somut sınıf varsa ve gelecekte başka bir tür eklenmesi
beklenmiyorsa, doğrudan `new` kullanmak yeterlidir — fabrika eklemek
gereksiz bir soyutlama katmanı olur (YAGNI).
