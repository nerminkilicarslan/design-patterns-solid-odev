// KÖTÜ ÖRNEK — Dependency Injection olmadan
//
// AuthService, kendi bağımlılığını (JwtTokenGenerator) kendisi
// "new" ile üretiyor. Bu yüzden testte gerçek JWT imzalama
// altyapısı olmadan çalıştırılamıyor.

class JwtTokenGenerator {
  generate(userId: number): string {
    // Gerçek hayatta burada bir JWT kütüphanesiyle imzalama yapılırdı
    return `jwt-token-for-user-${userId}`;
  }
}

class AuthService {
  // Sınıf kendi bağımlılığını üretiyor — sıkı bağlı, testte değiştirilemez
  private tokenGenerator = new JwtTokenGenerator();

  login(userId: number): string {
    const token = this.tokenGenerator.generate(userId);
    console.log(`Kullanıcı #${userId} giriş yaptı, token: ${token}`);
    return token;
  }
}

// Kullanım
const auth = new AuthService();
auth.login(42);

// SORUN: AuthService'i test etmek istediğimizde her seferinde
// GERÇEK JwtTokenGenerator kullanılır (ya da imzalama altyapısı
// mock'lanmalı, ki bu da sınıfın içine girip değiştirmeyi gerektirir).

export {};
