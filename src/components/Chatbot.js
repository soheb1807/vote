import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [intents, setIntents] = useState([]);
    const [userInput, setUserInput] = useState('');
    const messagesEndRef = useRef(null);

    // Fetch intents from the new public endpoint
    useEffect(() => {
        const fetchIntents = async () => {
            try {
                // --- THIS IS THE FIX ---
                // It now uses the new public link instead of the protected admin one.
                const res = await axios.get('/api/public/intents'); 
                // --- END OF FIX ---
                setIntents(res.data);
            } catch (error) {
                console.error("Could not fetch chatbot intents:", error);
            }
        };
        fetchIntents();
    }, []);

    // Add a welcome message when the chatbot is opened
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([{ sender: 'bot', text: 'Hello! How can I help you with the voting process today?' }]);
        }
    }, [isOpen, messages.length]);

    // Auto-scroll to the latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!userInput.trim()) return;

        const newMessages = [...messages, { sender: 'user', text: userInput }];
        setMessages(newMessages);
        setUserInput('');

        const lowerCaseInput = userInput.toLowerCase();
        const matchedIntent = intents.find(intent => lowerCaseInput.includes(intent.keyword.toLowerCase()));

        setTimeout(() => {
            const botResponse = matchedIntent 
                ? matchedIntent.response 
                : "I'm sorry, I don't understand that. You can ask about 'help', 'candidates', or 'how to vote'.";
            setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
        }, 500);
    };

    return (
        <div className="chatbot-container">
            {isOpen && (
                <div className="chatbot-window">
                    <div className="chatbot-header">VeriVote Assistant</div>
                    <div className="chatbot-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`chat-message ${msg.sender === 'bot' ? 'bot-message' : 'user-message'}`}>
                                {msg.text}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                    <form onSubmit={handleSendMessage} className="chatbot-input-form">
                        <input
                            type="text"
                            className="chatbot-input"
                            placeholder="Ask a question..."
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                        />
                        <button type="submit" className="chatbot-send-btn">➔</button>
                    </form>
                </div>
            )}
            <button onClick={() => setIsOpen(!isOpen)} className="chatbot-toggle">
                {isOpen ? '✕' : '💬'}
            </button>
        </div>
    );
};

export default Chatbot;