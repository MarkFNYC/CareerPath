"use client";

import * as React from "react";
import { Compass, ArrowRight, Target, TrendingUp, Users, FileText, CheckCircle2, Sparkles } from "lucide-react";
export interface CareerBoxLandingProps {}
const FEATURE_DATA = [{
  id: "ikigai-1",
  icon: "compass",
  title: "Ikigai Assessment",
  description: "Discover your unique archetype through our 20-question profiling system. Understand what you love, what you're good at, what the world needs, and what you can be paid for."
}, {
  id: "skills-2",
  icon: "trending",
  title: "Skills Gap Analysis",
  description: "See exactly which skills you need for your target role. Get a clear roadmap from where you are to where you want to be."
}, {
  id: "expert-3",
  icon: "users",
  title: "Expert Guidance",
  description: "Submit questions to industry experts monthly. Get personalized advice tailored to your career goals and profile."
}, {
  id: "cv-4",
  icon: "file",
  title: "Professional CV Builder",
  description: "Create stunning CVs with our modern templates. Download polished, ATS-friendly PDFs that get you noticed."
}] as const;
const ARCHETYPE_DATA = [{
  id: "arch-1",
  name: "Creator-Connector",
  color: "from-violet-500 to-purple-600"
}, {
  id: "arch-2",
  name: "Analytical Problem-Solver",
  color: "from-blue-500 to-cyan-600"
}, {
  id: "arch-3",
  name: "Strategic Builder",
  color: "from-emerald-500 to-teal-600"
}, {
  id: "arch-4",
  name: "Helper-Healer",
  color: "from-rose-500 to-pink-600"
}, {
  id: "arch-5",
  name: "Independent Maker",
  color: "from-amber-500 to-orange-600"
}, {
  id: "arch-6",
  name: "Systematic Organizer",
  color: "from-indigo-500 to-blue-600"
}] as const;
const PRICING_FEATURES = [{
  id: "price-1",
  text: "20-question Ikigai assessment"
}, {
  id: "price-2",
  text: "Personalized archetype profile"
}, {
  id: "price-3",
  text: "Skills gap analysis for any role"
}, {
  id: "price-4",
  text: "Priority learning pathway"
}, {
  id: "price-5",
  text: "Expert Q&A (1 question/month)"
}, {
  id: "price-6",
  text: "Professional CV builder"
}, {
  id: "price-7",
  text: "Curated job matches"
}, {
  id: "price-8",
  text: "Downloadable career PDF"
}] as const;
export default function CareerPath(_props: CareerBoxLandingProps) {
  const [activeArchetype, setActiveArchetype] = React.useState(0);
  React.useEffect(() => {
    document.title = "CareerBox - Find Your Career Path";
  }, []);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveArchetype(prev => (prev + 1) % ARCHETYPE_DATA.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);
  return <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-2xl border-b border-neutral-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-xl blur-md opacity-30"></div>
                <div className="relative w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl flex items-center justify-center">
                  <Compass className="h-5 w-5 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-neutral-900">
                CareerBox
              </span>
            </div>
            <button className="px-5 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors duration-200">
              <span>Sign in</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-50 rounded-full border border-violet-100">
              <Sparkles className="h-4 w-4 text-violet-600" />
              <span className="text-sm font-medium text-violet-900">
                Find Your Career Path
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.08] px-4">
              <span>Discover your</span>
              <br />
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
                career purpose
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed font-light px-4">
              <span>Ikigai profiling, skills gap analysis, and expert guidance to build a future-proof career you'll love.</span>
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
              <button className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5">
                <span className="flex items-center justify-center gap-2">
                  <span>Start free assessment</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-900 rounded-2xl font-semibold text-base border-2 border-neutral-200 hover:border-neutral-300 transition-all duration-300 hover:-translate-y-0.5">
                <span>See how it works</span>
              </button>
            </div>

            <p className="text-sm text-neutral-400 pt-2">
              <span>Free assessment · Upgrade for £9/month</span>
            </p>
          </div>

          {/* Hero Visual - Ikigai Archetypes */}
          <div className="mt-16 sm:mt-24 max-w-5xl mx-auto px-4">
            <div className="bg-gradient-to-br from-neutral-50 via-white to-violet-50/30 rounded-3xl p-6 sm:p-10 lg:p-12 border border-neutral-200/60 shadow-2xl shadow-neutral-900/5">
              <div className="text-center space-y-4 mb-8 sm:mb-10">
                <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">
                  <span>Your Archetype</span>
                </h3>
                <div className="h-16 sm:h-20 flex items-center justify-center">
                  {ARCHETYPE_DATA.map((archetype, index) => <h2 key={archetype.id} className={`text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r ${archetype.color} bg-clip-text text-transparent absolute transition-all duration-700 ${index === activeArchetype ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
                      <span>{archetype.name}</span>
                    </h2>)}
                </div>
              </div>

              {/* Archetype Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {ARCHETYPE_DATA.map((archetype, index) => <div key={archetype.id} className={`relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all duration-500 ${index === activeArchetype ? "scale-105 shadow-lg" : "scale-100"}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${archetype.color} ${index === activeArchetype ? "opacity-100" : "opacity-60"} transition-opacity duration-500`}></div>
                    <div className="relative z-10">
                      <p className="text-xs sm:text-sm font-semibold text-white text-center leading-snug">
                        <span>{archetype.name}</span>
                      </p>
                    </div>
                  </div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4">
              <span>Everything you need</span>
            </h2>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-light px-4">
              <span>A complete toolkit for career clarity and growth.</span>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {FEATURE_DATA.map(feature => {
            const iconMap = {
              compass: Compass,
              trending: TrendingUp,
              users: Users,
              file: FileText
            };
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return <div key={feature.id} className="group bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-neutral-200/60 hover:border-violet-200 transition-all duration-300 hover:shadow-xl hover:shadow-neutral-900/5 hover:-translate-y-1">
                  <div className="space-y-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-7 w-7 text-violet-600" strokeWidth={2} />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl sm:text-2xl font-bold text-neutral-900">
                        <span>{feature.title}</span>
                      </h3>
                      <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-light">
                        <span>{feature.description}</span>
                      </p>
                    </div>
                  </div>
                </div>;
          })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4">
              <span>Your journey in 4 steps</span>
            </h2>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {[{
            id: "step-1",
            number: "01",
            title: "Take the Ikigai Assessment",
            description: "Complete our 20-question profile to discover your unique archetype and recommended career paths."
          }, {
            id: "step-2",
            number: "02",
            title: "Identify Your Skills Gaps",
            description: "Enter your target role and current skills. See exactly what you need to learn to get there."
          }, {
            id: "step-3",
            number: "03",
            title: "Follow Your Learning Path",
            description: "Get prioritized course recommendations and a clear roadmap to build future-proof skills."
          }, {
            id: "step-4",
            number: "04",
            title: "Get Expert Support",
            description: "Ask questions, build your CV, and discover curated job matches tailored to your profile."
          }].map(step => <div key={step.id} className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start bg-gradient-to-br from-white to-neutral-50 rounded-3xl p-6 sm:p-8 lg:p-10 border border-neutral-200/60">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                    <span className="text-2xl sm:text-3xl font-bold text-white">
                      {step.number}
                    </span>
                  </div>
                </div>
                <div className="space-y-2 sm:space-y-3 flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900">
                    <span>{step.title}</span>
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-light">
                    <span>{step.description}</span>
                  </p>
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-white via-violet-50/30 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4">
              <span>Simple, transparent pricing</span>
            </h2>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-light px-4">
              <span>Start free. Upgrade anytime to unlock your full potential.</span>
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border-2 border-violet-200 shadow-2xl shadow-violet-500/10">
            <div className="text-center space-y-6 sm:space-y-8 mb-8 sm:mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-50 rounded-full border border-violet-100">
                <Target className="h-4 w-4 text-violet-600" />
                <span className="text-sm font-semibold text-violet-900">
                  STANDARD PLAN
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-end justify-center gap-2">
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-bold text-neutral-900">
                    £9
                  </span>
                  <span className="text-2xl sm:text-3xl text-neutral-500 font-light pb-2 sm:pb-3">
                    /month
                  </span>
                </div>
                <p className="text-base sm:text-lg text-neutral-600">
                  <span>Everything you need to succeed</span>
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-8 sm:mb-10">
              {PRICING_FEATURES.map(feature => <div key={feature.id} className="flex items-start gap-3 sm:gap-4">
                  <CheckCircle2 className="h-6 w-6 text-violet-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-base sm:text-lg text-neutral-700">
                    {feature.text}
                  </span>
                </div>)}
            </div>

            <button className="w-full group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base sm:text-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5">
              <span className="flex items-center justify-center gap-2">
                <span>Start free assessment</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4">
            <span>Ready to find your path?</span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed font-light px-4">
            <span>Join thousands building future-proof careers they love.</span>
          </p>
          <div className="pt-4">
            <button className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base sm:text-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5">
              <span className="flex items-center justify-center gap-2">
                <span>Get started free</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 sm:py-12 px-4 sm:px-6 lg:px-12 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl flex items-center justify-center">
                <Compass className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-base font-bold text-neutral-900">
                CareerBox
              </span>
            </div>
            <div className="flex items-center flex-wrap justify-center gap-6 sm:gap-8 text-sm text-neutral-600">
              <a href="#" className="hover:text-neutral-900 transition-colors duration-200">
                <span>Privacy</span>
              </a>
              <a href="#" className="hover:text-neutral-900 transition-colors duration-200">
                <span>Terms</span>
              </a>
              <a href="#" className="hover:text-neutral-900 transition-colors duration-200">
                <span>Contact</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>;
}