import React, { useState, useEffect } from 'react';
import './style.css';
import NotesApp from './NotesApp';
import GC from './gc';

const Card = ({ id }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const card = document.getElementById(`card-${id}`);
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);
        setRotation({
          x: (y / rect.height) * 20,
          y: -(x / rect.width) * 20
        });
      }
    };

    const handleMouseLeave = () => {
      setRotation({ x: 0, y: 0 });
    };

    const card = document.getElementById(`card-${id}`);
    if (card) {
      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (card) {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [id]);

  return (
    <div
      id={`card-${id}`}
      className="black-card"
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
      }}
    />
  );
};

const App = () => {
  const [showNotes, setShowNotes] = useState(false);
  const [showGC, setShowGC] = useState(false);

  const handlePanicButton = () => {
    setShowNotes(true);
  };

  const handleCloseNotes = () => { 
    setShowNotes(false);
  };

  const handleGCButton = () => {
    setShowGC(true);
  };

  const handleCloseGC = () => {
    setShowGC(false);
  };

  return (
    <>
      {!showNotes && !showGC ? (
        <div id="main">
          <div className="left">
            <img src="Apr 22, 2025, 04_05_57 PM.png" alt="HearMe logo" />
            <p>HearMe</p>
          </div>
          <div className="right">
            <div id="nav">
              <h4>HOME</h4>
              <h4>ABOUT US</h4>
              <h4>OUR SERVICE</h4>
              <h4>CONTACT</h4>
            </div>
          </div>
          <button className="panic-button" onClick={handlePanicButton}>
            Panic Button
          </button>
          <button className="gc-button" onClick={handleGCButton}>
            Group Chat
          </button>
        </div>
      ) : showNotes ? (
        <NotesApp onClose={handleCloseNotes} />
      ) : (
        <GC onClose={handleCloseGC} />
      )}
        <div className="cards-container">
          <Card id="1" />
          <Card id="2" />
          <Card id="3" />
        </div>
    </>
  );
};

export default App; 