import { useEffect, useState } from "react";
import { api } from "../service/api";

interface User {
  id: string;
  email: string;
  role?: string;
}

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    api.get("/auth/me")
      .then((res) => {
        const data = res.data;
        setUser({
          id: data.id,
          email: data.email,
          role: data.role ?? "admin", // fallback qilib qo'ydik
        });
      })
      .catch((err) => {
        console.error("Profilni olishda xato:", err);
      });
  }, []);

  if (!user) return <p>Yuklanmoqda...</p>;

  return (
    <div className="p-6 bg-white rounded shadow-md">
      <h1 className="text-xl font-bold mb-4">Admin Profil</h1>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
    </div>
  );
};

export default Profile;
