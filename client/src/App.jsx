// client/src/App.jsx
import { useState } from 'react';

function App() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    setLoading(true);
    const res = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: input }),
    });
    const data = await res.json();
    setResponse(data.reply);
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px',display: 'flex', flexDirection: 'column', alignItems: 'center' , justifyContent: 'center'}}>
      <h2>My AI Assistant</h2>
      <div className='input-container' style={{ display: 'flex', gap: '10px' }}>
      <input 
      className='input-box rounded-xl'
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Ask something..." 
      />
      <button onClick={askAI} disabled={loading}>
        {loading ? "Thinking..." : "Send"}
      </button>
      </div>
      <p style={{maxWidth: '40%'}}><strong>AI says:</strong> {response}</p>
    </div>
  );
}

export default App;