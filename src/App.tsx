import { useState, useMemo, useEffect } from "react";
import { 
  Search, 
  Copy, 
  Check, 
  Sparkles, 
  Globe, 
  Menu, 
  X, 
  ArrowRight,
  Zap,
  Info,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PROMPTS, CATEGORIES, type Prompt } from "./prompts";
import { improvePrompt } from "./geminiService";

type Language = "ko" | "en";

export default function App() {
  const [lang, setLang] = useState<Language>("ko");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Prompt Improver State
  const [improvementInput, setImprovementInput] = useState("");
  const [improvedResult, setImprovedResult] = useState("");
  const [isImproving, setIsImproving] = useState(false);

  const t = {
    title: { ko: "AI 프롬프트 마스터 100", en: "AI Prompt Master 100" },
    subtitle: { ko: "직무별 최적화 프롬프트 라이브러리 & 생성기", en: "Optimized Prompt Library & Improver" },
    improverTitle: { ko: "프롬프트 강화 도구", en: "Prompt Enhancer" },
    improverPlaceholder: { ko: "여기에 간단한 생각을 적어주세요 (예: 블로그 포스팅 써줘)", en: "Type your simple idea here (e.g., Write a blog post)" },
    improverBtn: { ko: "전문가용으로 강화하기", en: "Enhance to Expert Level" },
    searchPlaceholder: { ko: "프롬프트 검색 (직무, 유형, 내용...)", en: "Search prompts (role, type, content...)" },
    copyAll: { ko: "전체 선택", en: "Select All" },
    categories: { ko: "카테고리", en: "Categories" },
    allPrompts: { ko: "전체 프롬프트", en: "All Prompts" },
    copySuccess: { ko: "복사됨!", en: "Copied!" },
    author: { ko: "피플웨어교육컨설팅 x 노가다헌터", en: "Peopleware Edu x NogadaHunter" }
  };

  const filteredPrompts = useMemo(() => {
    return PROMPTS.filter(p => {
      const matchesSearch = 
        p.content[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.type.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, lang]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleImprove = async () => {
    if (!improvementInput.trim()) return;
    setIsImproving(true);
    try {
      const result = await improvePrompt(improvementInput, lang);
      setImprovedResult(result);
    } catch (error) {
      console.error(error);
      alert("AI Service is temporarily unavailable.");
    } finally {
      setIsImproving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-gray-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
              <Zap className="text-white w-6 h-6 fill-current" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300">
              {t.title[lang]}
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => setLang(lang === "ko" ? "en" : "ko")}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-border hover:bg-brand-card transition-colors text-sm font-medium"
            >
              <Globe className="w-4 h-4" />
              {lang === "ko" ? "English" : "한국어"}
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full space-y-20">
        
        {/* Hero & Prompt Improver Section */}
        <section className="space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-semibold border border-blue-500/20"
            >
              <Sparkles className="w-3 h-3" />
              Next Gen Prompt Engineering
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
            >
              {t.subtitle[lang]}
            </motion.h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-brand-card p-8 rounded-3xl border border-brand-border shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Sparkles className="w-48 h-48 rotate-12" />
            </div>
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3 text-brand-accent">
                <Zap className="w-6 h-6 fill-current" />
                <h3 className="text-2xl font-bold uppercase tracking-wider">{t.improverTitle[lang]}</h3>
              </div>
              
              <div className="flex flex-col gap-4">
                <textarea 
                  value={improvementInput}
                  onChange={(e) => setImprovementInput(e.target.value)}
                  placeholder={t.improverPlaceholder[lang]}
                  className="w-full bg-brand-bg border border-brand-border rounded-2xl p-6 text-xl focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all min-h-[140px] resize-none"
                />
                
                <button 
                  onClick={handleImprove}
                  disabled={isImproving || !improvementInput.trim()}
                  className="bg-brand-primary hover:bg-blue-600 disabled:opacity-50 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 text-xl transition-all shadow-lg active:scale-95"
                >
                  {isImproving ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-6 h-6" />
                    </motion.div>
                  ) : <ArrowRight className="w-6 h-6" />}
                  {t.improverBtn[lang]}
                </button>
              </div>

              <AnimatePresence>
                {improvedResult && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pt-6 border-t border-brand-border space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-400" />
                        AI Enhanced Prompt
                      </span>
                      <button 
                        onClick={() => handleCopy(improvedResult, "improved")}
                        className="text-brand-primary hover:text-blue-300 flex items-center gap-2 text-sm font-bold"
                      >
                        {copiedId === "improved" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copiedId === "improved" ? t.copySuccess[lang] : "Copy Result"}
                      </button>
                    </div>
                    <div className="bg-brand-bg/50 p-6 rounded-xl border border-brand-border font-mono text-lg leading-relaxed text-blue-100 whitespace-pre-wrap">
                      {improvedResult}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </section>

        {/* Library Section */}
        <section id="library" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h3 className="text-3xl font-bold flex items-center gap-3">
              <Menu className="w-8 h-8 text-brand-primary" />
              {t.allPrompts[lang]}
            </h3>
            
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder[lang]}
                className="w-full bg-brand-card border border-brand-border rounded-full py-3 pl-12 pr-6 outline-none focus:ring-2 focus:ring-brand-primary text-base transition-all"
              />
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar">
            <button 
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border ${!selectedCategory ? 'bg-brand-primary border-brand-primary text-white' : 'bg-brand-card border-brand-border text-gray-400 hover:border-gray-500'}`}
            >
              All
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border ${selectedCategory === cat.id ? 'bg-brand-primary border-brand-primary text-white' : 'bg-brand-card border-brand-border text-gray-400 hover:border-gray-500'}`}
              >
                {cat.name[lang]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPrompts.map((prompt) => (
                <motion.div 
                  layout
                  key={prompt.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-brand-card rounded-2xl p-6 border border-brand-border hover:border-blue-500/50 transition-all flex flex-col group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-gray-800 text-gray-400 text-[10px] font-bold px-2 py-0.5 rounded tracking-tighter uppercase">#{prompt.id}</span>
                      <span className="bg-blue-500/10 text-blue-400 text-xs font-bold px-3 py-1 rounded-full border border-blue-500/20">{prompt.role}</span>
                      <span className="bg-amber-500/10 text-amber-500 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/20">{prompt.type}</span>
                    </div>
                    <button 
                      onClick={() => handleCopy(prompt.content[lang], prompt.id)}
                      className={`p-2 rounded-lg transition-all ${copiedId === prompt.id ? 'bg-green-500/20 text-green-400' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                    >
                      {copiedId === prompt.id ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                    </button>
                  </div>
                  
                  <div 
                    onClick={() => handleCopy(prompt.content[lang], prompt.id)}
                    className="flex-grow bg-brand-bg/50 p-5 rounded-xl border border-brand-border/50 text-lg leading-relaxed text-gray-200 cursor-pointer hover:bg-brand-bg group-hover:border-blue-500/30 transition-all"
                  >
                    {prompt.content[lang]}
                  </div>
                  
                  <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[12px] font-bold text-gray-600 uppercase tracking-widest flex items-center gap-1">
                      <Info className="w-3 h-3" />
                      Click content to copy
                    </span>
                    <ChevronRight className="w-4 h-4 text-brand-primary transform translate-x-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <footer className="mt-20 py-20 border-t border-brand-border bg-brand-card/50">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
          <div className="flex justify-center flex-wrap gap-8 text-sm font-bold text-gray-500 uppercase tracking-[0.2em]">
            <span>100+ Professional Prompts</span>
            <span>AI Improved Generator</span>
            <span>Business Optimized</span>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-lg font-bold text-white">{t.title[lang]}</h4>
            <p className="text-gray-400">{t.author[lang]}</p>
          </div>
          
          <p className="text-[12px] text-gray-600 font-mono">
            © 2026 Crafted with ❤️ for AI Enthusiasts
          </p>
        </div>
      </footer>

      {/* Language Switch FAB for Mobile */}
      <button 
        onClick={() => setLang(lang === "ko" ? "en" : "ko")}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-brand-primary text-white rounded-full shadow-2xl flex items-center justify-center z-50 active:scale-90 transition-transform"
      >
        <Globe />
      </button>
    </div>
  );
}
