interface LoginResponse {
  data: {
    data: any;
    message: string;
    success: boolean;
  };
}

interface LoginData {
  email: string;
  password: string;
}

export class UserService {
  static async loginUser(loginData: LoginData): Promise<LoginResponse> {
    const response = await fetch("http://localhost:3002/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { data };
  }
}
