// İYİ ÖRNEK — Liskov Substitution Principle (LSP)
//
// "Prim alma" davranışını ayrı bir arayüze taşıyoruz. Employee
// sözleşmesi artık sadece TÜM çalışanların gerçekten sahip olduğu
// şeyleri vaat ediyor. Intern, olmayan bir yeteneği (bonus) hiç
// implement etmek zorunda değil — bu yüzden sürpriz istisna riski
// ortadan kalkıyor.

interface Employee {
  name: string;
  monthlyReport(): string;
}

interface BonusEligible extends Employee {
  calculateBonus(): number;
}

class FullTimeEmployee implements BonusEligible {
  constructor(public name: string, private monthlySalary: number) {}

  monthlyReport(): string {
    return `${this.name} — tam zamanlı`;
  }

  calculateBonus(): number {
    return this.monthlySalary * 0.1;
  }
}

class Intern implements Employee {
  constructor(public name: string) {}

  monthlyReport(): string {
    return `${this.name} — stajyer`;
  }
  // calculateBonus() yok — ve olmaması bir hata değil, doğru bir modelleme.
}

function printMonthlyReport(employee: Employee): void {
  console.log(employee.monthlyReport());
}

function printYearEndBonus(employee: BonusEligible): void {
  console.log(`${employee.name}: ${employee.calculateBonus()} TL prim`);
}

// Kullanım
const fullTime = new FullTimeEmployee("Elif Demir", 40000);
const intern = new Intern("Kaan Öz");

printMonthlyReport(fullTime);
printMonthlyReport(intern); // Her Employee için güvenli — hiçbir sürpriz yok

printYearEndBonus(fullTime); // Sadece BonusEligible alan yerlerde kullanılabilir
// printYearEndBonus(intern); // <- TypeScript bunu DERLEME ZAMANINDA engeller

// KAZANÇ: Intern, Employee'nin yerine her yerde sürprizsiz geçebiliyor.
// "Prim almayan çalışan" artık çalışma zamanı hatası değil, tip
// sisteminin kendisi tarafından ifade edilen bir gerçek.

export {};
