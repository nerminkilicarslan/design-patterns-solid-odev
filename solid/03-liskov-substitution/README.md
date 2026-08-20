# L — Liskov Substitution Principle (Yerine Geçme İlkesi)

## Amaç

Bir alt tür (subtype), üst türünün (supertype) yerine **sürprizsiz**
geçebilmelidir. Alt tür, üst türün verdiği sözü (davranış sözleşmesini)
bozmamalıdır.

## Örnekteki Senaryo

Bir insan kaynakları sisteminde çalışan hiyerarşisi ve "prim alma"
davranışı.

- `bad.ts`: `Intern`, `Employee`'yi extend ediyor ama `calculateBonus()`
  çağrıldığında hata fırlatıyor. `Employee` bekleyen kod, `Intern` gelince
  çöküyor.
- `good.ts`: `calculateBonus()` davranışı ayrı bir `BonusEligible`
  arayüzüne taşındı. `Intern` sadece gerçekten sahip olduğu şeyleri
  (`monthlyReport`) vaat ediyor — derleme zamanında
  `printYearEndBonus(intern)` çağrısı engelleniyor.

## Nasıl Çalıştırılır

```bash
npm run lsp:bad
npm run lsp
```

## Ne Zaman Uygulanır

Bir alt sınıfta miras aldığı bir metodu "desteklemiyorum" diye boş
bırakıyor ya da hata fırlatıyorsanız, bu genelde hiyerarşinin yanlış
kurulduğunun işaretidir — davranışı ayrı bir arayüze bölün.
