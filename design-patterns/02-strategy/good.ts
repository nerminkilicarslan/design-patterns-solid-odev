// İYİ ÖRNEK — Strategy Pattern (Behavioral)
//
// Her indirim hesaplama algoritmasını ayrı bir sınıfa alıyoruz.
// ShoppingCart, hangi stratejiyi kullandığını bilmeden çalışma
// anında (runtime) verilen stratejiyi uyguluyor.

interface DiscountStrategy {
  apply(price: number): number;
}

class NoDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price;
  }
}

class PercentageDiscount implements DiscountStrategy {
  constructor(private percent: number) {}
  apply(price: number): number {
    return price - price * (this.percent / 100);
  }
}

class FixedAmountDiscount implements DiscountStrategy {
  constructor(private amount: number) {}
  apply(price: number): number {
    return Math.max(price - this.amount, 0);
  }
}

class ShoppingCart {
  constructor(private discountStrategy: DiscountStrategy) {}

  finalPrice(price: number): number {
    return this.discountStrategy.apply(price);
  }
}

// Kullanım — strateji çalışma anında (runtime) seçiliyor / değiştirilebiliyor
const noDiscountCart = new ShoppingCart(new NoDiscount());
const percentageCart = new ShoppingCart(new PercentageDiscount(20));
const fixedCart = new ShoppingCart(new FixedAmountDiscount(100));

console.log("İndirimsiz:", noDiscountCart.finalPrice(500));
console.log("%20 indirim:", percentageCart.finalPrice(500));
console.log("100 TL indirim:", fixedCart.finalPrice(500));

// Yeni bir indirim türü eklemek = yeni bir sınıf yazmak.
// ShoppingCart hiç değişmiyor (bkz. Open/Closed Principle).
class BuyOneGetOneDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price / 2;
  }
}

const bogoCart = new ShoppingCart(new BuyOneGetOneDiscount());
console.log("1 Al 1 Bedava:", bogoCart.finalPrice(500));

// KAZANÇ: Her indirim türünün mantığı izole, tek başına test edilebilir.
// ShoppingCart hiçbir zaman "hangi indirim türü" sorusuyla ilgilenmiyor.

export {};
