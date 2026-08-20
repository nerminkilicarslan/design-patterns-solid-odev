// KÖTÜ ÖRNEK — Singleton olmadan (istenmeyen çoklu örnekler)
//
// AnalyticsTracker, uygulama boyunca tek olması gereken bir olay
// sayacını tutuyor. Ama farklı modüller kendi
// "new AnalyticsTracker()" örneğini üretiyor — bu da olay
// sayımlarının tutarsız kalmasına yol açıyor.

class AnalyticsTracker {
  private eventCount = 0;

  track(eventName: string): void {
    this.eventCount += 1;
    console.log(`[Analytics #${this.eventCount}] ${eventName}`);
  }

  getEventCount(): number {
    return this.eventCount;
  }
}

// Modül A kendi tracker'ını üretiyor
const trackerInModuleA = new AnalyticsTracker();
trackerInModuleA.track("sayfa_goruntulendi");
trackerInModuleA.track("buton_tiklandi");

// Modül B, farklı bir yerde YANLIŞLIKLA farklı bir tracker üretiyor
const trackerInModuleB = new AnalyticsTracker();
trackerInModuleB.track("sepete_eklendi");

console.log("Modül A toplam olay:", trackerInModuleA.getEventCount()); // 2
console.log("Modül B toplam olay:", trackerInModuleB.getEventCount()); // 1 — YANLIŞ! aslında 3 olmalı

// SORUN: İki tracker nesnesi birbirinden habersiz ve TUTARSIZ.
// Uygulamanın farklı bölümleri farklı "gerçek" sayıları görüyor —
// bu tür hatalar production'da fark edilmesi zor bug'lara yol açar.

export {};
