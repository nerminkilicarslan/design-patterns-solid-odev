// İYİ ÖRNEK — Factory Pattern (Creational)
//
// Nesne üretim mantığını tek bir yere (DocumentExporterFactory)
// topluyoruz. Çağıran kod artık hangi somut sınıfın örnekleneceğini
// bilmiyor, sadece "bana bir pdf dışa aktarıcı ver" diyor.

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

type ExportFormat = "pdf" | "excel";

class DocumentExporterFactory {
  static create(format: ExportFormat): DocumentExporter {
    switch (format) {
      case "pdf":
        return new PdfExporter();
      case "excel":
        return new ExcelExporter();
    }
  }
}

// Kullanım — üretim mantığı tek bir yerde
function exportInvoice(format: ExportFormat, content: string): string {
  const exporter = DocumentExporterFactory.create(format);
  return exporter.export(content);
}

function exportPayrollReport(format: ExportFormat, content: string): string {
  const exporter = DocumentExporterFactory.create(format);
  return exporter.export(content);
}

console.log(exportInvoice("pdf", "Fatura #1001"));
console.log(exportPayrollReport("excel", "Ağustos Bordrosu"));

// KAZANÇ: Yeni bir format (örn. "word") eklemek, sadece
// DocumentExporterFactory.create() içine bir case eklemek demek.
// Çağıran kodların hiçbiri değişmiyor.

export {};
