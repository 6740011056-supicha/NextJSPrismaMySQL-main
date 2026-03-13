"use client";
import { useEffect, useState } from "react";

export default function PostPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadData() {
    try {
      // ใช้ relative path เพื่อป้องกันปัญหา domain
      const [pRes, uRes] = await Promise.all([
        fetch("/api/posts", { cache: 'no-store' }),
        fetch("/api/users", { cache: 'no-store' })
      ]);
      if (pRes.ok) setPosts(await pRes.json());
      if (uRes.ok) setUsers(await uRes.json());
    } catch (err) {
      console.error("โหลดข้อมูลไม่สำเร็จ", err);
    }
  }

 async function submit(e: React.FormEvent) {
  e.preventDefault();
  if (!authorId) return alert("กรุณาเลือก User");

  setLoading(true);
  try {
    const res = await fetch("/api/posts", { // เรียกไปที่ /api/posts (มี s)
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        content,
        authorId: Number(authorId),
      }),
    });

    if (res.ok) {
      setTitle(""); 
      setContent("");
      setAuthorId("");
      await loadData(); // ดึงข้อมูลใหม่มาโชว์ทันที
    } else {
      alert("บันทึกไม่สำเร็จ");
    }
  } catch (err) {
    alert("ติดต่อ Server ไม่ได้");
  } finally {
    setLoading(false);
  }
}

  useEffect(() => { loadData(); }, []);

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-50 mb-10">
        <h2 className="text-3xl font-black text-blue-600 mb-8">🚀 เริ่มต้นโพสต์ใหม่</h2>
        
        <form onSubmit={submit} className="space-y-6">
          <select 
            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 outline-none focus:border-blue-400"
            value={authorId}
            onChange={(e) => setAuthorId(e.target.value)}
            required
          >
            <option value="">-- เลือก User --</option>
            {users.map(u => <option key={u.id} value={u.id}>{u.email}</option>)}
          </select>

          <input 
            className="w-full text-xl font-bold border-b-2 p-2 outline-none focus:border-blue-500"
            placeholder="พาดหัว..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea 
            className="w-full bg-slate-50 rounded-3xl p-5 h-32 outline-none focus:bg-white"
            placeholder="เขียนอะไรบางอย่าง..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl disabled:bg-slate-300 transition-all"
          >
            {loading ? "กำลังบันทึก..." : "แชร์สู่สาธารณะ"}
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <h3 className="font-black text-2xl px-4 italic underline decoration-blue-500">Timeline</h3>
        {posts.map(p => (
          <div key={p.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
            <p className="text-blue-500 font-bold text-sm">@{p.author?.name || 'Anonymous'}</p>
            <h4 className="text-lg font-bold">{p.title}</h4>
            <p className="text-slate-600">{p.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
