# D — Dependency Inversion Principle (Bağımlılığın Ters Çevrilmesi)

## Amaç

Üst seviye modüller, alt seviye (somut) modüllere değil; **soyutlamalara**
bağımlı olmalıdır. Somut sınıfı kim kullanacaksa (constructor, parametre)
dışarıdan enjekte edilmelidir — sınıf kendi bağımlılığını `new` ile
üretmemelidir.

## Örnekteki Senaryo

Ödeme alan bir `CheckoutService`.

- `bad.ts`: `CheckoutService`, `StripeGateway`'i kendi içinde `new` ile
  üretiyor. Ödeme sağlayıcısını değiştirmek veya test etmek için sınıfın
  kendisine dokunmak gerekiyor.
- `good.ts`: `CheckoutService`, `PaymentGateway` arayüzüne bağımlı.
  Üretimde `StripeGateway`, testte `FakePaymentGateway` — hiçbiri
  `CheckoutService`'i değiştirmeden takılabiliyor.

## Nasıl Çalıştırılır

```bash
npm run dip:bad
npm run dip
```

## İlişkili Kavram

Bu prensip, **Dependency Injection** deseniyle (bkz.
`design-patterns/05-dependency-injection`) el ele yürür: DIP "neye
bağımlı olunmalı" sorusuna (soyutlamaya), DI ise "bu bağımlılık nasıl
sağlanmalı" sorusuna (dışarıdan enjeksiyon ile) cevap verir.
