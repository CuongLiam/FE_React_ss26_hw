export type Role = "Admin" | "User";

export interface User {
  email: string;
  password: string;
  role: Role;
}
