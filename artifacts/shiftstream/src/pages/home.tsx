import React, { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2, MessageSquare, Clock, Users, ArrowRight, ShieldCheck, 
  Zap, Smartphone, CalendarDays, BarChart3, BellRing, Settings,
  Play, Star
} from "lucide-react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-[100dvh] w-full font-sans bg-white overflow-x-hidden selection:bg-[#00c896] selection:text-white">
      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0d1b2a]/95 backdrop-blur-md border-b border-white/10 py-4 shadow-lg" : "bg-transparent py-6"
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="bg-[#e0f2fe] p-1.5 rounded-lg shadow-sm">
              <img src="/logo.png" alt="ShiftStream Logo" className="h-6 w-auto mix-blend-multiply" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">ShiftStream</span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#problem" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">The Nightmare</a>
            <a href="#solution" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">Solution</a>
            <a href="#how-it-works" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">How It Works</a>
            <a href="#features" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">Pricing</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <a href="#login" className="hidden sm:block text-sm font-semibold text-slate-300 hover:text-white transition-colors">Sign In</a>
            <Button className="bg-[#00c896] hover:bg-[#00b386] text-white font-bold rounded-full px-6 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,200,150,0.3)] border-none">
              Try Live Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-[#0d1b2a] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[#00c896]/20 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Hero Content */}
            <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-md shadow-lg">
                <Smartphone className="h-4 w-4 text-[#00c896]" />
                <span className="text-xs font-bold tracking-wider text-white uppercase">NO EMPLOYEE APPS OR LOGINS</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
                Stop the <span className="text-[#00c896] relative">
                  Scheduling Chaos.
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#00c896] opacity-70" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.00037 6.44498C50.1554 -0.218524 135.539 -2.00282 198.374 7.02677" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-300 mb-8 leading-relaxed max-w-xl font-medium">
                Centralize your scheduling and staff communication in one real-time system. No apps or logins for employees, and no more spreadsheet headaches for you. Employees get everything via SMS.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-[#00c896] hover:bg-[#00b386] text-white h-14 px-8 text-lg rounded-full font-bold border-none transition-all hover:shadow-[0_0_30px_rgba(0,200,150,0.4)] hover:-translate-y-1">
                  Start Your Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full font-bold border-slate-500 text-white hover:bg-white/10 hover:text-white transition-all bg-transparent backdrop-blur-sm">
                  <Play className="mr-2 h-5 w-5 fill-current" /> See How It Works
                </Button>
              </div>
              
              <div className="mt-10 flex items-center gap-4 text-sm text-slate-400 font-medium">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0d1b2a] bg-slate-700 flex items-center justify-center overflow-hidden ring-2 ring-transparent hover:ring-[#00c896] transition-all relative z-[4-i]">
                       <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}&backgroundColor=e2e8f0`} alt="User avatar" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col">
                  <div className="flex text-[#00c896] mb-0.5">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                  <span><span className="text-white font-bold">1,000+</span> managers trust ShiftStream</span>
                </div>
              </div>
            </div>
            
            {/* Hero Mockup */}
            <div className="relative lg:ml-auto w-full max-w-[600px] perspective-[1200px] mt-12 lg:mt-0 animate-in fade-in zoom-in duration-1000 delay-300 fill-mode-both">
              <div className="relative bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden transform rotate-[-2deg] hover:rotate-0 transition-all duration-700 ease-out z-10 shadow-[#00c896]/10">
                {/* Mockup Header */}
                <div className="h-12 bg-slate-800 border-b border-slate-700 flex items-center px-4 gap-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                  </div>
                  <div className="flex-1 bg-slate-900 rounded-md h-7 border border-slate-700 flex items-center justify-center px-3 shadow-inner">
                    <span className="text-xs text-slate-400 font-medium font-mono">app.shiftstream.com/schedule</span>
                  </div>
                </div>
                
                {/* Mockup Body */}
                <div className="p-4 bg-slate-900 flex flex-col gap-4 relative">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-slate-900/50 pointer-events-none"></div>
                  
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="text-white font-bold flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#00c896]" /> Weekly Schedule</h3>
                      <p className="text-xs text-slate-400 font-medium">Oct 24 - Oct 30</p>
                    </div>
                    <div className="bg-[#00c896] text-white text-xs px-3 py-1.5 rounded font-bold shadow-[0_0_10px_rgba(0,200,150,0.3)] cursor-pointer hover:bg-[#00b386] transition-colors flex items-center gap-1.5">
                      <MessageSquare className="w-3 h-3" /> Publish via SMS
                    </div>
                  </div>
                  
                  {/* Schedule Rows */}
                  {[
                    { name: "Sarah Jenkins", role: "Manager", shifts: [{ day: "Mon", time: "9a - 5p", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" }, { day: "Tue", time: "9a - 5p", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" }, { day: "Thu", time: "10a - 6p", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" }] },
                    { name: "Michael Chang", role: "Bartender", shifts: [{ day: "Wed", time: "4p - 12a", color: "bg-purple-500/20 text-purple-400 border-purple-500/30" }, { day: "Fri", time: "4p - 12a", color: "bg-purple-500/20 text-purple-400 border-purple-500/30" }, { day: "Sat", time: "5p - 1a", color: "bg-purple-500/20 text-purple-400 border-purple-500/30" }] },
                    { name: "David Rodriguez", role: "Server", shifts: [{ day: "Mon", time: "11a - 7p", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" }, { day: "Thu", time: "4p - 11p", color: "bg-[#00c896]/20 text-[#00c896] border-[#00c896]/30", pulse: true }, { day: "Sun", time: "10a - 4p", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" }] }
                  ].map((staff, idx) => (
                    <div key={idx} className="bg-slate-800 rounded-lg p-3 border border-slate-700 flex items-center gap-4 hover:border-slate-600 transition-colors">
                      <div className="w-32 flex-shrink-0 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-bold text-xs text-slate-300">
                          {staff.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">{staff.name}</div>
                          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{staff.role}</div>
                        </div>
                      </div>
                      <div className="flex flex-1 gap-2 overflow-hidden">
                        {staff.shifts.map((shift, i) => (
                          <div key={i} className={`rounded px-2 py-1.5 flex-1 min-w-[70px] border ${shift.color} ${shift.pulse ? 'animate-pulse' : ''}`}>
                            <div className="text-[9px] uppercase tracking-wider font-bold opacity-80 mb-0.5">{shift.day}</div>
                            <div className="text-xs font-bold">{shift.time}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Floating SMS Notification */}
              <div className="absolute -bottom-8 -right-4 lg:-right-12 bg-white rounded-2xl p-4 shadow-2xl border border-slate-100 max-w-[300px] z-20 animate-in slide-in-from-bottom-10 fade-in zoom-in duration-700 delay-[1200ms] fill-mode-both hover:-translate-y-2 transition-transform cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#00c896]/10 flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-[#00c896]" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">ShiftStream</div>
                    <div className="text-xs text-slate-500 font-medium">Just now</div>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-xl rounded-tl-none p-3.5 text-sm text-slate-700 border border-slate-200 shadow-sm leading-relaxed">
                  <span className="font-bold text-slate-900">New Schedule:</span> Oct 24-30 is posted. You have 3 shifts this week.
                  <div className="mt-3 text-[#00c896] font-bold text-xs uppercase tracking-wider bg-[#00c896]/10 inline-block px-2 py-1 rounded">Tap to view shifts</div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
        
        {/* Angled Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
          <svg className="relative block w-full h-[60px] lg:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M1200 120L0 16.48V120h1200z" className="fill-white"></path>
          </svg>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block py-1 px-3 rounded-full bg-slate-100 text-slate-800 font-bold tracking-wider text-xs uppercase mb-4 shadow-sm border border-slate-200">The Nightmare of Coordination</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Why Traditional Scheduling is Broken</h2>
            <p className="text-xl text-slate-600 font-medium leading-relaxed">You did not start a business to spend 10 hours a week playing text-message ping-pong with your staff over shift swaps.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-red-100">
                <Smartphone className="h-7 w-7 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">App Adoption is Miserable</h3>
              <p className="text-slate-600 leading-relaxed font-medium">Forcing employees to download another app, remember passwords, and turn on notifications never works. Half the team misses the schedule.</p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-orange-100">
                <Users className="h-7 w-7 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Group Chat Chaos</h3>
              <p className="text-slate-600 leading-relaxed font-medium">When someone needs a cover, the group chat explodes. Managers lose track of who is actually working, leading to no-shows and confusion.</p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-blue-100">
                <Clock className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Wasted Manager Hours</h3>
              <p className="text-slate-600 leading-relaxed font-medium">Spreadsheets, whiteboards, and manual data entry take managers away from the floor and the customers where they belong.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-24 lg:py-32 bg-slate-50 border-y border-slate-200 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-[600px] bg-blue-100/50 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00c896] to-blue-500 rounded-3xl transform rotate-3 opacity-20 blur-xl"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00c896] to-blue-500 rounded-3xl transform -rotate-3 scale-[1.02] -z-10"></div>
                
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Restaurant manager using tablet" 
                  className="relative rounded-3xl shadow-2xl w-full h-[550px] object-cover border-4 border-white"
                />
                
                <div className="absolute -bottom-10 -right-4 lg:-right-10 bg-white p-5 rounded-2xl shadow-2xl border border-slate-100 max-w-[320px] animate-bounce-slow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#00c896] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#00c896]/30">
                      <CheckCircle2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">Shift Covered!</h4>
                      <p className="text-sm text-slate-600 mt-1 font-medium leading-snug">David picked up Sarah's Tuesday 9am shift. Schedule updated automatically.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <span className="inline-block py-1 px-3 rounded-full bg-[#00c896]/10 text-[#00c896] font-bold tracking-wider text-xs uppercase mb-4">Dual-Interface Design</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">You Get a Dashboard.<br />They Get a Text.</h2>
              <p className="text-xl text-slate-600 mb-10 font-medium leading-relaxed">
                ShiftStream is built around a simple truth: managers need powerful desktop tools, but frontline employees just want to be told when to show up.
              </p>
              
              <ul className="space-y-8">
                <li className="flex gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-[#00c896] group-hover:border-[#00c896] transition-colors">
                    <ShieldCheck className="h-6 w-6 text-[#00c896] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Desktop Power for You</h4>
                    <p className="text-slate-600 font-medium leading-relaxed">A robust web app for building templates, managing labor costs, and approving time-off requests with drag-and-drop ease.</p>
                  </div>
                </li>
                <li className="flex gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-[#00c896] group-hover:border-[#00c896] transition-colors">
                    <MessageSquare className="h-6 w-6 text-[#00c896] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Zero Friction for Them</h4>
                    <p className="text-slate-600 font-medium leading-relaxed">Employees receive their schedules, shift reminders, and coverage requests via standard SMS. No downloads. No training.</p>
                  </div>
                </li>
                <li className="flex gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-[#00c896] group-hover:border-[#00c896] transition-colors">
                    <Zap className="h-6 w-6 text-[#00c896] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Instant Sync</h4>
                    <p className="text-slate-600 font-medium leading-relaxed">When an employee replies "YES" to pick up a shift, the schedule updates instantly on your end. The loop is closed.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block py-1 px-3 rounded-full bg-slate-100 text-slate-800 font-bold tracking-wider text-xs uppercase mb-4 shadow-sm border border-slate-200">The Workflow</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Three Steps to Sanity</h2>
            <p className="text-xl text-slate-600 font-medium leading-relaxed">ShiftStream automates the hardest parts of scheduling so you can focus on running your business.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-slate-200 border-t-2 border-dashed border-slate-300"></div>

            {/* Step 1 */}
            <div className="relative text-center z-10">
              <div className="w-24 h-24 mx-auto bg-[#0d1b2a] rounded-full flex items-center justify-center shadow-xl border-4 border-white mb-6">
                <span className="text-3xl font-extrabold text-[#00c896]">1</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Build the Schedule</h3>
              <p className="text-slate-600 font-medium">Use our drag-and-drop dashboard to build shifts in minutes, using templates from previous weeks.</p>
            </div>

            {/* Step 2 */}
            <div className="relative text-center z-10">
              <div className="w-24 h-24 mx-auto bg-[#0d1b2a] rounded-full flex items-center justify-center shadow-xl border-4 border-white mb-6 relative">
                <span className="text-3xl font-extrabold text-[#00c896]">2</span>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#00c896] rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  <Play className="w-4 h-4 text-white ml-0.5" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Hit Publish</h3>
              <p className="text-slate-600 font-medium">One click sends customized SMS messages to every employee with their specific shifts and a link to view the full board.</p>
            </div>

            {/* Step 3 */}
            <div className="relative text-center z-10">
              <div className="w-24 h-24 mx-auto bg-[#0d1b2a] rounded-full flex items-center justify-center shadow-xl border-4 border-white mb-6">
                <span className="text-3xl font-extrabold text-[#00c896]">3</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Let It Run</h3>
              <p className="text-slate-600 font-medium">Employees text to drop/swap shifts. ShiftStream finds replacements automatically and alerts you only for final approval.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 lg:py-32 bg-slate-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Everything you need.<br/>Nothing you don't.</h2>
              <p className="text-xl text-slate-400 font-medium leading-relaxed">Built specifically for the chaos of shift-based work. We cut the enterprise bloat and focused on speed.</p>
            </div>
            <Button variant="outline" className="h-12 px-6 rounded-full border-slate-600 hover:bg-white hover:text-slate-900 transition-colors bg-transparent">
              View All Features
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-[#00c896]/50 transition-colors">
              <Settings className="w-10 h-10 text-[#00c896] mb-6" />
              <h3 className="text-xl font-bold mb-3">Smart Templates</h3>
              <p className="text-slate-400 font-medium">Save your perfect schedule as a template and apply it to future weeks with one click.</p>
            </div>
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-[#00c896]/50 transition-colors">
              <Users className="w-10 h-10 text-[#00c896] mb-6" />
              <h3 className="text-xl font-bold mb-3">Auto-Replacements</h3>
              <p className="text-slate-400 font-medium">When someone calls out, we automatically text available staff with the right role to cover it.</p>
            </div>
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-[#00c896]/50 transition-colors">
              <BarChart3 className="w-10 h-10 text-[#00c896] mb-6" />
              <h3 className="text-xl font-bold mb-3">Labor Cost Tracking</h3>
              <p className="text-slate-400 font-medium">See your projected labor costs in real-time as you build the schedule, preventing overtime.</p>
            </div>
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-[#00c896]/50 transition-colors">
              <BellRing className="w-10 h-10 text-[#00c896] mb-6" />
              <h3 className="text-xl font-bold mb-3">Shift Reminders</h3>
              <p className="text-slate-400 font-medium">Automatic SMS reminders sent 2 hours before a shift drastically reduces no-show rates.</p>
            </div>
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-[#00c896]/50 transition-colors">
              <CalendarDays className="w-10 h-10 text-[#00c896] mb-6" />
              <h3 className="text-xl font-bold mb-3">Time-Off Manager</h3>
              <p className="text-slate-400 font-medium">Employees text in their blackout dates. We block them from being scheduled during those times.</p>
            </div>
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-[#00c896]/50 transition-colors bg-gradient-to-br from-slate-800 to-[#0d1b2a]">
              <h3 className="text-2xl font-bold mb-4">And much more</h3>
              <p className="text-slate-400 font-medium mb-6">Explore the full feature list designed for modern operators.</p>
              <Button className="w-full bg-[#00c896] hover:bg-[#00b386] text-white font-bold rounded-xl h-12">
                Explore Features
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center gap-1 mb-8">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-8 h-8 text-yellow-400 fill-current" />)}
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
              "ShiftStream eliminated the worst part of my job. I used to spend my Sundays fighting with spreadsheets. Now it takes 15 minutes."
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-200">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Customer" className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <div className="font-bold text-slate-900 text-lg">Elena Rossi</div>
                <div className="text-slate-600 font-medium">GM, The Copper Kettle</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section id="pricing" className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0d1b2a] rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00c896]/20 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Simple pricing.<br/>No surprises.</h2>
                <p className="text-xl text-slate-300 font-medium mb-8">Stop paying per-user fees that punish you for hiring. One flat monthly rate for your whole location.</p>
                <ul className="space-y-4 mb-8">
                  {['Unlimited employees', 'Unlimited SMS messages', 'All premium features included', '24/7 priority support'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#00c896]/20 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-[#00c896]" />
                      </div>
                      <span className="text-slate-200 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white rounded-3xl p-8 shadow-2xl lg:ml-auto w-full max-w-md border-4 border-slate-100/10">
                <div className="text-center mb-8">
                  <div className="text-sm font-bold text-[#00c896] uppercase tracking-wider mb-2">Location Plan</div>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-5xl font-extrabold text-slate-900">$149</span>
                    <span className="text-slate-500 font-medium mb-1">/mo</span>
                  </div>
                  <div className="text-sm text-slate-500 mt-2">Billed annually</div>
                </div>
                
                <Button className="w-full bg-[#0d1b2a] hover:bg-slate-800 text-white font-bold h-14 rounded-xl text-lg mb-4">
                  Start 14-Day Free Trial
                </Button>
                <div className="text-center text-sm font-medium text-slate-500">No credit card required</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0d1b2a] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#00c896]/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">Ready to Streamline Your Shifts?</h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">Join thousands of managers who have reclaimed their time and sanity. Set up your first schedule in under 10 minutes.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-[#00c896] hover:bg-[#00b386] text-white h-14 px-10 text-lg rounded-full font-bold border-none shadow-[0_0_20px_rgba(0,200,150,0.3)] hover:scale-105 transition-all">
              Get Started for Free
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-10 text-lg rounded-full font-bold border-slate-600 text-white hover:bg-white/10 hover:text-white bg-transparent transition-all">
              Request Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-[#e0f2fe] p-1.5 rounded-lg">
                  <img src="/logo.png" alt="ShiftStream Logo" className="h-6 w-auto mix-blend-multiply" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-white">ShiftStream</span>
              </div>
              <p className="text-slate-400 max-w-sm font-medium leading-relaxed mb-8">
                The SMS-first scheduling platform for modern operators. Run your business, not your group chats.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-slate-600 rounded-sm"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Product</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">Features</a></li>
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">Pricing</a></li>
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">Case Studies</a></li>
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Company</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">About Us</a></li>
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">Careers</a></li>
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">Blog</a></li>
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Resources</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">Help Center</a></li>
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">API Docs</a></li>
                <li><a href="#" className="text-slate-400 font-medium hover:text-[#00c896] transition-colors">Status</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-slate-500 font-medium text-sm">© {new Date().getFullYear()} ShiftStream Technologies Inc. All rights reserved.</p>
            <div className="flex gap-8 text-sm font-medium text-slate-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
