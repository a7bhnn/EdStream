"use client";

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import axios from 'axios';
import { 
  ChevronUp, 
  MessageCircle, 
  Plus, 
  Search, 
  Sparkles, 
  ArrowRight, 
  X,
  ShieldCheck, 
  Zap, 
  Users, 
  FileText, 
  Download, 
  BookOpen, 
  Filter, 
  Mail, 
  Lock, 
  ArrowLeft, 
  Send, 
  CheckCircle2, 
  LogOut, 
  UploadCloud, 
  Check, 
  AlertCircle, 
  GraduationCap
} from 'lucide-react';

// --- CONSTANTS ---
const COURSES = ["CS", "EEE", "EC", "ME", "CE"];
const API_BASE = "http://localhost:8000/api/questions/";

/**
 * NAVBAR COMPONENT
 */
const Navbar = ({ currentPage, setCurrentPage, user, setUser, clearState }) => (
  <nav className={`fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-opacity duration-500 ${currentPage === 'success' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
    <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between text-gray-900">
      <div 
        className="flex items-center gap-2 cursor-pointer group" 
        onClick={() => { clearState(); setCurrentPage('landing'); }}
      >
        <div className="w-9 h-9 bg-black text-white rounded-xl flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform">
          E
        </div>
        <span className="font-bold text-xl tracking-tight text-gray-900">EdStream</span>
      </div>
      
      <div className="flex items-center gap-6">
        {currentPage !== 'landing' && currentPage !== 'login' && (
          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => { clearState(); setCurrentPage('feed'); }}
              className={`text-sm font-semibold transition-colors ${currentPage === 'feed' || currentPage === 'thread' ? 'text-black' : 'text-gray-400 hover:text-gray-900'}`}
            >
              Stream
            </button>
            <button 
              onClick={() => { clearState(); setCurrentPage('resources'); }}
              className={`text-sm font-semibold transition-colors ${currentPage === 'resources' ? 'text-black' : 'text-gray-400 hover:text-gray-900'}`}
            >
              Resources
            </button>
          </div>
        )}
        
        {user ? (
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
              {user.id}
            </span>
            <button 
              onClick={() => { clearState(); setCurrentPage('create'); }}
              className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-gray-800 transition-all active:scale-95 shadow-lg shadow-black/10"
            >
              <Plus size={18} />
              Ask
            </button>
            <button onClick={() => { setUser(null); clearState(); setCurrentPage('landing'); }} className="text-gray-400 hover:text-red-500 transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => { 
                if(currentPage === 'login') { clearState(); setCurrentPage('landing'); }
                else { clearState(); setCurrentPage('login'); }
            }}
            className="text-sm font-semibold text-gray-900 hover:opacity-70 transition-opacity"
          >
            {currentPage === 'login' ? 'Back' : 'Sign In'}
          </button>
        )}
      </div>
    </div>
  </nav>
);

/**
 * AUTHENTICATION (LOGIN & REGISTER)
 */
const LoginPage = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAction = () => {
    if (!email.toLowerCase().endsWith("@cce.edu.in")) {
      setError("Please use your official @cce.edu.in email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError("");
    onLogin(email);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 text-gray-900">
      <div className="w-full max-w-md space-y-10 animate-in fade-in zoom-in duration-300 text-center">
        <div>
          <h2 className="text-4xl font-black tracking-tight mb-2">
            {isRegistering ? "Join EdStream" : "Welcome back"}
          </h2>
          <p className="text-gray-400 font-medium tracking-tight">Institutional access only</p>
        </div>
        <div className="space-y-4 text-left">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">University Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => { setEmail(e.target.value); if(error) setError(""); }}
              placeholder="username@cce.edu.in"
              className={`w-full bg-gray-50 border-none outline-none py-5 px-6 rounded-3xl font-semibold placeholder:text-gray-300 focus:ring-2 transition-all ${error && !email.includes('@cce') ? 'ring-2 ring-red-100' : 'focus:ring-black/5'}`}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-50 border-none outline-none py-5 px-6 rounded-3xl font-semibold focus:ring-2 focus:ring-black/5"
            />
          </div>
          {error && <div className="text-red-500 text-xs font-bold flex items-center justify-center gap-2 animate-bounce mt-2 text-center w-full"><AlertCircle size={14}/>{error}</div>}
          <button onClick={handleAction} className="w-full bg-black text-white py-5 rounded-3xl font-bold text-lg hover:bg-gray-800 transition-all shadow-xl mt-4">
            {isRegistering ? "Create Account" : "Sign In"}
          </button>
          <div className="flex flex-col gap-2">
            <button onClick={() => setIsRegistering(!isRegistering)} className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors py-2 text-center w-full">
              {isRegistering ? "Already have an account? Sign In" : "New User? Register Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * LANDING PAGE
 */
const LandingPage = ({ setCurrentPage }) => (
  <div className="min-h-screen bg-[#fafafa] pt-16 relative overflow-hidden text-gray-900">
    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100/30 rounded-full blur-[120px] -z-10 animate-pulse"></div>
    <div className="max-w-5xl mx-auto px-6 pt-24 pb-32 flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-gray-100 text-blue-600 text-xs font-bold mb-10 tracking-widest uppercase">
        <Sparkles size={14} /> <span>Project EdStream</span>
      </div>
      <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
        Kill the <span className="text-gray-300">silence.</span><br />
        Ignite the <span className="text-blue-600">inquiry.</span>
      </h1>
      <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto font-medium mb-12 leading-relaxed">
        An anonymous knowledge exchange for the bold. Ask the stupid questions. Get the smart answers.
      </p>
      <div className="flex gap-4">
        <button onClick={() => setCurrentPage('feed')} className="bg-black text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-gray-800 transition-all shadow-2xl active:scale-95">
          Enter the Stream
        </button>
        <button onClick={() => setCurrentPage('resources')} className="bg-white text-black border border-gray-200 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-gray-50 transition-all active:scale-95">
          Browse Resources
        </button>
      </div>
    </div>
  </div>
);

/**
 * MAIN APP COMPONENT
 */
export default function App() {
  // 1. STATE DEFINITIONS
  const [currentPage, setCurrentPage] = useState('landing');
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState(null);
  const [selectedThreadId, setSelectedThreadId] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);

  const [upvotedQuestions, setUpvotedQuestions] = useState(new Set());
  const [upvotedResources, setUpvotedResources] = useState(new Set());

  const [questions, setQuestions] = useState([]);
  const [resources, setResources] = useState([
    { id: 1, type: "Notes", title: "Discrete Structures Full Notes", course: "CS", upvotes: 156, size: "4.2 MB" },
    { id: 2, type: "Paper", title: "Electric Circuits Midterm 2023", course: "EEE", upvotes: 92, size: "1.1 MB" }
  ]);

  const [commentsMap, setCommentsMap] = useState({
    1: [{ id: 101, user: "anon_x22", body: "Think of looking up a word in a dictionary. That's O(log n).", time: "1h ago" }]
  });

  const [createTitle, setCreateTitle] = useState("");
  const [createBody, setCreateBody] = useState("");
  const [createTag, setCreateTag] = useState("CS");

  // 2. LOGIC FUNCTIONS (Defined before effects)
  const fetchQuestions = useCallback(async () => {
    try {
      const response = await axios.get(API_BASE);
      if (response.data) setQuestions(response.data);
    } catch (error) {
      console.warn("Backend offline, working in local mode.");
    }
  }, []);

  const handleLogin = (email) => {
    const hash = btoa(email).substring(0, 8).toLowerCase();
    setUser({ email, id: `anon_${hash}` });
    setCurrentPage('success');
  };

  const clearState = () => {
    setSelectedThreadId(null);
    setSelectedCourse(null);
    setSearchQuery("");
  };

  const handleUpvoteQuestion = async (id) => {
    if (!user) return setCurrentPage('login');
    const newUpvoted = new Set(upvotedQuestions);
    const hasUpvoted = newUpvoted.has(id);
    if (hasUpvoted) {
      newUpvoted.delete(id);
      setQuestions(prev => prev.map(q => q.id === id ? { ...q, upvotes: q.upvotes - 1 } : q));
    } else {
      newUpvoted.add(id);
      setQuestions(prev => prev.map(q => q.id === id ? { ...q, upvotes: q.upvotes + 1 } : q));
    }
    setUpvotedQuestions(newUpvoted);
    try { await axios.post(`${API_BASE}${id}/upvote/`); } catch (e) {}
  };

  const handleNewPost = async () => {
    if (!createTitle || !createBody) return;
    try {
      await axios.post(API_BASE, { author_hash: user?.id || "anon", title: createTitle, body: createBody, tag: createTag });
      setCreateTitle(""); setCreateBody(""); setCurrentPage('feed');
      fetchQuestions();
    } catch (error) {
      setQuestions(prev => [{id: Date.now(), title: createTitle, body: createBody, tag: createTag, upvotes: 0, user: user?.id || 'anon'}, ...prev]);
      setCreateTitle(""); setCreateBody(""); setCurrentPage('feed');
    }
  };

  // 3. EFFECTS
  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  // SAFE NAVIGATION EFFECT: Solves cascading render error by moving state logic out of rendering cycle
  useEffect(() => {
    if (currentPage === 'thread' && selectedThreadId !== null) {
      const threadFound = questions.some(q => q.id === selectedThreadId);
      if (questions.length > 0 && !threadFound) {
        setSelectedThreadId(null);
        setCurrentPage('feed');
      }
    }
  }, [questions, selectedThreadId, currentPage]);

  // 4. MEMOS
  const filteredQuestions = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return questions.filter(x => x.title?.toLowerCase().includes(q) || x.tag?.toLowerCase().includes(q) || x.body?.toLowerCase().includes(q));
  }, [questions, searchQuery]);

  const filteredResources = useMemo(() => {
    return resources.filter(r => r.course === selectedCourse).filter(r => searchQuery === "" || r.title?.toLowerCase().includes(searchQuery.toLowerCase())).sort((a, b) => b.upvotes - a.upvotes);
  }, [resources, searchQuery, selectedCourse]);

  // 5. RENDER CONTENT
  const renderPage = () => {
    switch(currentPage) {
      case 'landing': return <LandingPage setCurrentPage={setCurrentPage} />;
      case 'login': return <LoginPage onLogin={handleLogin} />;
      case 'success':
        return (
          <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-700 text-gray-900">
            <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center text-white mb-10 shadow-2xl animate-bounce"><Check size={40} strokeWidth={3} /></div>
            <h2 className="text-5xl font-black mb-4 tracking-tighter">You are in.</h2>
            <p className="text-xl text-gray-400 font-medium mb-12">Welcome back, <span className="text-black font-bold font-mono">{user?.id}</span></p>
            <button onClick={() => setCurrentPage('feed')} className="group flex items-center gap-3 bg-gray-50 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 border border-gray-100 transition-all active:scale-95 text-gray-900">Enter the Stream <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></button>
          </div>
        );
      case 'feed': 
        return (
          <div className="min-h-screen bg-[#fafafa] pt-24 pb-20 px-6 text-gray-900 animate-in fade-in duration-500">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-black mb-8 tracking-tight text-gray-900">The Stream</h2>
              <div className="space-y-6">
                {filteredQuestions.length > 0 ? filteredQuestions.map(q => (
                  <div key={q.id} className="bg-white rounded-[2.5rem] p-8 border border-gray-100 flex gap-8 group hover:border-blue-200 transition-all hover:shadow-xl">
                    <div className="flex flex-col items-center gap-2">
                      <button onClick={() => handleUpvoteQuestion(q.id)} className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${upvotedQuestions.has(q.id) ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:text-blue-600'}`}><ChevronUp size={24} /></button>
                      <span className={`font-black text-lg ${upvotedQuestions.has(q.id) ? 'text-blue-600' : ''}`}>{q.upvotes}</span>
                    </div>
                    <div className="flex-1 cursor-pointer" onClick={() => { setSelectedThreadId(q.id); setCurrentPage('thread'); }}>
                      <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase mb-3 inline-block tracking-widest">{q.tag || "Gen"}</span>
                      <h3 className="text-2xl font-bold mb-2 leading-tight group-hover:text-blue-600 transition-colors">{q.title}</h3>
                      <p className="text-gray-500 line-clamp-2 font-medium">{q.body}</p>
                    </div>
                  </div>
                )) : <div className="text-center py-32 text-gray-300 space-y-4"><Search size={48} className="mx-auto opacity-20" /><p className="font-bold uppercase tracking-widest">No matching doubts found</p></div>}
              </div>
            </div>
          </div>
        );
      case 'thread': 
        const thread = questions.find(x => x.id === selectedThreadId);
        if (!thread) return <div className="min-h-screen bg-white pt-24 px-6 text-center text-gray-400 font-bold uppercase tracking-widest">Searching Conversation...</div>;
        return (
          <div className="min-h-screen bg-white pt-24 pb-20 px-6 max-w-3xl mx-auto text-gray-900 animate-in slide-in-from-right duration-300">
            <button onClick={() => { setSelectedThreadId(null); setCurrentPage('feed'); }} className="text-gray-400 font-bold mb-8 flex items-center gap-2 hover:text-black transition-colors tracking-tight text-gray-900">
              <ArrowLeft size={16} /> Back to Stream
            </button>
            <div className="flex gap-8 mb-12 items-start text-gray-900">
               <div className="flex flex-col items-center gap-2 text-gray-900">
                  <button onClick={() => handleUpvoteQuestion(thread.id)} className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${upvotedQuestions.has(thread.id) ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-50 text-gray-400'}`}><ChevronUp size={24} /></button>
                  <span className="font-black text-lg text-gray-900">{thread?.upvotes}</span>
               </div>
               <div className="flex-1 text-gray-900">
                  <h1 className="text-5xl font-black mb-6 leading-tight tracking-tight text-gray-900">{thread?.title}</h1>
                  <p className="text-xl text-gray-500 font-medium leading-relaxed tracking-tight text-gray-900">{thread?.body}</p>
               </div>
            </div>
            <div className="pt-8 border-t border-gray-100">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-8 text-left text-gray-900">Responses</h3>
              {(commentsMap[selectedThreadId] || []).map(c => (
                <div key={c.id} className="bg-gray-50 p-8 rounded-[2rem] mb-6 border border-gray-100 text-gray-900 text-left">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">{c.user} • {c.time}</p>
                  <p className="text-gray-700 font-medium leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'resources':
        if (!selectedCourse) return (
            <div className="min-h-screen bg-[#fafafa] pt-24 flex flex-col items-center justify-center text-gray-900 px-6 animate-in fade-in duration-500">
                <div className="text-center mb-12 max-w-xl text-gray-900">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center mx-auto mb-6 text-black">
                    <BookOpen size={32} />
                  </div>
                  <h2 className="text-5xl font-black mb-4 tracking-tight text-gray-900">Repository</h2>
                  <p className="text-gray-400 font-medium text-lg">Select your course to browse materials.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl w-full">
                    {COURSES.map(c => (
                        <button key={c} onClick={() => setSelectedCourse(c)} className="bg-white border border-gray-100 p-10 rounded-[2.5rem] flex flex-col items-center gap-4 hover:border-black active:scale-95 transition-all hover:shadow-xl group">
                            <GraduationCap size={24} className="text-gray-400 group-hover:text-black transition-colors"/> 
                            <span className="font-black text-xl text-gray-900">{c}</span>
                        </button>
                    ))}
                </div>
            </div>
        );
        return (
            <div className="min-h-screen bg-[#fafafa] pt-24 pb-20 px-6 text-gray-900 animate-in slide-in-from-bottom-4 duration-500">
                <div className="max-w-6xl mx-auto text-gray-900">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <button onClick={() => setSelectedCourse(null)} className="text-gray-400 font-bold mb-4 flex items-center gap-2 hover:text-black transition-colors tracking-widest text-[10px] uppercase text-gray-900"><ArrowLeft size={14}/> Back to Courses</button>
                            <h2 className="text-4xl font-black tracking-tight text-gray-900">{selectedCourse} Repository</h2>
                        </div>
                        <button onClick={() => user ? setIsUploadOpen(true) : setCurrentPage('login')} className="bg-black text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2 hover:bg-gray-800 transition-all shadow-xl active:scale-95">
                            <UploadCloud size={20}/> Upload Notes
                        </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {filteredResources.map(r => (
                            <div key={r.id} className="bg-white rounded-[2.5rem] p-6 border border-gray-100 flex items-center gap-6 group hover:shadow-xl transition-all">
                                <div className="flex flex-col items-center gap-1 bg-gray-50 p-2 rounded-2xl">
                                    <button onClick={() => handleUpvoteResource(r.id)} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${upvotedResources.has(r.id) ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-blue-50'}`}><ChevronUp size={20}/></button>
                                    <span className={`text-xs font-black ${upvotedResources.has(r.id) ? 'text-blue-600' : ''}`}>{r.upvotes}</span>
                                </div>
                                <div className="flex-1 truncate">
                                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${r.type==='Notes'?'bg-blue-50 text-blue-600':'bg-orange-50 text-orange-600'}`}>{r.type}</span>
                                    <h3 className="text-lg font-bold truncate mt-1 text-gray-900">{r.title}</h3>
                                    <p className="text-[10px] text-gray-300 font-bold uppercase mt-1">{r.course} • {r.size}</p>
                                </div>
                                <button onClick={() => {setDownloadingId(r.id); setTimeout(()=>setDownloadingId(null),2000)}} className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${downloadingId===r.id ? 'bg-green-500 text-white' : 'bg-gray-50 hover:bg-black hover:text-white text-gray-400'}`}>
                                    {downloadingId === r.id ? <CheckCircle2 size={24}/> : <Download size={24}/>}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
                {/* UPLOAD MODAL */}
                {isUploadOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-in fade-in">
                        <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-10 relative shadow-2xl text-gray-900 text-left">
                            <button onClick={()=>setIsUploadOpen(false)} className="absolute top-8 right-8 text-gray-300 hover:text-black transition-colors"><X size={24}/></button>
                            <h2 className="text-3xl font-black mb-8 tracking-tight">Upload Resource</h2>
                            <div className="space-y-6">
                                <div className="space-y-2 text-left">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Title</label>
                                  <input value={createTitle} onChange={e=>setCreateTitle(e.target.value)} placeholder="e.g. Unit 1 Circuit Theory" className="w-full bg-gray-50 p-4 rounded-2xl font-bold border-none outline-none focus:ring-2 focus:ring-black/5" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2 text-left text-gray-900">
                                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Course</label>
                                      <select value={createTag} onChange={e=>setCreateTag(e.target.value)} className="w-full bg-gray-50 p-4 rounded-2xl font-bold border-none outline-none tracking-tight">{COURSES.map(c=><option key={c}>{c}</option>)}</select>
                                    </div>
                                    <div className="space-y-2 text-left text-gray-900">
                                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Type</label>
                                      <select className="w-full bg-gray-50 p-4 rounded-2xl font-bold border-none outline-none"><option>Notes</option><option>Paper</option></select>
                                    </div>
                                </div>
                                <button onClick={()=>{
                                  if(!createTitle) return; 
                                  setResources(prev => [{id:Date.now(), title:createTitle, course:createTag, type:'Notes', upvotes:0, size:'1.2 MB'}, ...prev]); 
                                  setCreateTitle(""); 
                                  setIsUploadOpen(false);
                                }} className="w-full bg-black text-white py-5 rounded-2xl font-black text-lg hover:bg-gray-800 transition-all active:scale-95 shadow-xl mt-4">Confirm Upload</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
      case 'create': 
        return (
          <div className="min-h-screen bg-white pt-24 px-6 max-w-2xl mx-auto text-gray-900 animate-in slide-in-from-bottom duration-500">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-4xl font-black tracking-tight text-gray-900 text-left">Ask a Doubt</h2>
              <button onClick={() => setCurrentPage('feed')} className="text-gray-400 hover:text-black transition-colors"><X size={20}/></button>
            </div>
            <div className="space-y-12">
              <div className="space-y-4 text-left">
                <label className="text-xs font-black uppercase text-gray-400 tracking-widest">Select Branch/Course</label>
                <select value={createTag} onChange={e=>setCreateTag(e.target.value)} className="w-full bg-gray-50 p-5 rounded-2xl font-bold border-none outline-none appearance-none cursor-pointer text-gray-900">{COURSES.map(c=><option key={c}>{c}</option>)}</select>
              </div>
              <div className="space-y-4 text-left">
                <label className="text-xs font-black uppercase text-gray-400 tracking-widest">The Question</label>
                <input value={createTitle} onChange={e=>setCreateTitle(e.target.value)} placeholder="Keep it concise..." className="w-full text-4xl font-black border-none outline-none placeholder:text-gray-200 text-gray-900" />
              </div>
              <div className="space-y-4 text-left">
                <label className="text-xs font-black uppercase text-gray-400 tracking-widest">Context</label>
                <textarea value={createBody} onChange={e=>setCreateBody(e.target.value)} placeholder="Describe your doubt in detail..." className="w-full text-xl font-medium border-none outline-none min-h-[250px] resize-none placeholder:text-gray-200 text-gray-900" />
              </div>
              <button onClick={handleNewPost} className="w-full bg-black text-white py-6 rounded-3xl font-black text-xl hover:bg-gray-800 shadow-2xl active:scale-95 transition-all">Release into Stream</button>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="font-sans antialiased bg-[#fafafa] min-h-screen selection:bg-blue-100 selection:text-blue-900">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} user={user} setUser={setUser} clearState={clearState} />
      
      {renderPage()}
      
      {/* Floating Global Search Bar */}
      {(currentPage === 'feed' || (currentPage === 'resources' && selectedCourse !== null)) && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-40 animate-in slide-in-from-bottom duration-700">
          <div className="bg-white/90 backdrop-blur-xl border border-gray-100 rounded-full h-16 shadow-2xl shadow-black/10 flex items-center px-8 gap-4 border-b-4 border-b-black/5 hover:border-gray-200 transition-all">
            <Search size={22} className="text-gray-400" />
            <input 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={`Search in Stream...`} 
              className="bg-transparent border-none outline-none flex-1 text-sm font-bold text-gray-900 placeholder:text-gray-300" 
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="text-gray-400 hover:text-black">
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}