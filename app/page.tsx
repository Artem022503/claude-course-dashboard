import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import Header from "@/components/Header";
import TodoList from "@/components/TodoList";
import Notes from "@/components/Notes";
import Ronaldo from "@/components/Ronaldo";
import Messi from "@/components/Messi";

export default async function Home() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <Header email={user.email ?? ""} />
        <TodoList userId={user.id} />
        <Notes userId={user.id} />
        <div className="grid grid-cols-2 gap-6">
          <Ronaldo />
          <Messi />
        </div>
      </div>
    </main>
  );
}
