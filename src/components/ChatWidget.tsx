import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, MessageSquare, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property, Agent } from '../types';
import { api, getStoredUser } from '../lib/api';

interface ChatWidgetProps {
  property: Property;
  agent: Agent;
}

interface ChatMessage {
  id: string;
  propertyId: string;
  sessionId: string;
  agentId: string;
  senderId: string;
  senderName: string;
  senderRole: 'customer' | 'agent';
  text: string;
  timestamp: string;
}

export default function ChatWidget({ property, agent }: ChatWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const socketRef = useRef<WebSocket | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Get or create unique guest session ID
  const [sessionId] = useState<string>(() => {
    const user = getStoredUser();
    if (user?.id) return user.id;
    
    let localId = localStorage.getItem('elysian_chat_session_id');
    if (!localId) {
      localId = `guest-${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem('elysian_chat_session_id', localId);
    }
    return localId;
  });

  const [userName] = useState<string>(() => {
    const user = getStoredUser();
    return user?.name || 'Guest Explorer';
  });

  // Load chat history via REST API first
  useEffect(() => {
    async function loadHistory() {
      try {
        const history = await api.getChatHistory(property.id, sessionId);
        if (history && history.length > 0) {
          setMessages(history);
        } else {
          // Add a welcoming default message from the specific agent
          setMessages([
            {
              id: 'welcome',
              propertyId: property.id,
              sessionId,
              agentId: agent.id,
              senderId: `agent-${agent.id}`,
              senderName: agent.name,
              senderRole: 'agent',
              text: `Hello! I am ${agent.name}, the assigned agent for "${property.name}". I'm online and ready to answer any questions about the amenities, prices, or scheduling a private site tour. How can I help you today?`,
              timestamp: new Date().toISOString()
            }
          ]);
        }
      } catch (err) {
        console.warn('Failed to fetch chat history over REST:', err);
      }
    }
    loadHistory();
  }, [property.id, sessionId, agent.id, agent.name, property.name]);

  // Handle WebSocket Connection
  useEffect(() => {
    let reconnectTimeout: any;
    
    function connect() {
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${protocol}//${window.location.host}`;
        const ws = new WebSocket(wsUrl);
        socketRef.current = ws;

        ws.onopen = () => {
          setIsConnected(true);
          setError(null);
          ws.send(JSON.stringify({
            type: 'join',
            propertyId: property.id,
            sessionId
          }));
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === 'history') {
              if (data.messages && data.messages.length > 0) {
                setMessages(data.messages);
              }
            } else if (data.type === 'message') {
              const msg: ChatMessage = data.message;
              
              if (msg.senderRole === 'agent') {
                setIsTyping(false);
              }
              
              setMessages(prev => {
                if (prev.some(m => m.id === msg.id)) return prev;
                return [...prev, msg];
              });
            }
          } catch (e) {
            console.error('Failed to parse socket message:', e);
          }
        };

        ws.onerror = (err) => {
          console.error('WebSocket connection error:', err);
          setIsConnected(false);
        };

        ws.onclose = () => {
          setIsConnected(false);
          reconnectTimeout = setTimeout(connect, 3000);
        };
      } catch (e) {
        console.error('Failed to initialize WebSocket:', e);
        setIsConnected(false);
      }
    }

    connect();

    return () => {
      clearTimeout(reconnectTimeout);
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [property.id, sessionId]);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const payload = {
      propertyId: property.id,
      sessionId,
      agentId: agent.id,
      senderId: sessionId,
      senderName: userName,
      senderRole: 'customer' as const,
      text: textToSend
    };

    const tempId = `temp-${Date.now()}`;
    const optMessage: ChatMessage = {
      id: tempId,
      ...payload,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, optMessage]);
    setInputText('');
    setIsTyping(true);

    let sentSuccessfully = false;
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      try {
        socketRef.current.send(JSON.stringify({
          type: 'message',
          ...payload
        }));
        sentSuccessfully = true;
      } catch (err) {
        console.warn('Socket send failed, falling back to REST:', err);
      }
    }

    if (!sentSuccessfully) {
      try {
        const savedMsg = await api.sendChatMessageREST(payload);
        setMessages(prev => prev.map(m => m.id === tempId ? savedMsg : m));
      } catch (err: any) {
        setError('Connection interrupted. Retrying live chat...');
        setIsTyping(false);
      }
    }
  };

  const quickPrompts = [
    "Is the price negotiable?",
    "Schedule a private site tour",
    "What are the possession dates?",
    "Send high-res floor plans"
  ];

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  return (
    <div id="chat-widget-container" className="flex flex-col bg-slate-50 border border-gray-100/80 rounded-2xl overflow-hidden shadow-inner h-[400px]">
      {/* Widget Header presence banner */}
      <div className="bg-[#0F2D52] text-white px-4 py-3 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2">
          <div className="relative">
            <img src={agent.image} alt={agent.name} className="w-8 h-8 rounded-full object-cover border border-[#D4AF37]/50" />
            <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-[#0F2D52] ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-ping'}`} />
          </div>
          <div>
            <h5 className="text-[11px] font-bold tracking-wide uppercase">{agent.name}</h5>
            <span className="text-[9px] text-[#D4AF37] font-semibold tracking-wider uppercase block">
              {isConnected ? '● Connected Live' : '● Connecting REST fallback'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
          <span className="text-[9px] uppercase font-bold tracking-widest text-gray-200">AURA PROPELECT</span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3.5 flex flex-col">
        {messages.map((msg) => {
          const isMe = msg.senderRole === 'customer';
          return (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}
            >
              <div className={`text-[9px] font-semibold text-gray-400 mb-1 px-1`}>
                {isMe ? 'You' : msg.senderName}
              </div>
              <div
                className={`px-3 py-2 text-xs rounded-2xl shadow-sm leading-relaxed whitespace-pre-line ${
                  isMe
                    ? 'bg-[#0F2D52] text-white rounded-tr-none'
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
              <div className="text-[8px] text-gray-400 font-semibold px-1.5 mt-0.5">
                {formatTime(msg.timestamp)}
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="self-start flex flex-col items-start max-w-[80%]">
            <div className="text-[9px] font-semibold text-gray-400 mb-1 px-1">
              {agent.name}
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none px-4 py-2 text-xs text-gray-400 font-medium flex gap-1 items-center shadow-sm">
              <span className="animate-bounce">●</span>
              <span className="animate-bounce [animation-delay:0.2s]">●</span>
              <span className="animate-bounce [animation-delay:0.4s]">●</span>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Quick query chips */}
      {messages.length <= 2 && (
        <div className="px-3 py-1.5 bg-gray-50/50 border-t border-gray-100 overflow-x-auto flex gap-1.5 scrollbar-none shrink-0">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 bg-white border border-gray-150 hover:border-[#D4AF37] hover:text-[#0F2D52] text-gray-600 text-[10px] font-semibold rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Message Input Box */}
      <div className="p-2.5 bg-white border-t border-gray-150 flex gap-2 items-center shrink-0">
        <input
          id="chat-message-input"
          type="text"
          placeholder="Ask something about this estate..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSendMessage(inputText);
          }}
          className="flex-1 bg-gray-50 text-xs py-2 px-3 rounded-xl border border-gray-250 focus:border-[#0F2D52] focus:ring-1 focus:ring-[#0F2D52] outline-none transition-all"
        />
        <button
          id="chat-message-send-btn"
          onClick={() => handleSendMessage(inputText)}
          className="p-2 bg-[#D4AF37] hover:bg-[#c29e2e] text-white rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
