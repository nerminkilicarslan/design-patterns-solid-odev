// İYİ ÖRNEK — Dependency Injection Pattern
//
// Bağımlılık (TokenGenerator) sınıfın DIŞARIDAN, constructor
// aracılığıyla verilir. AuthService, hangi TokenGenerator
// implementasyonunun kullanıldığını bilmez.

interface TokenGenerator {
  generate(userId: number): string;
}

class JwtTokenGenerator implements TokenGenerator {
  generate(userId: number): string {
    return `jwt-token-for-user-${userId}`;
  }
}

// Testte kullanılacak sahte (fake) implementasyon
class FakeTokenGenerator implements TokenGenerator {
  public generatedFor: number[] = [];

  generate(userId: number): string {
    this.generatedFor.push(userId);
    return `fake-token-${userId}`;
  }
}

class AuthService {
  // Bağımlılık dışarıdan enjekte ediliyor
  constructor(private tokenGenerator: TokenGenerator) {}

  login(userId: number): string {
    const token = this.tokenGenerator.generate(userId);
    console.log(`Kullanıcı #${userId} giriş yaptı, token: ${token}`);
    return token;
  }
}

// Kullanım — üretim
const prodAuth = new AuthService(new JwtTokenGenerator());
prodAuth.login(42);

// Kullanım — test (gerçek JWT imzalama altyapısına gerek yok)
const fakeGenerator = new FakeTokenGenerator();
const testAuth = new AuthService(fakeGenerator);
testAuth.login(7);

console.log("Test sırasında token üretilen kullanıcılar:", fakeGenerator.generatedFor);

// KAZANÇ: AuthService, üretimde gerçek JwtTokenGenerator ile, testte
// FakeTokenGenerator ile çalışabiliyor. Sınıfın kaynak kodu hiç
// değişmiyor — bağımlılık her zaman dışarıdan geliyor.

export {};
