import React, { useState } from 'react';
import { Tag, X } from 'lucide-react';

const TagInput = ({ tags, onTagsChange, darkMode }) => {
  const [input, setInput] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      e.preventDefault();
      if (!tags.includes(input.trim())) {
        onTagsChange([...tags, input.trim()]);
      }
      setInput('');
    } else if (e.key === 'Backspace' && !input && tags.length > 0) {
      onTagsChange(tags.slice(0, -1));
    }
  };

  const removeTag = (tagToRemove) => {
    onTagsChange(tags.filter(t => t !== tagToRemove));
  };

  return (
    <div className={`flex flex-wrap gap-2 p-3 rounded-lg border ${
      darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
    }`}>
      {tags.map(tag => (
        <span
          key={tag}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-sm ${
            darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'
          }`}
        >
          <Tag size={12} />
          {tag}
          <button
            onClick={() => removeTag(tag)}
            className="hover:text-red-500"
          >
            <X size={12} />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={tags.length === 0 ? "Add tags (press Enter)" : ""}
        className={`flex-1 min-w-[120px] outline-none bg-transparent ${
          darkMode ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'
        }`}
      />
    </div>
  );
};

export default TagInput;