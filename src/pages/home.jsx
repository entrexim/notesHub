import NotesCard from "../components/NotesCard";
import notesData  from "../data/notesData";

function Home() {
    return (
        <section className="max-w-6xl mx-auto px-4 py-10">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Available Notes</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {notesData.map((item) => (
                    <NotesCard key={item.id} note={item} />
                ))}
            </div>
        </section>
    );
}

export default Home;