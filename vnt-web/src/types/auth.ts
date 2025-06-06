export interface AuthLoginResponse {
  jwt: string;
  user: {
    id: number;
    documentId: string;
    username: string;
    email: string;
    provider: string;
    confirmed: boolean;
    blocked: boolean;
    createdAt: string | null;
    updatedAt: string | null;
    publishedAt: string | null;
  };
}
