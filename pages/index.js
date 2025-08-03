import { useState } from "react";
import { useRouter } from "next/router";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (!username || !password) {
      setError("يرجى تعبئة جميع الحقول");
      return;
    }
    if (username === "admin" && password === "admin") {
      router.push("/admin-dashboard");
    } else if (username === "seller" && password === "seller") {
      router.push("/seller-dashboard");
    } else {
      setError("اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">تسجيل الدخول - كريتر نت</h1>
        {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
        <div className="grid gap-4">
          <input
            type="text"
            placeholder="اسم المستخدم"
            className="p-3 rounded-xl border focus:outline-none focus:ring focus:border-blue-300"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="كلمة المرور"
            className="p-3 rounded-xl border focus:outline-none focus:ring focus:border-blue-300"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            onClick={handleLogin}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold"
          >
            تسجيل الدخول
          </button>
        </div>
      </div>
    </div>
  );
}