// KÖTÜ ÖRNEK — Dependency Inversion Principle (DIP) ihlali
//
// CheckoutService, somut bir sınıfı (StripeGateway) kendi içinde
// "new" ile üretiyor. Bu sıkı bağımlılık yüzünden:
//  - Ödeme sağlayıcısını değiştirmek CheckoutService'i değiştirmeyi
//    gerektirir
//  - Test yazarken gerçek bir ödeme sağlayıcısına bağlanmadan test
//    edilemez

class StripeGateway {
  charge(amount: number): void {
    console.log(`[Stripe] ${amount} TL tahsil edildi`);
  }
}

class CheckoutService {
  // Somut sınıfa sıkı bağımlılık — testte değiştirilemez
  private gateway = new StripeGateway();

  completeCheckout(amount: number): void {
    this.gateway.charge(amount);
  }
}

// Kullanım
const checkout = new CheckoutService();
checkout.completeCheckout(349.9);

// SORUN: CheckoutService'i test etmek istediğimizde gerçek bir Stripe
// bağlantısına ihtiyaç duyarız. Ödeme sağlayıcısını (örn. Iyzico'ya)
// taşımak istersek CheckoutService'in içine girip değiştirmemiz gerekir.

export {};
