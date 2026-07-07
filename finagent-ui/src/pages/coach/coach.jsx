import { useEffect, useRef, useState } from 'react';
import { Sparkles, Send } from 'lucide-react';
import { getChatHistory, askCoach } from '../../services/financeservice';
import './coach.css';


const PROMPTS = [
  'How am I doing against my savings goal?',
  'Where can I cut back this month?',
  'What happens if my rent goes up 10%?',
];

function Coach() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    getChatHistory().then(setMessages);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  async function sendMessage(text) {
    if (!text.trim()) return;
    const userMsg = { id: `u${Date.now()}`, role: 'user', text };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setThinking(true);
    try {
      const reply = await askCoach(text);
      setMessages((m) => [...m, reply]);
    } finally {
      setThinking(false);
    }
  }

  return (
    <div className="coach">
      <div className="coach__header">
        <h1>AI financial coach</h1>
        <p>Ask questions, get insights, and understand recommendations in plain language.</p>
      </div>

      <div className="coach__window">
        <div className="coach__messages">
          {messages.map((m) => (
            <div key={m.id} className={`coach__bubble coach__bubble--${m.role}`}>
              {m.role === 'assistant' && <Sparkles size={14} className="coach__bubble-icon" />}
              <div className="coach__markdown">

                {
                  m.text
                    .split("\n")
                    .map((line, index) => {


                      // heading
                      if (line.startsWith("**") && line.endsWith("**")) {

                        return (
                          <h3 key={index}>
                            {line.replaceAll("**", "")}
                          </h3>
                        );

                      }


                      // bullet points
                      if (line.startsWith("-")) {

                        return (

                          <li key={index}>

                            {line.substring(1)}

                          </li>

                        );

                      }


                      // normal text
                      return (

                        <p key={index}>

                          {
                            line
                              .replaceAll("**", "")
                          }

                        </p>

                      );


                    })
                }

              </div>
            </div>
          ))}
          {thinking && (
            <div className="coach__bubble coach__bubble--assistant coach__bubble--thinking">
              <Sparkles size={14} className="coach__bubble-icon" />
              <span className="coach__typing">
                <i /> <i /> <i />
              </span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {messages.length <= 1 && (
          <div className="coach__prompts">
            {PROMPTS.map((p) => (
              <button key={p} type="button" onClick={() => sendMessage(p)}>
                {p}
              </button>
            ))}
          </div>
        )}

        <form
          className="coach__input-row"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
        >
          <input
            className="coach__input"
            placeholder="Ask your coach anything about your finances..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="coach__send" aria-label="Send message">
            <Send size={17} />
          </button>
        </form>
      </div>
    </div>
  );
}

export default Coach;
