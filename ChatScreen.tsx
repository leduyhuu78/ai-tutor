
import React, { useState, useRef, useEffect } from 'react';
import { type TutorConfig, type ChatMessage as ChatMessageType } from '../types';
import { generateResponse } from '../services/geminiService';
import ChatMessage from './ChatMessage';
import { SendIcon, ResetIcon, LoadingSpinner } from './icons';

interface ChatScreenProps {
  config: TutorConfig;
  onReset: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ config, onReset }) => {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  useEffect(() => {
    const createWelcomeMessage = () => {
        setIsLoading(true);
        setTimeout(() => {
            setMessages([
                {
                    id: 'welcome',
                    text: `Xin chào, cô/thầy là Trợ lý AI đây. Hôm nay mình sẽ cùng nhau tìm hiểu môn ${config.subject} nhé. Em có câu hỏi nào không?`,
                    sender: 'ai',
                }
            ]);
            setIsLoading(false);
        }, 1000);
    };
    createWelcomeMessage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config]);


  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponseText = await generateResponse(config, [...messages, userMessage], input);
      const aiMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        text: aiResponseText,
        sender: 'ai',
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        text: 'Có lỗi xảy ra, vui lòng thử lại.',
        sender: 'ai',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-lg overflow-hidden">
      <header className="flex items-center justify-between p-4 border-b bg-gray-50">
        <div>
            <h1 className="text-xl font-bold text-blue-600">AI Tutor</h1>
            <p className="text-sm text-gray-500">{config.subject} - {config.grade}</p>
        </div>
        <button
          onClick={onReset}
          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors"
          title="Bắt đầu lại"
        >
          <ResetIcon className="w-5 h-5" />
        </button>
      </header>
      
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && messages[messages.length-1]?.sender === 'user' && (
             <div className="flex items-start gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white flex-shrink-0">
                    <LoadingSpinner className="w-5 h-5 animate-spin" />
                </div>
                <div className="bg-gray-200 rounded-lg p-3 max-w-lg">
                    <p className="text-sm text-gray-500 italic">Trợ lý AI đang suy nghĩ...</p>
                </div>
            </div>
        )}
        <div ref={chatEndRef} />
      </main>

      <footer className="p-4 border-t bg-gray-50">
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Nhập câu hỏi của bạn ở đây..."
            className="flex-1 w-full px-4 py-2 text-sm border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || input.trim() === ''}
            className="p-3 bg-blue-600 text-white rounded-full disabled:bg-blue-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatScreen;
