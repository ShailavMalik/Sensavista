import { useState, useEffect } from "react";
import {
  Search,
  Network,
  Lock,
  Zap,
  Globe,
  Brain,
  Users,
  Linkedin,
  Shield,
  ArrowUp,
  FileText,
  Database,
} from "lucide-react";

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [subtitle, setSubtitle] = useState("");
  const fullSubtitle = "Secure. Seamless. Contextual.";
  const [signupEmail, setSignupEmail] = useState("");
  const [signedUp, setSignedUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullSubtitle.length) {
        setSubtitle(fullSubtitle.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header/Nav */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Sensavista
            </span>
          </div>
          <a
            href="#signup"
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 hover:scale-105 transition-all shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40">
            Get Notified
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-8 animate-fade-in">
              <Zap className="w-4 h-4" />
              Under Development
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight max-w-5xl mx-auto animate-fade-in-up">
              Sensavista — Advanced Offline AI Search for Documents, Images &
              Audio
            </h1>
            <p className="text-2xl md:text-3xl font-medium bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-10 min-h-[2.5rem] animate-fade-in delay-200">
              {subtitle}
              <span className="animate-pulse">|</span>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 animate-fade-in delay-300">
              <a
                href="#signup"
                className="px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-2xl shadow-blue-600/40 hover:shadow-blue-600/60 hover:scale-110 w-full sm:w-auto transform text-center">
                Join Waitlist
              </a>
              <a
                href="#features"
                className="px-10 py-5 bg-white text-slate-900 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all border-2 border-slate-300 shadow-lg w-full sm:w-auto transform hover:border-blue-400">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Divider with shadow */}
      <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent shadow-lg"></div>

      {/* Grouped Features Section */}
      <section id="features" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Powerful Features
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Built for researchers, enterprises, and privacy-conscious users
              who need intelligent search without compromising security
            </p>
          </div>

          <div className="space-y-20">
            {/* Data Ingestion & Search */}
            <div className="group p-12 bg-gradient-to-br from-blue-50 via-white to-slate-50 rounded-3xl border-2 border-slate-200 hover:border-blue-400 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-1">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <FileText className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Search className="w-6 h-6 text-blue-600" />
                    <h3 className="text-2xl font-bold text-slate-900">
                      Data Ingestion & Search
                    </h3>
                  </div>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Support for PDF, DOC/DOCX, images, and audio formats.
                    Natural language and cross-modal search with context-aware
                    answers, real-time citations, and exact source locations.
                  </p>
                </div>
              </div>
            </div>

            {/* AI & Offline Architecture */}
            <div className="group p-12 bg-gradient-to-br from-cyan-50 via-white to-slate-50 rounded-3xl border-2 border-slate-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-1">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-600 to-blue-500 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Brain className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Lock className="w-6 h-6 text-cyan-600" />
                    <h3 className="text-2xl font-bold text-slate-900">
                      AI & Offline Architecture
                    </h3>
                  </div>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Powered by quantized Llama 3 8B models with auto
                    speech-to-text and image understanding. 100% offline
                    operation guarantees total data control with local vector
                    database.
                  </p>
                </div>
              </div>
              {/* Offline security visual indicator */}
              <div className="mt-6 flex items-center gap-3 p-4 bg-cyan-100/50 rounded-xl border border-cyan-200">
                <Shield className="w-6 h-6 text-cyan-700" />
                <span className="text-sm font-medium text-cyan-900">
                  Your data never touches the cloud
                </span>
              </div>
            </div>

            {/* Collaboration & History */}
            <div className="group p-12 bg-gradient-to-br from-blue-50 via-white to-slate-50 rounded-3xl border-2 border-slate-200 hover:border-blue-400 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-1">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Network className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-6 h-6 text-blue-600" />
                    <h3 className="text-2xl font-bold text-slate-900">
                      Collaboration & History
                    </h3>
                  </div>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Auto-discover peers over LAN, share indexes, and synchronize
                    data in real-time. Track search history with synced
                    audio/video playback and complete audit trails.
                  </p>
                </div>
              </div>
              {/* LAN sync visual indicator */}
              <div className="mt-6 flex items-center gap-3 p-4 bg-blue-100/50 rounded-xl border border-blue-200">
                <Network className="w-6 h-6 text-blue-700 animate-pulse" />
                <span className="text-sm font-medium text-blue-900">
                  Seamless peer-to-peer sync over local network
                </span>
              </div>
            </div>

            {/* Knowledge Management & Multilingual */}
            <div className="group p-12 bg-gradient-to-br from-cyan-50 via-white to-slate-50 rounded-3xl border-2 border-slate-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-1">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-600 to-blue-500 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Database className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Globe className="w-6 h-6 text-cyan-600" />
                    <h3 className="text-2xl font-bold text-slate-900">
                      Knowledge Management & Multilingual
                    </h3>
                  </div>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Entity timelines, visual relation explorer for contextual
                    links, and session bookmarks. Hindi OCR with multilingual
                    toggle for seamless English-Hindi accessibility.
                  </p>
                </div>
              </div>
              {/* AI intelligence visual indicator */}
              <div className="mt-6 flex items-center gap-3 p-4 bg-cyan-100/50 rounded-xl border border-cyan-200">
                <Brain className="w-6 h-6 text-cyan-700 animate-pulse" />
                <span className="text-sm font-medium text-cyan-900">
                  Intelligent context understanding across languages
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider with shadow */}
      <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent shadow-lg"></div>

      {/* Built For Everyone - Redesigned */}
      <section className="py-32 px-6 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Built For Everyone
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Whether you're a researcher, enterprise, or privacy advocate
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center p-12 bg-white rounded-3xl border-2 border-slate-200 hover:border-blue-400 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 transform transition-transform hover:rotate-6 hover:scale-110">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Researchers
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Find connections and insights across vast libraries of papers,
                notes, and recordings instantly.
              </p>
            </div>

            <div className="text-center p-12 bg-white rounded-3xl border-2 border-slate-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-br from-cyan-600 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 transform transition-transform hover:rotate-6 hover:scale-110">
                <Lock className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Enterprises
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Keep sensitive data secure with offline operation and LAN
                collaboration without cloud dependencies.
              </p>
            </div>

            <div className="text-center p-12 bg-white rounded-3xl border-2 border-slate-200 hover:border-blue-400 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 transform transition-transform hover:rotate-6 hover:scale-110">
                <Shield className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Privacy Advocates
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Complete control over your data. No cloud uploads, no tracking,
                no compromises whatsoever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider with shadow */}
      <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent shadow-lg"></div>

      {/* CTA Section with Privacy Statement */}
      <section
        id="signup"
        className="py-32 px-6 bg-gradient-to-br from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Be The First To Experience Sensavista
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Join our waitlist and get early access when we launch
          </p>

          {/* Privacy Statement */}
          <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-8 mb-12">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Lock className="w-6 h-6 text-white" />
              <p className="text-xl font-bold text-white">
                Your data never leaves your device
              </p>
            </div>
            <p className="text-blue-100 text-lg">
              Zero cloud uploads or tracking
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            {!signedUp ? (
              <>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  className="px-6 py-4 rounded-xl text-lg w-full sm:w-96 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-xl"
                />
                <button
                  onClick={() => setSignedUp(true)}
                  className="px-10 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all shadow-2xl hover:scale-110 w-full sm:w-auto transform animate-pulse-glow">
                  Get Early Access
                </button>
              </>
            ) : (
              <div className="bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl p-6 w-full sm:w-auto text-left">
                <p className="text-white text-lg font-semibold">
                  Thanks — you&apos;ll be informed by email when it&apos;s
                  available.
                </p>
                {signupEmail ? (
                  <p className="text-blue-100 text-sm mt-2">
                    We will send updates to:{" "}
                    <span className="font-medium">{signupEmail}</span>
                  </p>
                ) : null}
              </div>
            )}
          </div>
          <p className="text-blue-100 text-base leading-relaxed">
            We respect your privacy. No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Footer with Connect Section */}
      <footer className="bg-slate-900 text-slate-400 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Connect with Us Section */}
          <div className="mb-16 pb-16 border-b border-slate-700">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-6">
                Connect With Us
              </h3>
              <div className="flex items-center justify-center gap-2 mb-6">
                <Linkedin className="w-4 h-4 text-blue-400" />
                <p className="text-sm text-slate-300">
                  Connect with our team lead Shailav Malik on LinkedIn
                </p>
              </div>
              <a
                href="https://www.linkedin.com/in/shailavmalik/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/50 transform">
                <Linkedin className="w-5 h-5" />
                <span>Connect on LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center">
            
            <div className="flex items-center gap-3 mb-6 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
                
              </div>
              <span className="text-xl font-bold text-white">Sensavista</span>
              
            </div>
            
            <div className="text-center md:text-right">
              <div className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-lg shadow-lg border border-white/10">
                <p className="text-xs font-semibold">
                  Sensavista — Smart India Hackathon 2025 • PS ID: <span className="font-mono">SIH25231</span>
                </p>
              </div>
              
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full shadow-2xl hover:shadow-blue-600/50 hover:scale-110 transition-all duration-300 z-50 ${
          showScrollTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Scroll to top">
        <ArrowUp className="w-6 h-6" />
      </button>
    </div>
  );
}

export default App;
