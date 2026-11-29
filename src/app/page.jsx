import Nav from "./components/Nav";
import Hero from "./home/hero";
import NotesCard from "./home/notesCard";
import PhotoTable from "./home/photoTable";

export default function Home() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <PhotoTable />
      <div className="absolute inset-x-0 top-0 z-50">
        <Nav />
      </div>
      <div className="relative z-10 flex min-h-dvh flex-col items-center justify-center gap-12 px-4 py-24 md:px-10">
        <Hero />
        <NotesCard />
      </div>
    </div>
  );
}
