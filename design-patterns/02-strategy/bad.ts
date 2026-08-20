// KÖTÜ ÖRNEK — Strategy deseni olmadan
//
// Aynı işin (sepet indirimi hesaplama) birçok varyasyonu tek bir
// fonksiyonda if/else yığınıyla seçiliyor. Yeni bir indirim türü
// eklemek bu fonksiyonu büyütmeye devam edecek.

type DiscountType = "none" | "percentage" | "fixedAmount";

function calculateFinalPrice(
  price: number,
  discountType: DiscountType,
  discountValue: number
): number {
  let discount: number;
  if (discountType === "none") {
    discount = 0;
  } else if (discountType === "percentage") {
    discount = price * (discountValue / 100);
  } else if (discountType === "fixedAmount") {
    discount = discountValue;
  } else {
    throw new Error("Bilinmeyen indirim türü");
  }
  return Math.max(price - discount, 0);
}

// Kullanım
console.log("İndirimsiz:", calculateFinalPrice(500, "none", 0));
console.log("%20 indirim:", calculateFinalPrice(500, "percentage", 20));
console.log("100 TL indirim:", calculateFinalPrice(500, "fixedAmount", 100));

// SORUN: Yeni bir indirim türü eklendiğinde (örn. "3 al 2 öde") bu
// fonksiyonun içine tekrar girip yeni bir if dalı eklemek gerekiyor
// — OCP ihlali. Ayrıca fonksiyonu test etmek için tüm indirim
// dallarını tek seferde test etmek gerekiyor.

export {};
