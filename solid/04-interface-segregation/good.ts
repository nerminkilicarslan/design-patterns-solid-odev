// İYİ ÖRNEK — Interface Segregation Principle (ISP)
//
// Büyük, "her şeyi yapan" arayüz yerine küçük, odaklı arayüzler
// tanımlıyoruz. Her cihaz sadece gerçekten sahip olduğu yetenekleri
// implement ediyor.

interface Printable {
  print(document: string): void;
}

interface Scannable {
  scan(document: string): void;
}

interface Faxable {
  fax(document: string, number: string): void;
}

class AllInOnePrinter implements Printable, Scannable, Faxable {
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

class BasicPrinter implements Printable {
  print(document: string): void {
    console.log(`Yazdırılıyor: ${document}`);
  }
  // scan() ve fax() yok — ve olmaması gerektiği gibi. BasicPrinter bu
  // sözleşmelerin parçası bile değil.
}

// Kullanım: fonksiyonlar sadece ihtiyaç duydukları arayüzü ister
function printDocument(device: Printable, document: string): void {
  device.print(document);
}

function scanDocument(device: Scannable, document: string): void {
  device.scan(document);
}

const allInOne = new AllInOnePrinter();
const basic = new BasicPrinter();

printDocument(allInOne, "sozlesme.pdf");
printDocument(basic, "sozlesme.pdf");
scanDocument(allInOne, "sozlesme.pdf");
// scanDocument(basic, "sozlesme.pdf"); // <- TypeScript bunu DERLEME ZAMANINDA engeller

// KAZANÇ: BasicPrinter, hiç ilgisi olmayan bir davranışa (scan, fax)
// bağımlı kalmıyor. Yeni bir cihaz türü eklerken de sadece ihtiyaç
// duyduğu arayüzleri implement etmesi yeterli.

export {};
