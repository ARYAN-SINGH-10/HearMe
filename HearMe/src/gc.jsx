import React, { useState, useEffect, useRef } from 'react';
import './style.css';

const GC = ({ onClose }) => {
  const [channels, setChannels] = useState([
    { id: 1, name: 'General', type: 'public', members: 12, unread: 0, lastMessage: 'Welcome to General!' },
    { id: 2, name: 'Support', type: 'public', members: 8, unread: 0, lastMessage: 'How can we help?' },
    { id: 3, name: 'Development', type: 'private', members: 5, unread: 0, lastMessage: 'Latest updates' },
    { id: 4, name: 'Design', type: 'private', members: 4, unread: 0, lastMessage: 'New designs ready' },
  ]);
   
  const [activeChannel, setActiveChannel] = useState(null);
  const [messages, setMessages] = useState({});
  const [newMessage, setNewMessage] = useState('');
  const [userName, setUserName] = useState('Anonymous' + Math.floor(Math.random() * 1000));
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const initialMessages = {};
    channels.forEach(channel => {
      initialMessages[channel.id] = [
        {
          id: 1,
          user: 'System',
          text: `Welcome to ${channel.name} channel!`,
          timestamp: new Date().toISOString(),
          avatar: '👋'
        }
      ];
    });
    setMessages(initialMessages);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeChannel]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = () => {
    if (newMessage.trim() && activeChannel) {
      const message = {
        id: Date.now(),
        user: userName,
        text: newMessage,
        timestamp: new Date().toISOString(),
        avatar: '👤'
      };

      setMessages(prev => ({
        ...prev,
        [activeChannel]: [...(prev[activeChannel] || []), message]
      }));

      // Update last message in channels
      setChannels(prev => prev.map(channel => 
        channel.id === activeChannel 
          ? { ...channel, lastMessage: newMessage }
          : channel
      ));

      setNewMessage('');
      setIsTyping(false);
    }
  };

  const handleDeleteMessage = (messageId) => {
    if (activeChannel) {
      setMessages(prev => ({
        ...prev,
        [activeChannel]: prev[activeChannel].filter(msg => msg.id !== messageId)
      }));
    }
  };

  const handleChannelSelect = (channelId) => {
    setActiveChannel(channelId);
    setChannels(prev => prev.map(channel => 
      channel.id === channelId ? { ...channel, unread: 0 } : channel
    ));
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="gc-app">
      <div className="gc-header">
        <div className="header-content">
          <h2>Group Chat</h2>
          <div className="user-info">
            <span className="user-avatar">👤</span>
            <span className="user-name">{userName}</span>
          </div>
        </div>
        <button className="close-button" onClick={onClose} title="Close chat">×</button>
      </div>

      <div className="gc-container">
        <div className="channels-sidebar">
          <div className="sidebar-header">
            <h3>Chats</h3>
            <button className="new-channel-button" title="New Chat">+</button>
          </div>
          <div className="channels-list">
            {channels.map(channel => (
              <div
                key={channel.id}
                className={`channel-item ${activeChannel === channel.id ? 'active' : ''}`}
                onClick={() => handleChannelSelect(channel.id)}
              >
                <div className="channel-avatar">{channel.type === 'private' ? '🔒' : '💬'}</div>
                <div className="channel-content">
                  <div className="channel-info">
                    <span className="channel-name">{channel.name}</span>
                    {channel.unread > 0 && (
                      <span className="unread-count">{channel.unread}</span>
                    )}
                  </div>
                  <div className="channel-meta">
                    <span className="last-message">{channel.lastMessage}</span>
                    <span className="member-count">{channel.members} members</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chat-container">
          {activeChannel ? (
            <>
              <div className="chat-header">
                <div className="channel-title">
                  {channels.find(c => c.id === activeChannel)?.name}
                  <span className="channel-status">
                    {channels.find(c => c.id === activeChannel)?.members} members
                  </span>
                </div>
              </div>
              <div className="messages-container">
                {messages[activeChannel]?.map((message, index) => {
                  const showDate = index === 0 || 
                    formatDate(message.timestamp) !== formatDate(messages[activeChannel][index - 1].timestamp);
                  
                  return (
                    <div key={message.id}>
                      {showDate && (
                        <div className="date-divider">
                          <span>{formatDate(message.timestamp)}</span>
                        </div>
                      )}
                      <div className={`message ${message.user === userName ? 'own-message' : ''}`}>
                        <div className="message-avatar">{message.avatar}</div>
                        <div className="message-content">
                          <div className="message-header">
                            <span className="message-user">{message.user}</span>
                            <span className="message-time">{formatTime(message.timestamp)}</span>
                          </div>
                          <p className="message-text">{message.text}</p>
                        </div>
                        {message.user === userName && (
                          <button 
                            className="delete-message-button"
                            onClick={() => handleDeleteMessage(message.id)}
                            title="Delete message"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
              <div className="message-input">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => {
                    setNewMessage(e.target.value);
                    setIsTyping(true);
                  }}
                  onBlur={() => setIsTyping(false)}
                  placeholder="Type a message..."
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="send-button"
                >
                  Send
                </button>
              </div>
            </>
          ) : (
            <div className="no-channel-selected">
              <div className="welcome-message">
                <h3>Welcome to Group Chat</h3>
                <p>Select a chat to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GC;