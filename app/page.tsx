import UsersClientComplete from "./components/UserClientComplete";
import PostPage from "./components/PostPage";

export default function HomePage() {
  return (
    <main className="bg-gray-100 min-h-screen pb-20">
      <h1 className="text-center py-10 text-3xl font-bold text-gray-800">ระบบจัดการข้อมูล</h1>
      
      {/* 1. ส่วนจัดการ User (หน้าเดิมของคุณ) */}
      <section className="mb-20">
        <UsersClientComplete />
      </section>

      <hr className="max-w-4xl mx-auto border-gray-300 my-10" />

      {/* 2. ส่วนระบบโพสต์ (ที่เราเพิ่งสร้างใหม่) */}
      <section>
        <PostPage />
      </section>
      
    </main>
  );
}