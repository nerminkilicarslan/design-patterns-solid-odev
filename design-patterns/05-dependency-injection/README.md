# Dependency Injection (DI)

## Amaç

Bir sınıfın ihtiyaç duyduğu bağımlılıkları kendi içinde `new` ile
üretmesi yerine, bu bağımlılıkları **dışarıdan** (constructor, metot
parametresi vb.) almasını sağlamak.

## Örnekteki Senaryo

Kullanıcı girişinde token üreten `AuthService`.

- `bad.ts`: `AuthService`, `JwtTokenGenerator`'ı kendi içinde üretiyor
  — test etmek istediğinizde gerçek imzalama altyapısına bağımlı
  kalırsınız.
- `good.ts`: `AuthService`, `TokenGenerator` arayüzüne bağımlı ve
  implementasyonu constructor'dan alıyor. Üretimde `JwtTokenGenerator`,
  testte `FakeTokenGenerator` kullanılabiliyor.

## Nasıl Çalıştırılır

```bash
npm run di:bad
npm run di
```

## Ne Zaman Kullanılır

Neredeyse her yerde — test edilebilirlik ve gevşek bağlılık (loose
coupling) isteyen her sınıfta temel bir araçtır.

## İlişkili Kavram

Bu desen, **Dependency Inversion Principle**'ın (bkz.
`solid/05-dependency-inversion`) pratikteki uygulama şeklidir: DIP
"soyutlamaya bağımlı ol" der, DI ise bu bağımlılığın nasıl
sağlanacağını (dışarıdan enjeksiyon) gösterir.
