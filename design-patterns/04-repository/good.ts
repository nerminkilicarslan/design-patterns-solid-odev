// İYİ ÖRNEK — Repository Pattern (Structural)
//
// Veri erişimini bir arayüzün (ProductRepository) arkasına
// gizliyoruz. ProductService, verinin nereden geldiğini (SQL, ORM,
// REST API...) bilmiyor — sadece repository sözleşmesiyle konuşuyor.

interface Product {
  id: number;
  name: string;
  stock: number;
}

interface ProductRepository {
  findById(id: number): Promise<Product | null>;
  save(product: Product): Promise<void>;
}

// Gerçek implementasyon (üretim ortamında bir SQL/ORM çağrısı olurdu)
class InMemoryProductRepository implements ProductRepository {
  private products: Product[] = [
    { id: 1, name: "Kablosuz Kulaklık", stock: 15 },
    { id: 2, name: "Mekanik Klavye", stock: 8 },
  ];

  async findById(id: number): Promise<Product | null> {
    return this.products.find((p) => p.id === id) ?? null;
  }

  async save(product: Product): Promise<void> {
    const index = this.products.findIndex((p) => p.id === product.id);
    if (index >= 0) this.products[index] = product;
  }

  // Sadece bu örnek için: mevcut durumu göstermeye yarar
  dump(): Product[] {
    return this.products;
  }
}

class ProductService {
  constructor(private repo: ProductRepository) {}

  async sellOne(productId: number): Promise<void> {
    const product = await this.repo.findById(productId);
    if (!product || product.stock <= 0) return;

    product.stock -= 1;
    await this.repo.save(product);
    console.log(`Ürün #${productId} satıldı. Kalan stok: ${product.stock}`);
  }
}

// Kullanım
async function main() {
  const repo = new InMemoryProductRepository();
  const service = new ProductService(repo);

  await service.sellOne(1);
  console.log(repo.dump());
}

main();

// KAZANÇ: ProductService, verinin bir REST API'den mi yoksa gerçek bir
// veritabanından mı geldiğini bilmiyor. Testte InMemoryProductRepository,
// üretimde gerçek bir SqlProductRepository verilebilir — ProductService
// hiç değişmeden.

export {};
