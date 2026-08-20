// KÖTÜ ÖRNEK — Observer deseni olmadan
//
// Sıcaklık değiştiğinde birden çok ekranın (telefon, web sitesi)
// güncellenmesi gerekiyor. Bunu doğrudan çağırarak yaparsak,
// WeatherStation tüm bu ekranları BİLMEK zorunda kalır ve sıkı
// sıkıya bağlanır.

function updatePhoneDisplay(temperature: number): void {
  console.log(`[Telefon Uygulaması] Güncel sıcaklık: ${temperature}°C`);
}

function updateWebsiteDisplay(temperature: number): void {
  console.log(`[Web Sitesi] Güncel sıcaklık: ${temperature}°C`);
}

class WeatherStation {
  setTemperature(temperature: number): void {
    console.log(`[İstasyon] Yeni ölçüm: ${temperature}°C`);

    // WeatherStation, kendisiyle ilgisi olmayan ekranları doğrudan
    // çağırıyor. Yeni bir tepki (örn. don uyarısı) eklemek için bu
    // sınıfın içine tekrar girmek gerekiyor.
    updatePhoneDisplay(temperature);
    updateWebsiteDisplay(temperature);
  }
}

// Kullanım
const station = new WeatherStation();
station.setTemperature(24);
station.setTemperature(18);

// SORUN: WeatherStation, "sıcaklık değişti" olayına kimlerin tepki
// vereceğini baştan bilmek zorunda. Yeni bir dinleyici eklemek ya da
// var olanı kaldırmak, WeatherStation'ın kaynak kodunu değiştirmeyi
// gerektiriyor — sıkı bağlılık (tight coupling).

export {};
