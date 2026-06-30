/* src/components/AI/AIRecordsChat.jsx */
import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { answerQuery } from '../../ai/aiClient';
import { jumpRecordService } from '../../services/jumpRecordService';

const AIRecordsChat = ({ systemType }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const records = await jumpRecordService.getAll(systemType);
      const answer = await answerQuery(input, records);
      const botMsg = { sender: 'bot', text: answer };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const errMsg = { sender: 'bot', text: 'Error fetching response.' };
      setMessages((prev) => [...prev, errMsg]);
    }
    setLoading(false);
  };

  return (
    <div className="hud-card bg-white h-100 border-left-blue p-3 mb-4">
      <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1.05rem' }}>AI Records Chat</h5>
      <small className="text-muted font-sans">Ask questions about jump records</small>
      <div className="mt-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-2 ${msg.sender === 'user' ? 'text-end' : ''}`}>
            <span className={msg.sender === 'user' ? 'bg-primary text-white p-2 rounded d-inline-block' : 'bg-light text-dark p-2 rounded d-inline-block'}>
              {msg.text}
            </span>
          </div>
        ))}
        {loading && (
          <div className="text-muted font-sans mb-2">Thinking...</div>
        )}
      </div>
      <form onSubmit={handleSend} className="mt-3 d-flex gap-2">
        <input
          type="text"
          className="form-control hud-input flex-grow-1"
          placeholder="Ask about jumps..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button type="submit" className="hud-btn hud-btn-filled" disabled={loading} style={{ fontSize: '0.8rem' }}>
          <Send size={14} />
        </button>
      </form>
    </div>
  );
};

export default AIRecordsChat;
