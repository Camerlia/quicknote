import React, { useState } from 'react';
import { Edit2, Trash2, Tag, Check } from 'lucide-react';

const NoteCard = ({ note, onEdit, onDelete, darkMode }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = () => {
    if (showConfirm) {
      onDelete(note.id);
    } else {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 3000);
    }
  };

  return (
    <div className={`rounded-xl shadow-md hover:shadow-xl transition-all duration-200 overflow-hidden ${
      darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
    }`}>
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className={`font-semibold text-lg line-clamp-2 flex-1 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {note.title || 'Untitled Note'}
          </h3>
          <div className="flex gap-2 ml-2">
            <button
              onClick={() => onEdit(note)}
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700 text-blue-400' : 'hover:bg-blue-50 text-blue-600'
              }`}
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={handleDelete}
              className={`p-2 rounded-lg transition-colors ${
                showConfirm 
                  ? 'bg-red-600 text-white' 
                  : darkMode 
                    ? 'hover:bg-gray-700 text-red-400' 
                    : 'hover:bg-red-50 text-red-600'
              }`}
            >
              {showConfirm ? <Check size={16} /> : <Trash2 size={16} />}
            </button>
          </div>
        </div>
        
        <p className={`text-sm line-clamp-3 mb-3 ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {note.content || 'No content'}
        </p>
        
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {note.tags.map(tag => (
              <span
                key={tag}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${
                  darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-700'
                }`}
              >
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>
        )}
        
        <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
          {new Date(note.updatedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>
      </div>
    </div>
  );
};

export default NoteCard;