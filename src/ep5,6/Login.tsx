import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router";
import type { User } from "./types";

interface LoginProps {
  setIsAuth: React.Dispatch<React.SetStateAction<boolean>>;
}

const userData: User = {
  email: "admin@gmail.com",
  password: "123456",
  role: "Admin",
};

export default function Login({ setIsAuth }: LoginProps) {
  const navigate = useNavigate();

  const [form, setForm] = useState<User>({
    email: "",
    password: "",
    role: "User", // giá trị mặc định; có thể để "" nếu muốn bắt buộc chọn
  });

  const handleChange =
    (key: keyof User) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isMatch =
      form.email.trim() === userData.email &&
      form.password === userData.password &&
      form.role === userData.role;

    if (isMatch) {
      setIsAuth(true);
      navigate("/account", { replace: true });
    } else {
      alert("Thông tin đăng nhập không chính xác!");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ width: 320, margin: "40px auto", display: "grid", gap: 12 }}
    >
      <h2 style={{ textAlign: "center" }}>Đăng nhập</h2>

      <input
        type="email"
        placeholder="Nhập email"
        value={form.email}
        onChange={handleChange("email")}
        required
      />

      <input
        type="password"
        placeholder="Nhập mật khẩu"
        value={form.password}
        onChange={handleChange("password")}
        required
      />

      <select
        value={form.role}
        onChange={handleChange("role")}
        aria-label="role"
      >
        <option value="">-- Chọn quyền --</option>
        <option value="Admin">Admin</option>
        <option value="User">User</option>
      </select>

      <button type="submit">Đăng nhập</button>
    </form>
  );
}
