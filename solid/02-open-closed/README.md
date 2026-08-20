# O — Open/Closed Principle (Açık/Kapalı İlkesi)

## Amaç

Yazılım varlıkları (sınıf, fonksiyon, modül) **genişlemeye açık, değişime
kapalı** olmalıdır. Yeni bir davranış eklerken var olan, test edilmiş kodu
değiştirmek yerine, yeni kod eklemek hedeflenir.

## Örnekteki Senaryo

Ödeme yöntemine göre işlem ücreti hesaplayan bir yapı.

- `bad.ts`: `calculateProcessingFee()` fonksiyonu her yeni ödeme yönteminde
  (`if` dalı ekleyerek) değiştirilmek zorunda — regresyon riski büyür.
- `good.ts`: `PaymentMethod` arayüzü sabit kalır; yeni yöntem eklemek
  sadece yeni bir sınıf yazmak demektir (`CryptoPayment` örneği). Var olan
  hiçbir kod dokunulmaz.

## Nasıl Çalıştırılır

```bash
npm run ocp:bad
npm run ocp
```

## Ne Zaman Uygulanır

Bir `switch`/`if-else` zincirinin yeni bir "tip" eklendikçe büyüdüğünü
fark ettiğinizde, bunu bir arayüz + polimorfizm ile değiştirmeyi düşünün.
