// KÖTÜ ÖRNEK — Factory deseni olmadan
//
// Belge dışa aktarma mantığı her kullanım yerine dağılmış ve
// çağıran kod somut sınıfları (PdfExporter, ExcelExporter) doğrudan
// bilmek zorunda kalıyor.

interface DocumentExporter {
  export(content: string): string;
}

class PdfExporter implements DocumentExporter {
  export(content: string): string {
    return `[PDF] ${content}`;
  }
}

class ExcelExporter implements DocumentExporter {
  export(content: string): string {
    return `[XLSX] ${content}`;
  }
}

// Kullanım — her yerde aynı "hangi sınıfı seçeceğim" mantığı tekrarlanıyor
function exportInvoice(format: "pdf" | "excel", content: string): string {
  let exporter: DocumentExporter;
  if (format === "pdf") {
    exporter = new PdfExporter();
  } else {
    exporter = new ExcelExporter();
  }
  return exporter.export(content);
}

function exportPayrollReport(format: "pdf" | "excel", content: string): string {
  // Aynı if/else mantığı burada da tekrarlanıyor — DRY ihlali
  let exporter: DocumentExporter;
  if (format === "pdf") {
    exporter = new PdfExporter();
  } else {
    exporter = new ExcelExporter();
  }
  return exporter.export(content);
}

console.log(exportInvoice("pdf", "Fatura #1001"));
console.log(exportPayrollReport("excel", "Ağustos Bordrosu"));

// SORUN: Yeni bir format (örn. Word) eklendiğinde, bu if/else
// mantığının tekrarlandığı HER yer güncellenmeli.

export {};
