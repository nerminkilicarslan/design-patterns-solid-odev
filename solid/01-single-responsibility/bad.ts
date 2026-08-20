// KÖTÜ ÖRNEK — Single Responsibility Principle (SRP) ihlali
//
// LibraryLoan sınıfı üç farklı sebepten değişebilir:
//  1) Makbuz metninin formatı değişirse (buildReceiptText)
//  2) Makbuzun yazdırılma şekli değişirse (printReceipt)
//  3) Hatırlatma SMS altyapısı değişirse (sendDueReminder)
// Tek bir sınıf, birbiriyle ilgisiz üç sorumluluğu taşıyor.

interface Book {
  title: string;
  author: string;
}

class LibraryLoan {
  constructor(
    private book: Book,
    private memberName: string,
    private memberPhone: string,
    private dueDate: Date
  ) {}

  buildReceiptText(): string {
    return [
      "Ödünç Makbuzu",
      "-------------",
      `Kitap: ${this.book.title} (${this.book.author})`,
      `Üye: ${this.memberName}`,
      `Son Teslim: ${this.dueDate.toLocaleDateString("tr-TR")}`,
    ].join("\n");
  }

  // Yazdırma altyapısına bağımlılık — sorumluluk #2
  printReceipt(): void {
    console.log("[yazıcıya gönderiliyor]");
    console.log(this.buildReceiptText());
  }

  // SMS altyapısına bağımlılık — sorumluluk #3
  sendDueReminder(): void {
    console.log(`[SMS gönderiliyor] -> ${this.memberPhone}`);
    console.log(
      `Hatırlatma: "${this.book.title}" kitabının son teslim tarihi ${this.dueDate.toLocaleDateString("tr-TR")}`
    );
  }
}

// Kullanım
const loan = new LibraryLoan(
  { title: "Suç ve Ceza", author: "Dostoyevski" },
  "Ayşe Yılmaz",
  "+90 555 000 00 00",
  new Date("2026-09-01")
);

loan.printReceipt();
loan.sendDueReminder();

// SORUN: Makbuz formatını değiştirmek isteyen bir geliştirici,
// yanlışlıkla yazdırma ya da SMS gönderme mantığını da bozma
// riskiyle karşı karşıya kalır. Sınıfı test etmek için de yazıcı
// ve SMS altyapısı simüle edilmek zorunda.

export {};
