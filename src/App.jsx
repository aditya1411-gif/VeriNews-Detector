import React, { useState } from 'react';
import { ShieldCheck, Link as LinkIcon, FileText, BrainCircuit, Activity, TextCursorInput, GitCompareArrows, FileCheck2, Cpu, Fingerprint, ShieldAlert, Code2, BookOpen, Mail, Layers, Target, Files, Heart, ScanLine } from 'lucide-react';
import ParticleNewspaper from './components/ParticleNewspaper';

function App() {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisDone, setAnalysisDone] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [inputVal, setInputVal] = useState('');

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) {
      alert("Please enter some text or drop a URL to analyze.");
      return;
    }

    setAnalyzing(true);
    
    const steps = [
      "AI is scanning for inconsistencies...",
      "Cross-referencing 26,000+ articles...",
      "Detecting emotional manipulation...",
      "Evaluating logical coherence...",
      "Generating explainable verdict..."
    ];
    
    let stepIndex = 0;
    setLoadingText(steps[stepIndex]);
    
    const textInterval = setInterval(() => {
      stepIndex++;
      if (stepIndex < steps.length) {
        setLoadingText(steps[stepIndex]);
      }
    }, 600);

    // Simulate Network Delay / API Call Complete
    setTimeout(() => {
      clearInterval(textInterval);
      setAnalyzing(false);
      setAnalysisDone(true);
      setInputVal('');
      
      // Scroll to dashboard
      setTimeout(() => {
        document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);

    }, 3800);
  };

  return (
    <div className="min-h-screen relative flex flex-col font-sans bg-black">
      
      {/* Navbar - Kept subtle to let the Hero shine */}
      <nav className="fixed w-full z-50 glass border-b border-white/5 top-0 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-white" />
              <span className="font-black text-xl md:text-2xl tracking-tight text-white uppercase">VeriNews <span className="text-gray-500">AI</span></span>
            </div>
            
            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-400 hover:text-white transition-colors py-2 text-sm font-bold uppercase tracking-wider">Home</a>
              <a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors py-2 text-sm font-bold uppercase tracking-wider">How It Works</a>
              <a href="#features" className="text-gray-400 hover:text-white transition-colors py-2 text-sm font-bold uppercase tracking-wider">Features</a>
              <a href="#dataset" className="text-gray-400 hover:text-white transition-colors py-2 text-sm font-bold uppercase tracking-wider">Dataset</a>
              <a href="#team" className="text-gray-400 hover:text-white transition-colors py-2 text-sm font-bold uppercase tracking-wider">Team</a>
            </div>
            
            {/* CTA */}
            <div>
              <a href="#analyze-section" className="bg-white hover:bg-gray-200 text-black px-6 py-2 rounded-none font-bold uppercase tracking-widest transition-all text-xs md:text-sm">
                Verify News Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        
        {/* HUGE OPENING: The user's exact Interactive Component taking the top stage */}
        <section className="w-full">
            <ParticleNewspaper />
        </section>

        {/* Action Panel immediately below the opening */}
        <section id="analyze-section" className="relative py-20 px-4">
          {/* Abstract glows */}
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none"></div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6">
              Unmask the Truth
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-mono mb-12 max-w-2xl mx-auto">
              {'>'} Input source material. Initializing NLP context parsing. Connect to global LLM fact-checking arrays.
            </p>

            {/* Input Action Box */}
            <div className="bg-white/[0.02] p-2 md:p-3 rounded-none border border-white/20 shadow-2xl transition-all focus-within:border-white/50">
              <form onSubmit={handleAnalyze} className="relative h-full flex flex-col bg-black">
                <textarea 
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  rows="4" 
                  className="w-full bg-transparent text-white placeholder-gray-600 border-none outline-none resize-none p-6 text-lg font-mono focus:ring-0"
                  placeholder="[PASTE TEXT OR URL TO ANALYZE]"
                ></textarea>
                
                <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-3 gap-4">
                  <div className="flex gap-4 text-gray-500 w-full md:w-auto font-mono text-sm uppercase">
                    <button type="button" className="hover:text-white transition-colors flex items-center gap-2 px-2"><LinkIcon className="w-4 h-4" /> URL</button>
                    <button type="button" className="hover:text-white transition-colors flex items-center gap-2 px-2"><FileText className="w-4 h-4" /> Document</button>
                  </div>
                  <button type="submit" disabled={analyzing} className="bg-white w-full md:w-auto hover:bg-gray-300 disabled:opacity-50 text-black px-8 py-3 font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3">
                    {analyzing ? 'Processing...' : 'Run Scan'} <ScanLine className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Dashboard Results (Appears after parsing) */}
        {analysisDone && (
          <section id="dashboard" className="py-20 relative bg-darker border-y border-white/10 transition-all duration-1000 ease-in-out opacity-100 animate-in fade-in slide-in-from-bottom-10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-4 mb-12">
                  <div className="w-12 h-1 bg-primary"></div>
                  <h2 className="text-3xl md:text-4xl font-black uppercase tracking-widest">Why the AI flagged this</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Verdict & Score */}
                  <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-12 bg-black border border-white/10 shadow-2xl relative overflow-hidden">
                    {/* Scanline inside result */}
                    <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(239,68,68,0.1)_1px,transparent_1px)] bg-[length:100%_4px]" />
                    
                    <div className="relative z-10 inline-block px-8 py-4 border-4 border-red-500 text-red-500 font-black text-2xl md:text-3xl tracking-[0.1em] uppercase mb-10 shadow-[0_0_50px_rgba(239,68,68,0.2)]">
                      ✗ LIKELY MISINFORMATION
                    </div>
                    
                    <div className="relative w-64 h-64 z-10">
                      <svg viewBox="0 0 36 36" className="circular-chart transform -rotate-90 w-full h-full">
                        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" stroke="rgba(255,255,255,0.05)" />
                        <path className="circle" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" stroke="#ef4444" strokeDasharray="94, 100" />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-6xl font-black text-white">94%</span>
                        <span className="text-[10px] text-red-500 font-mono mt-2 uppercase tracking-widest">Confidence Score</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* AI Reasoning Breakdown */}
                  <div className="lg:col-span-7 flex flex-col justify-center gap-6">
                      <ReasoningPoint 
                        icon={<FileCheck2 className="w-8 h-8 text-white" />}
                        title="Factual Consistency"
                        desc="Claims in this article contradict verified data from known credible sources."
                      />
                      <ReasoningPoint 
                        icon={<Heart className="w-8 h-8 text-white" />}
                        title="Sentiment Analysis"
                        desc="Language shows signs of emotional manipulation designed to provoke outrage."
                      />
                      <ReasoningPoint 
                        icon={<ShieldAlert className="w-8 h-8 text-white" />}
                        title="Source Credibility"
                        desc="The cited source has a low reliability index based on historical accuracy patterns."
                      />
                      <ReasoningPoint 
                        icon={<BrainCircuit className="w-8 h-8 text-white" />}
                        title="Logical Coherence"
                        desc="Key assertions in the article lack supporting evidence or contain logical gaps."
                      />
                  </div>
              </div>
            </div>
          </section>
        )}

        {/* Capabilities Section */}
        <section id="features" className="py-32 relative bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-16">
              <div className="w-8 md:w-12 h-1 bg-white"></div>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-widest">What Makes VeriNews AI Different</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <ProtocolCard num="01" title="LLM-Powered Reasoning" desc="Goes beyond keyword matching. Our AI understands context, narrative structure, and intent — the same way a fact-checker would." />
              <ProtocolCard num="02" title="Trained on 26,000+ Articles" desc="Validated on a massive labeled dataset of real and fake news spanning multiple domains, languages, and publication types." />
              <ProtocolCard num="03" title="Not Just True or False" desc="VeriNews AI tells you why. Every verdict comes with a breakdown of reasoning — transparent, traceable, and human-readable." />
              <ProtocolCard num="04" title="Detects Emotional Manipulation" desc="Identifies biased framing, fear-mongering language, and emotionally charged rhetoric — tactics commonly used to spread misinformation." />
            </div>
          </div>
        </section>

        {/* Process Map */}
        <section id="how-it-works" className="py-32 relative bg-darker border-y border-white/5 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:40px_40px]"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest mb-24">Four Steps to the Truth</h2>
            
            <div className="flex flex-col md:flex-row relative gap-12 md:gap-8 justify-between mx-auto items-start">
              <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-white/20 z-0"></div>

              <ProcessStep num="01" title="Paste or Link" desc="Drop in a news snippet, full article, or URL. No formatting needed." />
              <ProcessStep num="02" title="Deep Analysis Begins" desc="Our LLM checks for logical consistency, narrative bias, and cross-references known misinformation patterns." />
              <ProcessStep num="03" title="Pattern Cross-Check" desc="The article is matched against trained data from 26,000+ labeled sources to identify familiar fake news signatures." />
              <ProcessStep num="04" title="Instant Verdict" desc="Get a clear REAL or FAKE verdict, a confidence score, and a detailed reasoning breakdown — all in seconds." />
            </div>
          </div>
        </section>

        {/* Stats */}
        <section id="dataset" className="py-32 relative bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              
              <div>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest mb-8">By the Numbers</h2>
                <div className="border-l-4 border-white pl-8 py-2">
                  <p className="text-xl md:text-2xl text-gray-400 font-mono leading-relaxed">
                    Validated on a massive scale to guarantee high-confidence results when it matters most.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-8 border border-white/10">
                  <div className="text-4xl md:text-5xl font-black mb-2 text-white">26,000+</div>
                  <div className="text-xs text-gray-500 font-mono uppercase tracking-[0.2em] block mt-4">Articles in Training Dataset</div>
                </div>
                <div className="bg-white/5 p-8 border border-white/10">
                  <div className="text-4xl md:text-5xl font-black mb-2 text-white">90%+</div>
                  <div className="text-xs text-green-500 font-mono uppercase tracking-[0.2em] block mt-4">Model Accuracy Rate</div>
                </div>
                <div className="bg-white/5 p-8 border border-white/10">
                  <div className="text-4xl md:text-5xl font-black mb-2 text-white">4+</div>
                  <div className="text-xs text-primary font-mono uppercase tracking-[0.2em] block mt-4">Analysis Dimensions</div>
                </div>
                <div className="bg-white/5 p-8 border border-white/10">
                  <div className="text-4xl md:text-5xl font-black mb-2 text-white">~3s</div>
                  <div className="text-xs text-primary font-mono uppercase tracking-[0.2em] block mt-4">Average Response Time</div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Why It Matters */}
        <section className="py-32 relative bg-darker border-t border-white/5">
           <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest mb-10">The Problem Is Real</h2>
              <div className="space-y-6 text-lg md:text-xl text-gray-400 font-mono leading-relaxed text-left md:text-center">
                 <p>Every day, millions of people share news without questioning its source. A single viral fake story can sway public opinion, incite panic, or undermine trust in institutions. In an era of AI-generated content and deepfake narratives, the line between truth and fiction has never been blurrier.</p>
                 <p>VeriNews AI was built to give that power back to the reader — arming everyday users with the same analytical tools that journalists and researchers use, but instant and accessible to everyone.</p>
              </div>
              <p className="mt-12 text-xl md:text-2xl text-white font-black uppercase tracking-widest">Empowering you to navigate the digital world with confidence.</p>
           </div>
        </section>

        {/* Team */}
        <section id="team" className="py-32 relative bg-black border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-center mb-4">The Team Behind VeriNews AI</h2>
              <div className="text-2xl text-white font-black uppercase tracking-[0.2em] mb-4">Team Loading...</div>
              <p className="text-gray-400 font-mono text-center max-w-2xl">Built as a Capstone Project by a team of developers passionate about responsible AI and information integrity.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <OperatorCard name="Prabhav Jain" code="Team-Lead" />
              <OperatorCard name="Aditya S." code="Member" />
              <OperatorCard name="Anuj Raghuwanshi" code="Member" />
              <OperatorCard name="Sachit Kumar" code="Member" />
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-darker py-16 border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-white" />
              <span className="font-black text-2xl tracking-widest text-white uppercase">VeriNews <span className="text-gray-600">AI</span></span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 font-mono text-sm uppercase tracking-widest text-gray-500">
              <a href="#" className="hover:text-white transition-colors">GitHub Repo</a>
              <a href="#" className="hover:text-white transition-colors">README</a>
              <a href="#dataset" className="hover:text-white transition-colors">Dataset</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col items-center gap-4 text-xs font-mono text-gray-500 uppercase tracking-widest text-center">
            <p className="font-bold text-white mb-2">VeriNews AI — Because truth shouldn't be optional.</p>
            <p>© 2025 Team Loading... · Built with purpose, powered by AI.</p>
          </div>
        </div>
      </footer>

      {/* Global Loading Overlay */}
      {analyzing && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center animate-in fade-in select-none">
          <div className="w-[400px] bg-black border border-white/20 p-8 shadow-2xl">
            <div className="font-black uppercase text-2xl tracking-widest mb-6 border-b border-white/10 pb-4 text-white">System Override</div>
            <div className="font-mono text-sm text-gray-400 space-y-4">
               <div className="flex justify-between items-center">
                  <span>Connection:</span>
                  <span className="text-green-500">SECURE</span>
               </div>
               <div className="flex justify-between items-center">
                  <span>Routing:</span>
                  <span className="text-gray-300">GEMINI/NLP</span>
               </div>
               <div className="mt-6 pt-4 border-t border-white/10">
                 <span className="text-primary tracking-widest uppercase">[{loadingText}]</span>
                 <span className="animate-pulse ml-1">_</span>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ReasoningPoint({ icon, title, desc }) {
  return (
    <div className="bg-black border border-white/10 p-6 flex gap-6 items-start hover:border-white/30 transition-all">
      <div className="bg-white/5 p-4 shrink-0 border border-white/10">
        {icon}
      </div>
      <div>
        <h5 className="text-xl font-black text-white uppercase tracking-wider mb-2">{title}</h5>
        <p className="text-gray-400 font-mono text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

function ProtocolCard({ num, title, desc }) {
  return (
    <div className="bg-white/[0.02] border border-white/10 p-8 hover:bg-white/[0.05] transition-colors">
      <div className="text-gray-600 font-black text-4xl mb-6">{num}</div>
      <h3 className="text-xl font-black text-white uppercase tracking-widest mb-4">{title}</h3>
      <p className="text-gray-400 font-mono text-sm leading-relaxed">{desc}</p>
    </div>
  )
}

function ProcessStep({ num, title, desc }) {
  return (
     <div className="relative z-10 flex flex-col items-center text-center w-full max-w-[220px]">
        <div className="w-16 h-16 bg-black border-2 border-white flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
           <span className="font-black text-xl text-white">{num}</span>
        </div>
        <h4 className="text-sm font-bold uppercase tracking-widest mb-3 text-white">{title}</h4>
        <p className="text-xs text-gray-400 font-mono leading-relaxed">{desc}</p>
     </div>
  )
}

function OperatorCard({ name, code }) {
  return (
    <div className="bg-white/5 border border-white/10 p-8 text-center hover:bg-white/10 transition-colors">
       <div className="w-24 h-24 mx-auto border border-white/20 mb-6 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-80 mix-blend-screen bg-black"></div>
       <h4 className="text-2xl font-black uppercase tracking-widest text-white mb-2">{name}</h4>
       <p className="font-mono text-xs text-gray-500 uppercase tracking-widest">[{code}]</p>
    </div>
  )
}

export default App;
