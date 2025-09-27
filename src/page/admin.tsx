import { useEffect, useState } from "react";
import { api } from "../service/api";
import AdminProfile from "./admin-profile";

const Admin = () => {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const { data } = await api.get("/users"); // backend endpoint
        setUsers(data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    }
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.firstName} {u.lastName}</li>
        ))}
      </ul>
      <AdminProfile/>
    </div>
  );
};

export default Admin;
