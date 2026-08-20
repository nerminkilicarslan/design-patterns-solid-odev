// KÖTÜ ÖRNEK — Interface Segregation Principle (ISP) ihlali
//
// OfficeDevice arayüzü, her cihazın hem print() hem scan() hem de
// fax() yapmasını zorunlu kılıyor. Ama basit bir yazıcı faks çekmez
// — yine de bu metodu (anlamsız bir gövdeyle) implement etmek
// zorunda kalıyor.

interface OfficeDevice {
  print(document: string): void;
  scan(document: string): void;
  fax(document: string, number: string): void;
}

class AllInOnePrinter implements OfficeDevice {
  print(document: string): void {
    console.log(`Yazdırılıyor: ${document}`);
  }
  scan(document: string): void {
    console.log(`Taranıyor: ${document}`);
  }
  fax(document: string, number: string): void {
    console.log(`Faks gönderiliyor: ${document} -> ${number}`);
  }
}

class BasicPrinter implements OfficeDevice {
  print(document: string): void {
    console.log(`Yazdırılıyor: ${document}`);
  }
  scan(_document: string): void {
    // Anlamsız — bu cihaz tarayıcı değil ama arayüz zorunlu kılıyor
    throw new Error("Bu yazıcıda tarama özelliği yok");
  }
  fax(_document: string, _number: string): void {
    // Anlamsız — bu cihaz faks çekemez ama arayüz zorunlu kılıyor
    throw new Error("Bu yazıcıda faks özelliği yok");
  }
}

// Kullanım
function sendEverything(device: OfficeDevice, document: string): void {
  device.print(document);
  device.scan(document); // BasicPrinter'a gelince PATLAR
}

sendEverything(new AllInOnePrinter(), "sozlesme.pdf");
sendEverything(new BasicPrinter(), "sozlesme.pdf");

// SORUN: BasicPrinter, kullanmadığı metotlara (scan, fax) bağımlı
// kalmak zorunda. OfficeDevice arayüzünü kullanan her yer, aslında
// tüm implementasyonların GERÇEKTEN tarayabildiğini/faks
// çekebildiğini varsayıyor — ki bu yanlış.

export {};
