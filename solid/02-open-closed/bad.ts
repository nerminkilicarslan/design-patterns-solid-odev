// KÖTÜ ÖRNEK — Open/Closed Principle (OCP) ihlali
//
// Yeni bir ödeme yöntemi eklemek istediğimizde bu fonksiyonun İÇİNİ
// değiştirmek zorundayız. "Değişime kapalı" olması gereken kod,
// her yeni ödeme türünde tekrar açılıp düzenleniyor.

type PaymentData =
  | { type: "creditCard"; amount: number }
  | { type: "bankTransfer"; amount: number };
  // Yeni yöntem eklemek = bu union'a satır eklemek + fonksiyonu düzenlemek

function calculateProcessingFee(payment: PaymentData): number {
  if (payment.type === "creditCard") {
    return payment.amount * 0.029 + 0.3; // sabit + yüzdelik komisyon
  }
  if (payment.type === "bankTransfer") {
    return 5; // sabit havale ücreti
  }
  // Kripto ödeme eklemek istersek burada yeni bir if dalı açmak
  // zorundayız, ve bu fonksiyonu kullanan HER yerin yeniden test
  // edilmesi gerekir.
  throw new Error("Bilinmeyen ödeme yöntemi");
}

// Kullanım
console.log("Kredi kartı ücreti:", calculateProcessingFee({ type: "creditCard", amount: 100 }));
console.log("Havale ücreti:", calculateProcessingFee({ type: "bankTransfer", amount: 100 }));

// SORUN: calculateProcessingFee() fonksiyonu her yeni ödeme yönteminde
// büyür. Fonksiyon üzerinde çalışan geliştiriciler birbirinin
// değişikliklerini çakıştırma riskiyle karşılaşır.

export {};
