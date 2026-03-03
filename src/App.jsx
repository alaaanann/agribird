import React, { useState } from 'react';
import { 
  Leaf, 
  Cpu, 
  Target, 
  Activity, 
  Database, 
  BarChart3, 
  Bug, 
  Droplets, 
  ShieldCheck, 
  Zap,
  ServerOff,
  ChevronRight,
  Menu,
  X,
  Mail,
  CheckCircle,
  Phone
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-green-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-green-600 fill-green-600 rotate-45" />
              <span className="text-3xl font-bold tracking-tight text-black">Agri-Bird</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#problem" className="text-sm font-medium text-slate-600 hover:text-green-600 transition-colors">The Challenge</a>
              <a href="#workflow" className="text-sm font-medium text-slate-600 hover:text-green-600 transition-colors">How It Works</a>
              <a href="#technology" className="text-sm font-medium text-slate-600 hover:text-green-600 transition-colors">Edge-AI Tech</a>
              <a href="#team" className="text-sm font-medium text-slate-600 hover:text-green-600 transition-colors">Team</a>
              <a href="#contact" className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-slate-800 transition-colors">
                Partner With Us
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-600 hover:text-black focus:outline-none">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-1 shadow-lg">
            <a href="#problem" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-green-50 hover:text-green-600">The Challenge</a>
            <a href="#workflow" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-green-50 hover:text-green-600">How It Works</a>
            <a href="#technology" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-green-50 hover:text-green-600">Edge-AI Tech</a>
            <a href="#team" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-green-50 hover:text-green-600">Team</a>
            <a href="#contact" onClick={toggleMenu} className="block mt-4 px-3 py-2 text-center rounded-md bg-black text-white text-base font-medium">Contact Us</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-32 lg:pb-36">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-slate-50"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium mb-8">
            <ShieldCheck className="w-4 h-4" />
            Commercial Deployment Ready
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
            Autonomous <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">Edge-AI</span><br className="hidden md:block"/> Plant Health Monitoring
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-slate-600 font-light leading-relaxed">
            Built for Scalable Intelligent Agriculture. A rail-mounted guardian designed for hydroponic greenhouse environments, enabling precision detection and targeted micro-dose treatment.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#workflow" className="px-8 py-4 rounded-full bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20 flex items-center justify-center gap-2">
              See How It Works <ChevronRight className="w-5 h-5" />
            </a>
            <a href="#technology" className="px-8 py-4 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
              <Cpu className="w-5 h-5" /> Explore the Tech
            </a>
          </div>
        </div>
      </section>

      {/* Stats / Impact Bar */}
      <div className="bg-slate-900 py-10 relative z-10 -mt-10 mx-4 md:mx-auto max-w-5xl rounded-3xl shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 divide-y md:divide-y-0 md:divide-x divide-slate-700">
          <div className="text-center pt-4 md:pt-0 flex flex-col items-center">
            <div className="text-4xl font-bold text-green-400 mb-2">98.29%</div>
            <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Classification Accuracy</div>
          </div>
          <div className="text-center pt-8 md:pt-0 flex flex-col items-center">
            <div className="text-4xl font-bold text-green-400 mb-2">~0.01s</div>
            <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Real-Time Inference</div>
          </div>
          <div className="text-center pt-8 md:pt-0 flex flex-col items-center">
            <div className="text-4xl font-bold text-green-400 mb-2 flex items-center gap-2">
              <ServerOff className="w-8 h-8" /> 100%
            </div>
            <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">On-Device Processing</div>
          </div>
        </div>
      </div>

      {/* Problem vs Solution Section */}
      <section id="problem" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">From Manual Inspection to Autonomous Intervention</h2>
            <p className="mt-4 text-lg text-slate-600">The current standard in hydroponic greenhouses is inefficient. Agri-Bird converts reactive management into a proactive, closed-loop system.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Traditional */}
            <div className="bg-white rounded-3xl p-8 border border-red-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -z-10"></div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-6 flex items-center gap-3">
                <span className="p-2 bg-red-100 text-red-600 rounded-lg"><Bug className="w-6 h-6" /></span>
                Traditional Greenhouse
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <X className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Disease detection relies heavily on <strong>manual visual inspection</strong>, which is labor-intensive and inconsistent.</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Infections are identified <strong>only after visible spread</strong> has occurred, causing crop loss.</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Preventive <strong>blanket pesticide spraying</strong> increases operational costs and chemical waste.</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">No structured digital traceability or integrated systems to link early detection with targeted treatment.</span>
                </li>
              </ul>
            </div>

            {/* Agri-Bird */}
            <div className="bg-slate-900 rounded-3xl p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-900/30 rounded-bl-full -z-10"></div>
              <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                <span className="p-2 bg-green-500/20 text-green-400 rounded-lg"><Leaf className="w-6 h-6" /></span>
                With Agri-Bird
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300"><strong>Autonomous real-time scanning</strong> via a scalable, modular rail-based system adaptable to multi-bay expansion.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300"><strong>Immediate localized intervention</strong> at early infection stages using an adaptable AI engine.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300"><strong>Precision micro-dose treatment</strong> significantly reduces chemical overuse and supports sustainable agriculture.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300"><strong>Logged and traceable plant health data</strong> generating structured digital records for deep analytics.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow / Closed Loop Section */}
      <section id="workflow" className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-sm font-medium mb-4">
              <Activity className="w-4 h-4" /> The Agri-Bird Approach
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Closed-Loop AI-Powered Intervention</h2>
            <p className="mt-4 text-lg text-slate-600">Agri-Bird operates through a continuous workflow that links early detection directly to physical actuation in real-time.</p>
          </div>

          <div className="relative">
            {/* Desktop Line Connector */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-green-200 via-emerald-400 to-green-200 -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
              {workflowSteps.map((step, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative">
                  <div className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-4 text-white shadow-lg ${step.color}`}>
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-600">{step.desc}</p>
                  </div>
                  {/* Mobile connector arrow */}
                  {idx < workflowSteps.length - 1 && (
                    <div className="lg:hidden absolute -bottom-6 left-1/2 -translate-x-1/2 text-slate-300">
                      <ChevronRight className="w-6 h-6 rotate-90" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Edge-AI Architecture (Deep Dive for objective understanding) */}
      <section id="technology" className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Content Side */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">Edge-AI Architecture & Deployment</h2>
              <p className="text-slate-400 text-lg mb-8">
                Agri-Bird eliminates cloud dependency through fully on-device edge inference. This ensures zero latency during detection and enables immediate physical actuation in environments with unstable internet connections.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">Hardware: NVIDIA Jetson Orin Nano</h4>
                    <p className="text-slate-400 text-sm">Industrial-grade edge computing providing high-performance AI processing directly on the rail-mounted unit.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">Model Optimization</h4>
                    <p className="text-slate-400 text-sm">Utilizing a custom-labeled hydroponic disease dataset to train MobileNet-V3. Deployed via ONNX for maximum edge inference speed (~0.01s/image).</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">Precision Actuation</h4>
                    <p className="text-slate-400 text-sm">Custom relay modules, NEMA 17 stepper motors, and peristaltic pumps trigger micro-dose treatments directly at coordinates identified by the AI.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Flow Diagram Side (Built with HTML/CSS for clarity) */}
            <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 font-mono text-sm relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full"></div>
              <h3 className="text-emerald-400 mb-6 font-semibold uppercase tracking-wider text-xs">AI Model Development Workflow</h3>
              
              <div className="space-y-4 relative z-10">
                <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg flex items-center gap-4">
                  <Database className="w-5 h-5 text-slate-400" />
                  <div>
                    <div className="text-slate-200">1. Training Data & Annotation</div>
                    <div className="text-slate-500 text-xs">Custom Hydroponic Dataset (XML/JSON)</div>
                  </div>
                </div>

                <div className="flex justify-center text-slate-600"><ChevronRight className="w-5 h-5 rotate-90" /></div>

                <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg flex items-center gap-4">
                  <Activity className="w-5 h-5 text-slate-400" />
                  <div>
                    <div className="text-slate-200">2. Data Preprocessing</div>
                    <div className="text-slate-500 text-xs">Random Flip, Crop, Color Jitter</div>
                  </div>
                </div>

                <div className="flex justify-center text-slate-600"><ChevronRight className="w-5 h-5 rotate-90" /></div>

                <div className="bg-slate-900 border border-emerald-900/50 p-4 rounded-lg">
                  <div className="text-emerald-400 mb-2 pb-2 border-b border-slate-800">3. Training Loop (Iterate Epochs)</div>
                  <ul className="text-slate-400 text-xs space-y-2 pl-2">
                    <li>A. Forward Pass (Model Prediction)</li>
                    <li>B. Calculate Loss (Cross-Entropy)</li>
                    <li>C. Backpropagation (Compute Gradients)</li>
                    <li>D. Optimizer Step (Update Weights)</li>
                  </ul>
                </div>

                <div className="flex justify-center text-slate-600"><ChevronRight className="w-5 h-5 rotate-90" /></div>

                <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <div className="text-slate-200">4. Validation Step</div>
                    <div className="text-emerald-400 text-xs mt-1 font-bold">98.29% Final Test Accuracy</div>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Effat University / Team Section */}
      <section id="team" className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Developed at Effat University</h2>
            <p className="mt-4 text-slate-600">Jeddah, Saudi Arabia</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Team Members */}
            <TeamCard name="Alaa Aldybous" email="alnaldybous@effat.edu.sa" phone="+966 53 553 3680" />
            <TeamCard name="Liza Yousef" email="lmyousef@effat.edu.sa" phone="+966 56 328 5297" />
            <TeamCard name="Jazzal Kandiel" email="jankandiel@effat.edu.sa" phone="+966 53 614 1412" />
            <TeamCard name="Mawa Hijji" email="maahijji@effat.edu.sa" phone="+966 55 518 1039" />
            
            {/* Supervisors */}
            <TeamCard name="Dr. Naila Marir" email="namarir@effatuniversity.edu.sa" phone="+966 50 733 7478" isSupervisor={true} />
            <TeamCard name="Dr. Narjisse Kabbaj" email="nkabbaj@effatuniversity.edu.sa" phone="+966 56 778 5872" isSupervisor={true} />
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-20 bg-green-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Leaf className="w-12 h-12 mx-auto mb-6 text-green-200 fill-green-200 rotate-45" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Greenhouse Agriculture?</h2>
          <p className="text-green-100 text-lg mb-10 max-w-2xl mx-auto">
            Agri-Bird is expandable toward nutrient deficiency and stress detection. We are actively seeking partnerships, pilot deployments, and investment inquiries.
          </p>
          <a href="mailto:Agribird0@gmail.com" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-green-700 font-bold text-lg hover:bg-green-50 transition-colors shadow-xl">
            <Mail className="w-5 h-5" /> Contact Us: Agribird0@gmail.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Leaf className="h-6 w-6 text-slate-600 fill-slate-600 rotate-45" />
            <span className="text-xl font-bold tracking-tight text-slate-400">Agri-Bird</span>
          </div>
          <p>© {new Date().getFullYear()} Agri-Bird & Effat University. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// Helper Components
function TeamCard({ name, email, phone, isSupervisor = false }) {
  return (
    <div className={`p-6 rounded-2xl border ${isSupervisor ? 'bg-slate-100 border-slate-300' : 'bg-white border-slate-200'} shadow-sm`}>
      <h4 className="text-lg font-bold text-slate-900">{name}</h4>
      {isSupervisor && <div className="text-xs font-semibold uppercase text-emerald-600 mb-2 tracking-wider">Supervisor</div>}
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-green-600 transition-colors">
          <Mail className="w-4 h-4" /> {email}
        </a>
        <div className="flex items-center gap-2">
           <Phone className="w-4 h-4" />
           {phone}
        </div>
      </div>
    </div>
  );
}

const workflowSteps = [
  {
    title: "Scan",
    desc: "Autonomous modular rail-based traversal through greenhouse bays.",
    icon: Activity,
    color: "bg-blue-500"
  },
  {
    title: "Detect",
    desc: "Real-time edge inference (~0.01s) using MobileNetV3 to classify plant health.",
    icon: Target,
    color: "bg-indigo-500"
  },
  {
    title: "Treat",
    desc: "Immediate precision micro-dose spray triggered exactly at the infection coordinate.",
    icon: Droplets,
    color: "bg-emerald-500"
  },
  {
    title: "Log",
    desc: "Records structured plant health data on-device without requiring a cloud connection.",
    icon: Database,
    color: "bg-amber-500"
  },
  {
    title: "Report",
    desc: "Mobile App integration for real-time alerts and analytics dashboards.",
    icon: BarChart3,
    color: "bg-rose-500"
  }
];