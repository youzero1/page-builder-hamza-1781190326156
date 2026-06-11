import { Sparkles, Rocket, Heart, ArrowRight } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Beautiful Design',
      description: 'Clean, modern UI built with Tailwind CSS v4 utility classes.',
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Fast & Lightweight',
      description: 'Powered by Vite for instant hot reload and optimized builds.',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Developer Friendly',
      description: 'React 19 with TypeScript for a delightful coding experience.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b border-slate-200/60 bg-white/70 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-900">Simple Page</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition">Features</a>
            <a href="#about" className="hover:text-slate-900 transition">About</a>
            <a href="#contact" className="hover:text-slate-900 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium border border-indigo-100">
          <Sparkles className="w-3 h-3" />
          Welcome to your new site
        </span>
        <h1 className="mt-6 text-5xl sm:text-6xl font-bold tracking-tight text-slate-900">
          A simple page,
          <br />
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            beautifully crafted.
          </span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
          Get started with a clean, minimal landing page built using React, Vite, TypeScript, and Tailwind CSS.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition">
            Get Started
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="px-5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 bg-white/50">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Simple Page. Built with React + Vite.
        </div>
      </footer>
    </div>
  );
}
