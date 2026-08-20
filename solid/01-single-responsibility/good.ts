// İYİ ÖRNEK — Single Responsibility Principle (SRP)
//
// Her sınıfın değişmek için tek bir sebebi var:
//  - LoanReceipt            -> makbuz metnini/verisini oluşturur
//  - ReceiptPrinter          -> makbuzu yazdırır
//  - DueDateReminderSender   -> son teslim hatırlatması gönderir

interface Book {
  title: string;
  author: string;
}

class LoanReceipt {
  constructor(
    private book: Book,
    private memberName: string,
    private dueDate: Date
  ) {}

  buildText(): string {
    return [
      "Ödünç Makbuzu",
      "-------------",
      `Kitap: ${this.book.title} (${this.book.author})`,
      `Üye: ${this.memberName}`,
      `Son Teslim: ${this.dueDate.toLocaleDateString("tr-TR")}`,
    ].join("\n");
  }

  getDueDate(): Date {
    return this.dueDate;
  }

  getBookTitle(): string {
    return this.book.title;
  }
}

class ReceiptPrinter {
  print(receipt: LoanReceipt): void {
    console.log("[yazıcıya gönderiliyor]");
    console.log(receipt.buildText());
  }
}

class DueDateReminderSender {
  send(receipt: LoanReceipt, phone: string): void {
    console.log(`[SMS gönderiliyor] -> ${phone}`);
    console.log(
      `Hatırlatma: "${receipt.getBookTitle()}" kitabının son teslim tarihi ${receipt
        .getDueDate()
        .toLocaleDateString("tr-TR")}`
    );
  }
}

// Kullanım
const receipt = new LoanReceipt(
  { title: "Suç ve Ceza", author: "Dostoyevski" },
  "Ayşe Yılmaz",
  new Date("2026-09-01")
);

new ReceiptPrinter().print(receipt);
new DueDateReminderSender().send(receipt, "+90 555 000 00 00");

// KAZANÇ: Yazdırma yöntemini (örn. e-postayla PDF gönderme) değiştirmek
// artık yalnızca ReceiptPrinter'ı etkiler. LoanReceipt ve
// DueDateReminderSender hiç dokunulmadan aynı kalır — her sınıf
// bağımsız test edilebilir.

export {};
