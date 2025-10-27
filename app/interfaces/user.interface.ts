interface RegisterResponse {
  accessToken: string;
  user: User;
}

interface User {
  id: number;
  email: string;
  name?: string;
}