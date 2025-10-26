import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Moon, Sun } from 'lucide-react';
import { loadNotes, saveNotes, loadTheme, saveTheme } from './utils/storage';
import NoteModal from './components/NoteModal';
import NoteCard from './components/NoteCard';

export default function QuickNote() {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [filterTag, setFilterTag] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setNotes(loadNotes());
    setDarkMode(loadTheme() === 'dark');
  }, []);

  useEffect(() => {
    if (notes.length > 0 || localStorage.getItem('quicknote_notes')) {
      saveNotes(notes);
    }
  }, [notes]);

  const toggleTheme = () => {
    const newTheme = darkMode ? 'light' : 'dark';
    setDarkMode(!darkMode);
    saveTheme(newTheme);
  };

  const allTags = useMemo(() => {
    const tags = new Set();
    notes.forEach(note => {
      note.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [notes]);

  const filteredNotes = useMemo(() => {
    let filtered = notes.filter(note => {
      const matchesSearch = 
        note.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesTag = !filterTag || note.tags?.includes(filterTag);
      
      return matchesSearch && matchesTag;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      } else {
        return new Date(a.updatedAt) - new Date(b.updatedAt);
      }
    });
  }, [notes, searchQuery, sortBy, filterTag]);

  const handleCreateNote = () => {
    setEditingNote(null);
    setShowModal(true);
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setShowModal(true);
  };

  const handleSaveNote = ({ title, content, tags }) => {
    const now = new Date().toISOString();
    
    if (editingNote) {
      setNotes(notes.map(n => 
        n.id === editingNote.id 
          ? { ...n, title, content, tags, updatedAt: now }
          : n
      ));
    } else {
      const newNote = {
        id: Date.now().toString(),
        title,
        content,
        tags,
        createdAt: now,
        updatedAt: now
      };
      setNotes([newNote, ...notes]);
    }
    
    setShowModal(false);
    setEditingNote(null);
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className={`min-h-screen transition-colors ${
      darkMode ? 'bg-gray-900' : 'bg-linear-to-br from-blue-50 via-white to-purple-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className={`text-4xl font-bold ${
              darkMode ? 'text-white' : 'text-blue-900'
            }`}>
              QuickNote
            </h1>
            <button
              onClick={toggleTheme}
              className={`p-3 rounded-xl transition-colors ${
                darkMode ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400' : 'bg-white hover:bg-gray-100 text-gray-700'
              } shadow-md`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`} size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..."
                className={`w-10/12 pl-11 pr-4 py-3 rounded-xl border outline-none transition-colors shadow-sm ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500' 
                    : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                }`}
              />
            </div>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-4 py-3 rounded-xl border outline-none transition-colors shadow-sm ${
                darkMode 
                  ? 'bg-gray-800 border-gray-700 text-white' 
                  : 'bg-white border-gray-200 text-gray-900'
              }`}
            >
              <option value="newest">Sort by New</option>
              <option value="oldest">Sort by the Oldest</option>
            </select>

            {allTags.length > 0 && (
              <select
                value={filterTag}
                onChange={(e) => setFilterTag(e.target.value)}
                className={`px-4 py-3 rounded-xl border outline-none transition-colors shadow-sm ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-700 text-white' 
                    : 'bg-white border-gray-200 text-gray-900'
                }`}
              >
                <option value="">All Tags</option>
                {allTags.map(tag => (
                  <option key={tag} value={tag}>{tag}</option>
                ))}
              </select>
            )}
            
            <button
              onClick={handleCreateNote}
              className="px-6 py-3 bg-blue-700 text-white rounded-xl hover:bg-blue-900 transition-colors font-medium shadow-md flex items-center gap-2 justify-center"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">New Note</span>
            </button>
          </div>
        </div>

        {filteredNotes.length === 0 ? (
          <div className={`text-center py-20 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            <p className="text-xl mb-2">
              {searchQuery || filterTag ? 'No notes found' : 'No notes yet'}
            </p>
            <p className="text-sm">
              {searchQuery || filterTag ? 'Try adjusting your search or filters' : 'Click on the New Note button to create your first note'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredNotes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEditNote}
                onDelete={handleDeleteNote}
                darkMode={darkMode}
              />
            ))}
          </div>
        )}

        <div className={`mt-6 text-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
          {(searchQuery || filterTag) && notes.length !== filteredNotes.length && 
            ` (${notes.length} total)`
          }
        </div>
      </div>

      {showModal && (
        <NoteModal
          note={editingNote}
          onSave={handleSaveNote}
          onClose={() => {
            setShowModal(false);
            setEditingNote(null);
          }}
          darkMode={darkMode}
        />
      )}
    </div>
  );
}