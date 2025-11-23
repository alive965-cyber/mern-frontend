import { useState, useRef, useEffect } from 'react';
import API_URL from '../config';

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const newMessages = [...messages, { text: input, sender: "user" }];
        setMessages(newMessages);
        setInput("");
        setIsLoading(true);

        try {
            const res = await fetch(`${API_URL}/api/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: input }),
            });
            const data = await res.json();
            setMessages([...newMessages, { text: data.reply, sender: "bot" }]);
        } catch (error) {
            console.error("Error:", error);
            setMessages([...newMessages, { text: "Sorry, I'm having trouble connecting right now.", sender: "bot" }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        padding: '15px',
                        borderRadius: '50%',
                        background: 'linear-gradient(45deg, #4f46e5, #06b6d4)',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(79, 70, 229, 0.4)',
                        transition: 'transform 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                    💬
                </button>
            )}

            {isOpen && (
                <div style={{
                    width: '350px',
                    height: '500px',
                    background: 'white',
                    borderRadius: '15px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    border: '1px solid rgba(0,0,0,0.1)'
                }}>
                    <div style={{
                        padding: '15px',
                        background: 'linear-gradient(45deg, #4f46e5, #06b6d4)',
                        color: 'white',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <span style={{ fontWeight: '600' }}>Sunny Grove Assistant</span>
                        <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.2rem' }}>×</button>
                    </div>

                    <div style={{ flex: 1, padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', background: '#f8fafc' }}>
                        {messages.length === 0 && (
                            <div style={{ textAlign: 'center', color: '#64748b', marginTop: '20px', fontSize: '0.9rem' }}>
                                👋 Hi! Ask me about rooms, food, or activities.
                            </div>
                        )}
                        {messages.map((msg, index) => (
                            <div key={index} style={{
                                alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                                background: msg.sender === "user" ? "#4f46e5" : "white",
                                color: msg.sender === "user" ? "white" : "#1e293b",
                                padding: '10px 15px',
                                borderRadius: '12px',
                                maxWidth: '80%',
                                boxShadow: msg.sender === "bot" ? '0 2px 5px rgba(0,0,0,0.05)' : 'none',
                                borderBottomRightRadius: msg.sender === "user" ? '2px' : '12px',
                                borderBottomLeftRadius: msg.sender === "bot" ? '2px' : '12px'
                            }}>
                                {msg.text}
                            </div>
                        ))}
                        {isLoading && (
                            <div style={{ alignSelf: 'flex-start', background: 'white', padding: '10px 15px', borderRadius: '12px', borderBottomLeftRadius: '2px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                                <span className="typing-dot">●</span> <span className="typing-dot">●</span> <span className="typing-dot">●</span>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div style={{ padding: '15px', borderTop: '1px solid #eee', display: 'flex', gap: '10px', background: 'white' }}>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                            placeholder="Type a message..."
                            style={{ flex: 1, padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }}
                        />
                        <button onClick={sendMessage} style={{
                            padding: '10px 20px',
                            background: '#4f46e5',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600'
                        }}>Send</button>
                    </div>
                </div>
            )}
            <style>{`
        .typing-dot {
          animation: typing 1.4s infinite ease-in-out both;
          color: #94a3b8;
          font-size: 0.8rem;
        }
        .typing-dot:nth-child(1) { animation-delay: -0.32s; }
        .typing-dot:nth-child(2) { animation-delay: -0.16s; }
        @keyframes typing {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
      `}</style>
        </div>
    );
}