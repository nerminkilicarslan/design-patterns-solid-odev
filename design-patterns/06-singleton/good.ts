// İYİ ÖRNEK — Singleton Pattern (Creational — dikkatli kullan)
//
// AnalyticsTracker'ın uygulama boyunca tek bir örneği olmasını
// garanti ediyoruz. Constructor private; tek erişim noktası get()
// metodu.

class AnalyticsTracker {
  private static instance: AnalyticsTracker;
  private eventCount = 0;

  private constructor() {}

  static get(): AnalyticsTracker {
    return (AnalyticsTracker.instance ??= new AnalyticsTracker());
  }

  track(eventName: string): void {
    this.eventCount += 1;
    console.log(`[Analytics #${this.eventCount}] ${eventName}`);
  }

  getEventCount(): number {
    return this.eventCount;
  }
}

// Kullanım — uygulamanın her yerinde AYNI örnek döner
AnalyticsTracker.get().track("sayfa_goruntulendi");
AnalyticsTracker.get().track("buton_tiklandi");
AnalyticsTracker.get().track("sepete_eklendi");

console.log("Toplam olay sayısı:", AnalyticsTracker.get().getEventCount()); // 3 — doğru
console.log("Aynı örnek mi?", AnalyticsTracker.get() === AnalyticsTracker.get()); // true

// -----------------------------------------------------------------
// DİKKAT — Sunumdaki uyarı: Singleton gizli bir global durum yaratır
// ve testi zorlaştırır (her testte aynı örnek paylaşılır, izole
// edilemez). Çoğu durumda Dependency Injection (bkz.
// design-patterns/05-dependency-injection) tercih edilmelidir:
// AnalyticsTracker'ı bir kez üretip constructor'lar aracılığıyla
// dağıtmak, hem tekilliği korur hem de testte kolayca değiştirilebilir
// kılar.
// -----------------------------------------------------------------

export {};
