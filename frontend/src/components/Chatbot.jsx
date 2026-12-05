import React, { useState, useRef, useEffect } from 'react';

const Chatbot = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const [messages, setMessages] = useState([
    { 
      sender: 'ai', 
      text: lang === 'am' 
        ? 'ሰላም! እንኳን ወደ Z Addis Hotel በደህና መጡ! እኔ የሆቴሉ ዲጂታል ረዳት (ሳራ) ነኝ። ስለ ክፍሎቻችን፣ ምግባችን፣ አድራሻችን ወይም የሶሻል ሚዲያ ገፆቻችን ምን ላስረዳዎት?' 
        : 'Hello! Welcome to Z Addis Hotel! I am Sara, your digital assistant. What would you like to know about our rooms, food, location, or social media links?' 
    }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  // ድምፅ የሚያነብበት ፈንክሽን
  const speakText = (text, language) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      // ሊንኮችን (HTML tags) ድምፁ እንዳያነባቸው ማጽዳት
      const cleanText = text.replace(/<[^>]*>?/gm, ''); 

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = language === 'am' ? 'am-ET' : 'en-US';
      utterance.rate = 0.9; 
      utterance.pitch = 1.2; 

      const voices = window.speechSynthesis.getVoices();
      let femaleVoice = voices.find(v => 
        v.lang.includes(language === 'am' ? 'am' : 'en') && 
        (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('woman') || v.name.toLowerCase().includes('samantha') || v.name.toLowerCase().includes('zira'))
      );

      if (!femaleVoice) {
        femaleVoice = voices.find(v => v.lang.includes(language === 'am' ? 'am' : 'en'));
      }
      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }
      window.speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(lang === 'am' ? 'ይቅርታ፣ የእርስዎ ብሮውሰር ድምፅ መቀበልን አይደግፍም።' : 'Sorry, your browser does not support voice input.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'am' ? 'am-ET' : 'en-US'; 
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript); 
    };
    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  // 🤖 ዋናው ከ AI ጋር የሚያገናኘው ኮድ
  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInput('');
    setIsTyping(true);

    try {
      // ጥያቄውን ወደ ባክኤንድ ሰርቨር (Gemini AI) መላክ
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, lang: lang })
      });

      if (response.ok) {
        const data = await response.json();
        const aiResponse = data.answer;
        
        setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
        speakText(aiResponse, lang);
      } else {
        throw new Error('API failed');
      }
    } catch (error) {
      console.error("Chat Error:", error);
      // ሰርቨሩ ቢጠፋ እንኳ የሚሰጥ አማራጭ መልስ (Fallback)
      const fallbackMsg = lang === 'am' 
        ? 'ይቅርታ፣ አሁን ላይ ከዋናው ሰርቨር ጋር መገናኘት አልቻልኩም። እባክዎ በቀጥታ በ 0906 90 90 91 ይደውሉልን።'
        : 'Sorry, I cannot connect to the server right now. Please call us at 0906 90 90 91.';
      
      setMessages(prev => [...prev, { sender: 'ai', text: fallbackMsg }]);
      speakText(fallbackMsg, lang);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '100px', right: '20px', zIndex: 9999 }}>
      
      {isOpen && (
        <div style={{ width: '350px', height: '520px', backgroundColor: '#fff', borderRadius: '15px', boxShadow: '0 10px 40px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', overflow: 'hidden', marginBottom: '15px', border: '1px solid #eee' }}>
          
          <div style={{ backgroundColor: '#e67e22', padding: '15px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.8rem' }}>👩🏽‍💼</span>
              <div>
                <strong style={{ fontSize: '1.1rem', display: 'block' }}>Z Addis AI (Sara)</strong>
                <span style={{ fontSize: '0.8rem', color: '#fff', opacity: 0.9 }}>Online 🟢</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}>✖</button>
          </div>

          <div style={{ flex: 1, padding: '15px', overflowY: 'auto', backgroundColor: '#f9f9f9', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {messages.map((msg, index) => (
              <div key={index} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%', display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
                
                {msg.sender === 'ai' && (
                  <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>👩🏽‍💼</div>
                )}
                
                <div style={{ backgroundColor: msg.sender === 'user' ? '#172033' : '#fff', color: msg.sender === 'user' ? '#fff' : '#2c3e50', padding: '12px 16px', borderRadius: msg.sender === 'user' ? '15px 15px 0 15px' : '15px 15px 15px 0', fontSize: '0.95rem', lineHeight: '1.5', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', position: 'relative' }}>
                  
                  {/* HTML ሊንኮችን በትክክል በሰማያዊ ቀለም ክሊክ እንዲደረጉ አድርጎ ማሳያ */}
                  <span dangerouslySetInnerHTML={{ __html: msg.text }} />
                  
                  {msg.sender === 'ai' && (
                    <button 
                      onClick={() => speakText(msg.text, lang)} 
                      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', position: 'absolute', bottom: '-22px', right: '0', color: '#e67e22' }}
                      title={lang === 'am' ? 'በድምፅ ስማ' : 'Listen'}
                      >
                      🔊
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <div style={{ fontSize: '1.5rem' }}>👩🏽‍💼</div>
                <div style={{ backgroundColor: '#fff', padding: '10px 15px', borderRadius: '15px 15px 15px 0', color: '#7f8c8d', fontSize: '0.9rem', fontStyle: 'italic', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                  {lang === 'am' ? 'እየጻፈች ነው...' : 'Typing...'}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} style={{ display: 'flex', alignItems: 'center', padding: '15px', backgroundColor: '#fff', borderTop: '1px solid #eee' }}>
            <button 
              type="button" 
              onClick={startListening} 
              style={{ 
                background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', marginRight: '10px',
                color: isListening ? '#e74c3c' : '#7f8c8d', 
                animation: isListening ? 'pulse 1.5s infinite' : 'none'
              }}
              title={lang === 'am' ? 'ድምፅዎን ያስገቡ' : 'Speak'}
            >
              🎤
            </button>

            <input 
              type="text" 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              placeholder={isListening ? (lang === 'am' ? 'እየሰማሁ ነው...' : 'Listening...') : (lang === 'am' ? 'ጥያቄዎን ይጻፉ...' : 'Type here...')} 
              style={{ flex: 1, padding: '12px', borderRadius: '25px', border: '1px solid #ddd', outline: 'none', paddingLeft: '15px', fontSize: '0.95rem' }} 
            />
            
            <button type="submit" style={{ marginLeft: '10px', backgroundColor: '#e67e22', color: '#fff', border: 'none', borderRadius: '50%', width: '45px', height: '45px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.2rem', transition: 'background 0.3s' }}>
              ➤
            </button>
          </form>
        </div>
      )}

      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)} 
          style={{ backgroundColor: '#e67e22', color: '#fff', border: 'none', borderRadius: '50%', width: '65px', height: '65px', cursor: 'pointer', boxShadow: '0 5px 20px rgba(230,126,34,0.5)', fontSize: '2.2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', transition: 'transform 0.3s', animation: 'bounce 2s infinite' }}
        >
          🤖
        </button>
      )}
      
      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Chatbot;