// İYİ ÖRNEK — Dependency Inversion Principle (DIP)
//
// CheckoutService artık somut bir ödeme sağlayıcı sınıfına değil,
// bir PaymentGateway SOYUTLAMASINA bağımlı. Hangi implementasyonun
// kullanılacağı dışarıdan (constructor ile) veriliyor.

interface PaymentGateway {
  charge(amount: number): void;
}

class StripeGateway implements PaymentGateway {
  charge(amount: number): void {
    console.log(`[Stripe] ${amount} TL tahsil edildi`);
  }
}

// Testte kullanılacak sahte implementasyon — gerçek sağlayıcıya gerek yok
class FakePaymentGateway implements PaymentGateway {
  public charges: number[] = [];
  charge(amount: number): void {
    this.charges.push(amount);
    console.log(`[Fake] ${amount} TL tahsil edildi (test)`);
  }
}

class CheckoutService {
  // Soyutlamaya bağımlı; somut sınıfı dışarıdan alıyor (bkz. 05-dependency-injection)
  constructor(private gateway: PaymentGateway) {}

  completeCheckout(amount: number): void {
    this.gateway.charge(amount);
  }
}

// Kullanım — üretim
const prodCheckout = new CheckoutService(new StripeGateway());
prodCheckout.completeCheckout(349.9);

// Kullanım — test / geliştirme (gerçek ödeme sağlayıcısına gerek yok)
const fakeGateway = new FakePaymentGateway();
const testCheckout = new CheckoutService(fakeGateway);
testCheckout.completeCheckout(89.5);
console.log("Test sırasında tahsil edilenler:", fakeGateway.charges);

// KAZANÇ: CheckoutService, Stripe'ı mı Iyzico'yu mu yoksa test için
// sahte bir sağlayıcıyı mı kullandığını bilmiyor. Ödeme sağlayıcısını
// değiştirmek artık CheckoutService'e hiç dokunmayı gerektirmiyor.

export {};
