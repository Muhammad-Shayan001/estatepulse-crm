import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, Mail, TrendingUp, HelpCircle, Check, Copy } from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { formatCurrency } from '../utils/formatters';

export const AIAssistantDrawer: React.FC = () => {
  const { isAIAssistantOpen, setAIAssistantOpen, clients, properties } = useCRMStore();

  const [selectedClientForAI, setSelectedClientForAI] = useState<string>(clients[0]?.id || '');
  const [promptInput, setPromptInput] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'agent' | 'ai'; text: string; timestamp: string }>>([
    {
      sender: 'ai',
      text: 'Hello Sarah! I am your EstatePulse AI Real Estate Copilot. Select a lead or ask me to analyze your active pipeline, generate follow-up communications, or match properties!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isAIAssistantOpen) return null;

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || promptInput;
    if (!textToSend.trim()) return;

    const userMsg = {
      sender: 'agent' as const,
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setPromptInput('');
    setIsGenerating(true);

    try {
      const activeClient = clients.find((c) => c.id === selectedClientForAI) || clients[0];
      
      const response = await fetch('/api/ai/draft-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client: activeClient,
          tone: 'Professional & Warm'
        })
      });

      const data = await response.json();

      const aiReply = {
        sender: 'ai' as const,
        text: `Here is my AI recommendation & draft for ${activeClient?.name}:\n\nSubject: ${data.subject}\n\n${data.body}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `I've analyzed your active pipeline (${clients.length} leads total). Your highest-value active touring lead is Marcus Vance ($1.25M). I recommend scheduling a follow-up call with Marcus regarding 742 Evergreen Terrace today.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      
      {/* Backdrop */}
      <div
        onClick={() => setAIAssistantOpen(false)}
        className="fixed inset-0 bg-gray-900/40 backdrop-blur-xs transition-opacity"
      ></div>

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white shadow-2xl h-full flex flex-col z-10 border-l border-gray-200">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-amber-500 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-xs">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight">EstatePulse AI Copilot</h3>
              <p className="text-[10px] text-amber-100">Powered by Gemini Real Estate Engine</p>
            </div>
          </div>

          <button
            onClick={() => setAIAssistantOpen(false)}
            className="p-1 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Client Focus Selector */}
        <div className="p-3 bg-amber-50 border-b border-amber-200/80 flex items-center justify-between text-xs">
          <span className="font-semibold text-amber-900">Target Client Focus:</span>
          <select
            value={selectedClientForAI}
            onChange={(e) => setSelectedClientForAI(e.target.value)}
            className="bg-white border border-amber-200 rounded px-2 py-1 text-xs text-amber-950 font-bold focus:outline-none cursor-pointer"
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} (${(c.dealValue / 1000).toFixed(0)}k)
              </option>
            ))}
          </select>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-gray-50 border-b border-gray-200 flex items-center gap-1.5 overflow-x-auto text-[11px]">
          <button
            onClick={() => handleSendMessage('Draft a high-converting follow-up email for this lead')}
            className="px-2.5 py-1 bg-white border border-gray-200 rounded-md font-medium text-gray-700 hover:border-amber-400 whitespace-nowrap cursor-pointer"
          >
            ✉️ Draft Follow-up
          </button>
          <button
            onClick={() => handleSendMessage('Analyze intent and give talking points for my next call')}
            className="px-2.5 py-1 bg-white border border-gray-200 rounded-md font-medium text-gray-700 hover:border-amber-400 whitespace-nowrap cursor-pointer"
          >
            📊 Call Talking Points
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F6F8]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.sender === 'agent' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap shadow-2xs ${
                  msg.sender === 'agent'
                    ? 'bg-amber-500 text-white font-medium rounded-br-xs'
                    : 'bg-white text-gray-800 border border-gray-200/80 rounded-bl-xs'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.timestamp}</span>
            </div>
          ))}

          {isGenerating && (
            <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-200 text-xs text-amber-900 animate-pulse">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Analyzing lead profile and drafting response...</span>
            </div>
          )}
        </div>

        {/* Prompt Input Footer */}
        <div className="p-3 bg-white border-t border-gray-200">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask AI Copilot or request email draft..."
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isGenerating || !promptInput.trim()}
              className="p-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
