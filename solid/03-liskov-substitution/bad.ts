// KÖTÜ ÖRNEK — Liskov Substitution Principle (LSP) ihlali
//
// Intern (stajyer), Employee'nin yerine geçebiliyormuş gibi görünüyor
// (extends Employee) ama calculateBonus() çağrıldığında sürpriz bir
// hata fırlatıyor. Employee tipini bekleyen HERHANGİ bir kod, Intern
// ile çalıştığında çökebilir.

class Employee {
  constructor(public name: string, protected monthlySalary: number) {}

  calculateBonus(): number {
    return this.monthlySalary * 0.1;
  }
}

class Intern extends Employee {
  calculateBonus(): number {
    throw new Error("Stajyerler prim almaz!");
  }
}

function printYearEndBonus(employee: Employee): void {
  // Bu fonksiyon Employee tipini alıyor ve calculateBonus() çağırmayı
  // güvenli sanıyor
  console.log(`${employee.name}: ${employee.calculateBonus()} TL prim`);
}

// Kullanım
const staff: Employee[] = [
  new Employee("Elif Demir", 40000),
  new Intern("Kaan Öz", 12000),
];

for (const person of staff) {
  printYearEndBonus(person); // Intern'e gelince PATLAR
}

// SORUN: Intern, Employee sözleşmesini (her Employee prim alabilir)
// ihlal ediyor. Employee tipini güvenle kullanan her kod, aslında
// güvenli değil — çalışma zamanında sürpriz istisnalarla karşılaşabilir.

export {};
