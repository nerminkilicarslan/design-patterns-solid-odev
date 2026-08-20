# Singleton Pattern (Creational — dikkatli kullan)

## Amaç

Bir sınıftan uygulama boyunca **yalnızca tek bir örneğin** var
olmasını garanti etmek ve buna global bir erişim noktası sağlamak.

## Örnekteki Senaryo

Uygulama genelinde olay sayan `AnalyticsTracker`.

- `bad.ts`: Farklı modüller kendi `new AnalyticsTracker()` örneklerini
  üretiyor — sonuçta birbirinden habersiz, tutarsız olay sayıları
  ortaya çıkıyor (Modül B'nin toplamı yanlış görünüyor).
- `good.ts`: Constructor `private`; tek erişim noktası
  `AnalyticsTracker.get()`. Uygulamanın her yerinde aynı örnek dönüyor
  ve toplam sayı doğru hesaplanıyor.

## Nasıl Çalıştırılır

```bash
npm run singleton:bad
npm run singleton
```

## Ne Zaman Kullanılır

Gerçekten tek olması gereken, paylaşılan durum söz konusu olduğunda
(uygulama yapılandırması, olay sayaçları, bağlantı havuzu gibi) — ve
bunun **DI ile sağlanamayacağı** nadir durumlarda.

## ⚠️ Dikkat — Ne Zaman KULLANMAMALI

Sunumda da vurgulandığı gibi Singleton **gizli bir global durum**
yaratır ve testi zorlaştırır: testler aynı paylaşılan örneği kullanmak
zorunda kalır, izole edilemez. Çoğu durumda tercih edilmesi gereken
yöntem, bağımlılığı bir kez oluşturup **Dependency Injection** ile
(bkz. `design-patterns/05-dependency-injection`) dağıtmaktır — bu hem
tekilliği korur hem de testte kolayca değiştirilebilir kılar.
