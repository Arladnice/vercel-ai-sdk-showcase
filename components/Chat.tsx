'use client';

import { useChat } from 'ai/react';
import { useRef, useEffect, useState } from 'react';
import ToolResult from './ToolResult';
import styles from './Chat.module.css';

const SUGGESTIONS = [
  { label: '🌤️ Погода в Токио', prompt: 'Какая погода сейчас в Токио?' },
  { label: '📈 NVIDIA акции', prompt: 'Покажи текущую цену акций NVDA' },
  { label: '📊 График популярности ЯП', prompt: 'Создай bar chart: популярность языков программирования. Python 35%, JavaScript 30%, TypeScript 18%, Go 9%, Rust 8%' },
  { label: '🛍️ Книги для разработчика', prompt: 'Найди книги для разработчика' },
  { label: '🌍 Погода в нескольких городах', prompt: 'Сравни погоду в Москве, Лондоне и Нью-Йорке' },
  { label: '💹 Сравни акции', prompt: 'Покажи цены Apple, Google и Tesla' },
];

export default function Chat() {
  const [inputFocused, setInputFocused] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading, setInput } = useChat({
    api: '/api/chat',
    maxSteps: 5,
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSuggestion = (prompt: string) => {
    setInput(prompt);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const isEmpty = messages.length === 0;

  return (
    <div className={styles.container}>
      {/* Messages area */}
      <div className={styles.messages}>
        {isEmpty && (
          <div className={styles.welcome}>
            <div className={styles.welcomeIcon}>✨</div>
            <h2 className={styles.welcomeTitle}>Vercel AI SDK Showcase</h2>
            <p className={styles.welcomeSubtitle}>
              Streaming · Tool Calling · Generative UI
            </p>
            <div className={styles.features}>
              <div className={styles.feature}>
                <span>🌊</span>
                <span>Streaming responses</span>
              </div>
              <div className={styles.feature}>
                <span>🔧</span>
                <span>Tool calling</span>
              </div>
              <div className={styles.feature}>
                <span>⚛️</span>
                <span>Generative UI</span>
              </div>
            </div>
            <div className={styles.suggestions}>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s.label}
                  className={styles.suggestionBtn}
                  onClick={() => handleSuggestion(s.prompt)}
                  id={`suggestion-${s.label.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div key={message.id} className={`${styles.message} ${styles[message.role]}`}>
            <div className={styles.avatar}>
              {message.role === 'user' ? '👤' : '✨'}
            </div>
            <div className={styles.bubble}>
              {/* Text content */}
              {message.content && (
                <div className={styles.text}>{message.content}</div>
              )}

              {/* Tool invocations — generative UI */}
              {message.toolInvocations?.map((invocation) => (
                <div key={invocation.toolCallId} className={styles.toolBlock}>
                  <div className={styles.toolLabel}>
                    <span className={styles.toolDot} />
                    {invocation.toolName}
                    {invocation.state === 'result' && (
                      <span className={styles.toolDone}>✓ done</span>
                    )}
                  </div>
                  <ToolResult
                    toolName={invocation.toolName}
                    result={'result' in invocation ? invocation.result : undefined}
                    state={invocation.state}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className={`${styles.message} ${styles.assistant}`}>
            <div className={styles.avatar}>✨</div>
            <div className={styles.bubble}>
              <div className={styles.thinking}>
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className={styles.inputArea}>
        {!isEmpty && (
          <div className={styles.quickSuggestions}>
            {SUGGESTIONS.slice(0, 3).map((s) => (
              <button
                key={s.label}
                className={styles.quickBtn}
                onClick={() => handleSuggestion(s.prompt)}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={handleSubmit} className={`${styles.form} ${inputFocused ? styles.focused : ''}`}>
          <input
            ref={inputRef}
            id="chat-input"
            className={styles.input}
            value={input}
            onChange={handleInputChange}
            onFocus={() => setInputFocused(true)}
            onBlur={() => setInputFocused(false)}
            placeholder="Спроси про погоду, акции, создай график..."
            disabled={isLoading}
            autoComplete="off"
          />
          <button
            id="chat-submit"
            type="submit"
            className={styles.submit}
            disabled={isLoading || !input.trim()}
          >
            {isLoading ? (
              <span className={styles.submitLoading}>
                <span /><span /><span />
              </span>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </form>
        <p className={styles.hint}>
          Google Gemini 2.0 Flash · Vercel AI SDK · <code>useChat</code> + <code>streamText</code> + <code>tool()</code>
        </p>
      </div>
    </div>
  );
}
