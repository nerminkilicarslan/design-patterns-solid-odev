// KÖTÜ ÖRNEK — Repository deseni olmadan
//
// Veri erişim kodu (burada basit bir "veritabanı" simülasyonu)
// doğrudan iş mantığının (ProductService) içine karışmış durumda.

interface Product {
  id: number;
  name: string;
  stock: number;
}

// Sözde-SQL / ORM çağrılarını simüle eden basit bir "veritabanı"
const fakeProductTable: Product[] = [
  { id: 1, name: "Kablosuz Kulaklık", stock: 15 },
  { id: 2, name: "Mekanik Klavye", stock: 8 },
];

class ProductService {
  async sellOne(productId: number): Promise<void> {
    // Veri erişim mantığı doğrudan iş mantığının içinde:
    const product = fakeProductTable.find((p) => p.id === productId);
    if (!product || product.stock <= 0) return;

    product.stock -= 1;

    // "Kaydetme" işlemi de burada, iç içe geçmiş durumda
    const index = fakeProductTable.findIndex((p) => p.id === productId);
    fakeProductTable[index] = product;

    console.log(`Ürün #${productId} satıldı (doğrudan SQL/ORM çağrısı). Kalan stok: ${product.stock}`);
  }
}

// Kullanım
const service = new ProductService();
service.sellOne(1);
console.log(fakeProductTable);

// SORUN: ProductService'i test etmek için gerçek (ya da sahte) bir
// veritabanı tablosuna ihtiyaç var. Veri kaynağını (örn. REST API'ye)
// değiştirmek istersek ProductService'in içine girmemiz gerekir.

export {};
