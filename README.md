# Tasarım Desenleri & SOLID Prensipleri — Uygulamalı Örnekler

**DijitalAI Summer Tech Builder Program 2026 — Hafta 2 Ödevi**

Bu repo, sunumda ele alınan her bir **SOLID prensibi** ve **tasarım deseni**
için "kötü" ve "iyi" örnek kod içeren, çalıştırılabilir mini projelerden
oluşur. Her klasörde ilgili kavramı kısaca anlatan bir `README.md`, ihlalli
bir `bad.ts` ve düzeltilmiş bir `good.ts` bulunur. Dil: **TypeScript**.

## Klasör Yapısı

```
design-patterns-solid-odev/
├── solid/
│   ├── 01-single-responsibility/   (S — Tek Sorumluluk)
│   ├── 02-open-closed/             (O — Açık/Kapalı)
│   ├── 03-liskov-substitution/     (L — Yerine Geçme)
│   ├── 04-interface-segregation/   (I — Arayüz Ayrımı)
│   └── 05-dependency-inversion/    (D — Bağımlılığın Ters Çevrilmesi)
└── design-patterns/
    ├── 01-factory/                 (Creational)
    ├── 02-strategy/                (Behavioral)
    ├── 03-observer/                (Behavioral)
    ├── 04-repository/              (Structural)
    ├── 05-dependency-injection/    (Genel amaçlı desen)
    └── 06-singleton/               (Creational — dikkatli kullan)
```

Her klasörde:

- `README.md` — kavramın **amacı**, örnekteki senaryo, ne zaman
  kullanılıp kullanılmayacağı
- `bad.ts` — ilkeyi/deseni **ihlal eden** örnek
- `good.ts` — aynı problemi doğru şekilde çözen örnek

## Kurulum

```bash
npm install
```

## Çalıştırma

Her klasördeki `README.md` ilgili `npm run` komutunu içerir. Örneğin:

```bash
npm run srp:bad      # SRP ihlali örneği
npm run srp          # SRP'ye uygun örnek

npm run factory:bad  # Factory'siz örnek
npm run factory      # Factory pattern uygulanmış örnek
```

Tüm scriptlerin listesi için `package.json` içindeki `scripts` bölümüne
bakabilirsiniz.

Derleme/tip kontrolü için:

```bash
npm run build
```

## Git / GitHub Çalışma Prensibi

Bu repo, ödev gereksinimlerine uygun şekilde küçük ve anlamlı commit'ler
halinde geliştirilmiştir. Önerilen commit akışı:

```
chore: proje iskeletini oluştur (tsconfig, package.json)
feat(solid): SRP örnek projesini ekle
feat(solid): OCP örnek projesini ekle
feat(solid): LSP örnek projesini ekle
feat(solid): ISP örnek projesini ekle
feat(solid): DIP örnek projesini ekle
feat(patterns): Factory örnek projesini ekle
feat(patterns): Strategy örnek projesini ekle
feat(patterns): Observer örnek projesini ekle
feat(patterns): Repository örnek projesini ekle
feat(patterns): Dependency Injection örnek projesini ekle
feat(patterns): Singleton örnek projesini ekle
docs: ana README'yi tamamla
```

GitHub'a yüklemek için:

```bash
git init
git add .
git commit -m "chore: proje iskeletini oluştur"
git branch -M main
git remote add origin <REPO_URL>
git push -u origin main
```

> Not: Yukarıdaki geçmiş, konuları ayrı ayrı çalışıp her birini kendi
> commit'i ile eklemek isteyenler için bir şablondur — tek seferde de
> commit'leyip GitHub'a gönderebilirsiniz.

## Kavramlar Arası İlişkiler

- **Dependency Inversion (SOLID)** ↔ **Dependency Injection (Pattern)**:
  DIP "neye bağımlı olunmalı" (soyutlamaya), DI "bu nasıl sağlanır"
  (dışarıdan enjeksiyon) sorusuna cevap verir.
- **Open/Closed** ↔ **Strategy** / **Factory**: Her ikisi de yeni davranış
  eklerken var olan kodu değiştirmeden genişletmeyi hedefler.
- **Singleton**, dikkatli kullanılmalı; çoğu senaryoda **Dependency
  Injection** daha test edilebilir bir alternatiftir.

## Kaynaklar

- Clean Code — Robert C. Martin
- Refactoring — Martin Fowler
- Refactoring.Guru
- Head First Design Patterns
