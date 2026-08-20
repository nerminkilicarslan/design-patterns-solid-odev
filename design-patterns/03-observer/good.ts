// İYİ ÖRNEK — Observer Pattern (Behavioral)
//
// WeatherStation, "sıcaklık değişti" olayını YAYINLAR ama kimin bu
// olayı dinlediğini bilmez. İlgilenen ekranlar kendilerini olaya
// abone eder; ölçüm değişince otomatik bildirim gider.

type Listener<T> = (data: T) => void;

class EventEmitter<T> {
  private listeners: Listener<T>[] = [];

  subscribe(fn: Listener<T>): void {
    this.listeners.push(fn);
  }

  emit(data: T): void {
    this.listeners.forEach((fn) => fn(data));
  }
}

// Dinleyiciler — WeatherStation'dan tamamen bağımsız modüller
function updatePhoneDisplay(temperature: number): void {
  console.log(`[Telefon Uygulaması] Güncel sıcaklık: ${temperature}°C`);
}

function updateWebsiteDisplay(temperature: number): void {
  console.log(`[Web Sitesi] Güncel sıcaklık: ${temperature}°C`);
}

function triggerFrostAlert(temperature: number): void {
  if (temperature <= 0) {
    console.log(`[Uyarı Sistemi] Don uyarısı! Sıcaklık: ${temperature}°C`);
  }
}

class WeatherStation {
  readonly temperatureChanged = new EventEmitter<number>();

  setTemperature(temperature: number): void {
    console.log(`[İstasyon] Yeni ölçüm: ${temperature}°C`);
    this.temperatureChanged.emit(temperature); // Kimlerin dinlediğini bilmiyor
  }
}

// Kullanım — abonelikler WeatherStation dışında kuruluyor
const station = new WeatherStation();
station.temperatureChanged.subscribe(updatePhoneDisplay);
station.temperatureChanged.subscribe(updateWebsiteDisplay);
station.temperatureChanged.subscribe(triggerFrostAlert); // <- yeni dinleyici eklemek bu kadar kolay

station.setTemperature(24);
station.setTemperature(-2);

// KAZANÇ: WeatherStation, ölçüm sonrası ne olacağını bilmiyor.
// Yeni bir dinleyici eklemek/kaldırmak WeatherStation'a HİÇ dokunmadan
// yapılabiliyor (bkz. Open/Closed Principle).

export {};
