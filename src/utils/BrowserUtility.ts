export class BrowserUtility {
  static getAuthToken(): string | null {
    return localStorage.getItem('authToken');
  }

  static setAuthToken(token: string): void {
    localStorage.setItem('authToken', token);
  }

  static removeAuthToken(): void {
    localStorage.removeItem('authToken');
  }
}
