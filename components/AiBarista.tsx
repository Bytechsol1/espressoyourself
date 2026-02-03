import React, { useState } from 'react';
import { Sparkles, Send, Coffee } from 'lucide-react';
import { getCoffeeRecommendation } from '../services/geminiService';

const AiBarista: React.FC = () => {
  const [input, setInput] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setRecommendation('');
    
    try {
      const result = await getCoffeeRecommendation(input);
      setRecommendation(result);
    } catch (error) {
      setRecommendation("I'm having a little trouble thinking right now. Try our Latte!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Chat Box */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-coffee-100 overflow-hidden animate-fade-in-up">
          <div className="bg-coffee-700 p-4 flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Sparkles className="w-5 h-5 text-yellow-300" />
            </div>
            <div>
              <h3 className="text-white font-bold">AI Barista</h3>
              <p className="text-coffee-100 text-xs">Ask me for a recommendation!</p>
            </div>
          </div>
          
          <div className="p-4 h-64 overflow-y-auto bg-stone-50 flex flex-col gap-3">
            <div className="bg-white p-3 rounded-tr-xl rounded-bl-xl rounded-br-xl shadow-sm self-start max-w-[90%] border border-stone-100 text-sm text-stone-700">
              👋 Hi! Not sure what to order? Tell me what flavors you like (e.g., sweet, strong, cold, fruity), and I'll pick something for you!
            </div>
            
            {recommendation && (
              <div className="bg-coffee-50 p-3 rounded-tr-xl rounded-bl-xl rounded-br-xl shadow-sm self-start max-w-[90%] border border-coffee-100 text-sm text-coffee-900">
                {recommendation}
              </div>
            )}
            
            {loading && (
              <div className="self-start text-stone-400 text-xs animate-pulse pl-2">
                Brewing a thought...
              </div>
            )}
          </div>

          <form onSubmit={handleAsk} className="p-3 bg-white border-t border-stone-100 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="I want something warm and sweet..."
              className="flex-1 text-sm px-3 py-2 bg-stone-50 border border-stone-200 rounded-full focus:outline-none focus:border-coffee-500 focus:ring-1 focus:ring-coffee-500 transition-all"
            />
            <button 
              type="submit" 
              disabled={loading || !input.trim()}
              className="bg-coffee-600 hover:bg-coffee-700 disabled:bg-stone-300 text-white p-2 rounded-full transition-colors shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 bg-coffee-800 hover:bg-coffee-900 text-white px-5 py-4 rounded-full shadow-xl transition-all hover:scale-105"
      >
        <span className="font-medium hidden sm:block">{isOpen ? 'Close' : 'Ask AI Barista'}</span>
        {isOpen ? <Sparkles className="w-6 h-6" /> : <Coffee className="w-6 h-6" />}
      </button>
    </div>
  );
};

export default AiBarista;
