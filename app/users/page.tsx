// ไฟล์: app/users/page.tsx
import PostPage from "@/components/PostPage"; // import ตัวจัดการ Post มาใส่

type User = {
  id: number;
  name: string;
  email: string;
};

async function getUsers(): Promise<User[]> {
  const res = await fetch("http://localhost:3000/api/users", {
    cache: "no-store",
  });
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div style={{ padding: 20 }}>
      {/* --- ส่วนเดิมของอาจารย์ --- */}
      <h1>Users List</h1>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            <b>{u.name}</b> – {u.email}
          </li>
        ))}
      </ul>

      <hr style={{ margin: "30px 0" }} />

      {/* --- ส่วนที่คุณเพิ่มเข้าไปใหม่ --- */}
      <h1>Post Management</h1>
      <PostPage /> 
    </div>
  );
}