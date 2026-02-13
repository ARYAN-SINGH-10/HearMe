import React, { useState } from 'react';
import './style.css';

const NotesApp = ({ onClose }) => {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddNote = () => {
    if (currentNote.trim()) {
      const newNote = {
        id: Date.now(),
        text: currentNote,
        timestamp: new Date().toLocaleString(),
      };
      setNotes([newNote, ...notes]);
      setCurrentNote('');
    }
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const filteredNotes = notes.filter(note => 
    note.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="notes-app">
      <div className="notes-header">
        <div className="header-content">
          <h2>Quick Notes</h2>
          <p className="notes-count">{notes.length} notes</p>
        </div>
        <button className="close-button" onClick={onClose}>×</button>
      </div>
      
      <div className="search-container">
        <input
          type="text"
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="notes-input">
        <textarea
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          placeholder="Write your note here..."
          className="note-textarea"
        />
        <button 
          onClick={handleAddNote}
          className="add-note-button"
          disabled={!currentNote.trim()}
        >
          Add Note
        </button>
      </div>

      <div className="notes-list">
        {filteredNotes.length === 0 ? (
          <div className="empty-state">
            {searchQuery ? 'No notes match your search' : 'No notes yet. Start writing!'}
          </div>
        ) : (
          filteredNotes.map((note) => (
            <div key={note.id} className="note-item">
              <div className="note-content">
                <p>{note.text}</p>
                <span className="note-timestamp">{note.timestamp}</span>
              </div>
              <button 
                className="delete-note-button"
                onClick={() => handleDeleteNote(note.id)}
                title="Delete note"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotesApp; 