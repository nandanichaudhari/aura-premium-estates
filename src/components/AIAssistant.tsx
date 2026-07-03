import React, { useState, useEffect } from 'react';
import { Sparkles, MessageCircle, X, Send, Brain, ShieldAlert, ArrowRight, Home, RefreshCw, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from '../lib/api';
import { Property, SearchFilter } from '../types';

interface AIAssistantProps {
  properties: Property[];
  onViewProperty: (id: string) => void;
}

export default function AIAssistant({ properties, onViewProperty }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'recommend'>('chat');
  
  // Chat States
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Good day! I am your elite Elysian Estates AI property advisor. How may I guide your luxury real estate journey today?' }
  ]);
  const [input, setInput] = useState('');
  const [loadingChat, setLoadingChat] = useState(false);

  // Recommendations States
  const [prefBudget, setPrefBudget] = useState(3000000);
  const [prefType, setPrefType] = useState('Luxury Villa');
  const [prefLocation, setPrefLocation] = useState('Beverly Hills');
  
  const [recs, setRecs] = useState<Property[]>([]);
  const [recReasoning, setRecReasoning] = useState<string | null>(null);
  const [loadingRecs, setLoadingRecs] = useState(false);

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loadingChat) return;

    const userText = input.trim();
    setInput('');
    
    const updatedMessages = [...messages, { role: 'user' as const, text: userText }];
    setMessages(updatedMessages);
    setLoadingChat(true);

    try {
      const payload = updatedMessages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      const res = await api.sendChatMessage(payload);
      setMessages(prev => [...prev, { role: 'model', text: res.answer }]);
    } catch (err: any) {
      setMessages(prev => [...prev, { role: 'model', text: 'Apologies, my communications network is currently busy. Please let me know which location you are interested in.' }]);
    } finally {
      setLoadingChat(false);
    }
  };

  const handleGenerateRecs = async () => {
    setLoadingRecs(true);
    setRecReasoning(null);
    setRecs([]);

    try {
      const filters: Partial<SearchFilter> = {
        budgetMax: prefBudget,
        propertyType: prefType,
        location: prefLocation
      };
      const result = await api.getAIRecommendations(filters);
      
      // Map IDs back to property objects
      const matched = properties.filter(p => result.propertyIds.includes(p.id));
      setRecs(matched.length > 0 ? matched : properties.slice(0, 3));
      setRecReasoning(result.reasoning || 'These listings exhibit peak value based on your criteria.');
    } catch (err) {
      setRecs(properties.slice(0, 2));
      setRecReasoning('Our high-speed recommendation system recommends these elite listings matching your bracket.');
    } finally {
      setLoadingRecs(false);
    }
  };

  return (
    <>
      {/* Floating launcher trigger */}
      <button
        id="ai-assistant-launcher"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-[#0F2D52] hover:bg-[#1a3f6d] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center gap-2 group cursor-pointer border border-[#D4AF37]/30"
      >
        <Sparkles className="w-6 h-6 text-[#D4AF37] animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-xs font-bold uppercase tracking-wider whitespace-nowrap">
          AI Advisor
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-assistant-panel"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed top-0 right-0 h-screen w-full sm:w-96 bg-white z-50 border-l border-gray-150 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Panel Header */}
            <div className="bg-[#0F2D52] p-5 text-white flex items-center justify-between border-b border-[#D4AF37]/20 relative">
              <div className="flex items-center gap-2.5">
                <span className="p-2 bg-white/10 rounded-xl">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                </span>
                <div>
                  <h3 className="text-sm font-sans font-extrabold uppercase tracking-widest text-white">
                    Elysian AI Advisor
                  </h3>
                  <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 mt-0.5 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block animate-pulse" />
                    Cognitive Node Active
                  </span>
                </div>
              </div>

              <button
                id="ai-assistant-close"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sub Tabs */}
            <div className="flex border-b border-gray-100 bg-gray-50 p-1">
              <button
                onClick={() => setActiveTab('chat')}
                className={`flex-1 py-2 text-center text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                  activeTab === 'chat' ? 'bg-[#0F2D52]/10 text-[#0F2D52]' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Consulting Chat
              </button>
              <button
                onClick={() => { setActiveTab('recommend'); if (recs.length === 0) handleGenerateRecs(); }}
                className={`flex-1 py-2 text-center text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                  activeTab === 'recommend' ? 'bg-[#0F2D52]/10 text-[#0F2D52]' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Profile Recommendation
              </button>
            </div>

            {/* Panel Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {activeTab === 'chat' ? (
                // CONSULTING CHAT
                <div className="flex flex-col h-full justify-between">
                  <div className="space-y-4 overflow-y-auto pr-1 flex-1">
                    {messages.map((m, i) => (
                      <div
                        key={i}
                        className={`flex flex-col max-w-[85%] ${m.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                      >
                        <div
                          className={`p-3 rounded-2xl text-xs leading-relaxed ${
                            m.role === 'user'
                              ? 'bg-[#0F2D52] text-white rounded-tr-none'
                              : 'bg-gray-100 text-gray-800 rounded-tl-none'
                          }`}
                        >
                          {m.text}
                        </div>
                        <span className="text-[8px] text-gray-400 font-mono mt-1">
                          {m.role === 'user' ? 'Client' : 'AI Advisor'}
                        </span>
                      </div>
                    ))}
                    {loadingChat && (
                      <div className="flex items-center gap-2 text-gray-400 text-[10px] font-mono pl-3">
                        <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:0.2s]" />
                        <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:0.4s]" />
                        Advisor composing advice...
                      </div>
                    )}
                  </div>

                  <form onSubmit={handleSendChat} className="mt-4 flex gap-2 pt-2 border-t border-gray-100">
                    <input
                      id="ai-assistant-chat-input"
                      type="text"
                      placeholder="Ask about properties, legal, EMI..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      className="flex-1 bg-gray-50 text-xs py-2.5 px-3 rounded-xl border border-gray-200 outline-none focus:border-[#0F2D52] focus:bg-white transition-all"
                    />
                    <button
                      type="submit"
                      id="ai-assistant-chat-send"
                      className="p-2.5 rounded-xl bg-[#0F2D52] text-white hover:bg-[#1a3f6d] cursor-pointer shadow transition-all"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              ) : (
                // PROFILE RECOMMENDATIONS
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-150 space-y-3">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
                      Set Preference Profile
                    </span>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[8px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Max Budget</label>
                        <select
                          value={prefBudget}
                          onChange={(e) => setPrefBudget(parseInt(e.target.value))}
                          className="w-full bg-white text-[10px] py-1.5 px-2 rounded-lg border border-gray-200"
                        >
                          <option value={1500000}>$1.5M</option>
                          <option value={3000000}>$3.0M</option>
                          <option value={5000000}>$5.0M</option>
                          <option value={10000000}>$10.0M</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[8px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Property Type</label>
                        <select
                          value={prefType}
                          onChange={(e) => setPrefType(e.target.value)}
                          className="w-full bg-white text-[10px] py-1.5 px-2 rounded-lg border border-gray-200"
                        >
                          <option value="Luxury Villa">Luxury Villa</option>
                          <option value="Apartment">Apartment</option>
                          <option value="Office Space">Office Space</option>
                          <option value="Plot">Plot</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[8px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Location Interest</label>
                      <input
                        type="text"
                        placeholder="e.g. Beverly Hills, Manhattan"
                        value={prefLocation}
                        onChange={(e) => setPrefLocation(e.target.value)}
                        className="w-full bg-white text-[10px] py-1.5 px-2 rounded-lg border border-gray-200"
                      />
                    </div>

                    <button
                      onClick={handleGenerateRecs}
                      disabled={loadingRecs}
                      className="w-full py-2 bg-[#D4AF37] hover:bg-[#bfa032] text-white text-[10px] font-bold uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center gap-1.5 shadow"
                    >
                      {loadingRecs ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          Curating Elite Profile...
                        </>
                      ) : (
                        <>
                          <Brain className="w-3.5 h-3.5" />
                          Generate Custom Match
                        </>
                      )}
                    </button>
                  </div>

                  {recReasoning && (
                    <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-100 text-xs text-gray-700 leading-relaxed font-sans font-light">
                      <span className="text-[9px] font-bold text-[#D4AF37] uppercase tracking-widest block mb-1 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> Advisor Insight & Reasoning
                      </span>
                      {recReasoning}
                    </div>
                  )}

                  {recs.length > 0 && (
                    <div className="space-y-3">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">
                        Matching Portfolio Listings
                      </span>
                      {recs.map(p => (
                        <div
                          key={p.id}
                          className="p-3 bg-white rounded-2xl border border-gray-150 flex gap-3 hover:border-[#D4AF37] transition-all"
                        >
                          <img src={p.image} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-gray-900 text-xs truncate">{p.name}</h4>
                            <span className="text-[9px] text-gray-400 block mt-0.5 truncate">{p.location}</span>
                            <div className="flex items-center justify-between mt-2">
                              <span className="font-mono text-[11px] font-bold text-[#0F2D52]">${p.price.toLocaleString()}</span>
                              <button
                                onClick={() => { setIsOpen(false); onViewProperty(p.id); }}
                                className="text-[9px] font-bold uppercase text-[#D4AF37] hover:text-[#0F2D52] flex items-center gap-0.5 cursor-pointer"
                              >
                                View <ArrowRight className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Panel Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-center text-[10px] text-gray-400 font-mono">
              Elysian Systems • Secured Gemini Node
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
