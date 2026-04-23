import Header from "@/components/Header";
import TodoList from "@/components/TodoList";
import Notes from "@/components/Notes";
import Ronaldo from "@/components/Ronaldo";

export default function Home() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <Header />
        <TodoList />
        <Notes />
        <Ronaldo />
      </div>
    </main>
  );
}
