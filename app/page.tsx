import UserList from "@/components/UserList";
import Image from "next/image";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Staff Directory</h1>
      <UserList />
    </main>
  );
}