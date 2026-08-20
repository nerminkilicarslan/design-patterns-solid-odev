// İYİ ÖRNEK — Open/Closed Principle (OCP)
//
// PaymentMethod arayüzü SABİT (kapalı); yeni bir ödeme yöntemi eklemek
// için var olan kodu değiştirmiyoruz, sadece yeni bir sınıf ekliyoruz
// (açık).

interface PaymentMethod {
  processingFee(amount: number): number;
}

class CreditCardPayment implements PaymentMethod {
  processingFee(amount: number): number {
    return amount * 0.029 + 0.3;
  }
}

class BankTransferPayment implements PaymentMethod {
  processingFee(_amount: number): number {
    return 5;
  }
}

// Yeni yöntem = yeni sınıf. Mevcut kod HİÇ değişmedi.
class CryptoPayment implements PaymentMethod {
  processingFee(amount: number): number {
    return amount * 0.01;
  }
}

function totalWithFee(amount: number, method: PaymentMethod): number {
  return amount + method.processingFee(amount);
}

// Kullanım
const methods: { name: string; method: PaymentMethod }[] = [
  { name: "Kredi Kartı", method: new CreditCardPayment() },
  { name: "Havale", method: new BankTransferPayment() },
  { name: "Kripto", method: new CryptoPayment() },
];

for (const { name, method } of methods) {
  console.log(`${name} -> toplam: ${totalWithFee(100, method).toFixed(2)}`);
}

// KAZANÇ: totalWithFee() ve mevcut PaymentMethod implementasyonları
// hiç değişmeden yeni ödeme yöntemleri eklenebilir. Regresyon riski,
// sadece yeni eklenen sınıfla sınırlı kalır.

export {};
