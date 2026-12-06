import React from 'react'


function NoteCard({ note }) {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
            <img
                src={note.coverImage}
                alt={note.title}
                className="w-full h-44 object-cover"
            />

            <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                <div>
                    <span className="inline-block text-xs font-semibold uppercase tracking-wide text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full mb-2">
                        {note.subject}
                    </span>
                    <h2 className="text-lg font-bold text-gray-900">{note.title}</h2>
                    <p className="text-sm text-gray-600 mt-1">{note.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <span className="text-base font-bold text-gray-900">₹{note.price}</span>
                    <button
                        type="button"
                        className="px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition cursor-pointer"
                    >
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
}

export default NoteCard;


