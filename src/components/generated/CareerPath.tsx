"use client";

import { SortableContainer } from "@/dnd-kit/SortableContainer";
import * as React from "react";
import { Compass, ArrowRight, Target, TrendingUp, Users, FileText, CheckCircle2, Sparkles } from "lucide-react";
export interface CareerBoxLandingProps {
  mpid?: string;
}
const FEATURE_DATA = [{
  id: "ikigai-1",
  icon: "compass",
  title: "Ikigai Assessment",
  description: "Discover your unique archetype through our 20-question profiling system. Understand what you love, what you're good at, what the world needs, and what you can be paid for.",
  mpid: "2497eb38-0d2b-4cf0-a397-711151a8a310"
}, {
  id: "skills-2",
  icon: "trending",
  title: "Skills Gap Analysis",
  description: "See exactly which skills you need for your target role. Get a clear roadmap from where you are to where you want to be.",
  mpid: "546153ef-280a-4b7b-b560-e32084083cf9"
}, {
  id: "expert-3",
  icon: "users",
  title: "Expert Guidance",
  description: "Submit questions to industry experts monthly. Get personalized advice tailored to your career goals and profile.",
  mpid: "8014c898-c209-43b7-a9b7-a71b31ad9633"
}, {
  id: "cv-4",
  icon: "file",
  title: "Professional CV Builder",
  description: "Create stunning CVs with our modern templates. Download polished, ATS-friendly PDFs that get you noticed.",
  mpid: "216ad8b3-0b95-48d9-87cc-60cc8438bd4f"
}] as const;
const ARCHETYPE_DATA = [{
  id: "arch-1",
  name: "Creator-Connector",
  color: "from-violet-500 to-purple-600",
  mpid: "2e088313-6700-4833-8f67-504a1b11b812"
}, {
  id: "arch-2",
  name: "Analytical Problem-Solver",
  color: "from-blue-500 to-cyan-600",
  mpid: "da7c4b94-9c2e-4c77-a446-42b622aaf516"
}, {
  id: "arch-3",
  name: "Strategic Builder",
  color: "from-emerald-500 to-teal-600",
  mpid: "8a2c34db-3035-42e5-966b-bbd9536592c1"
}, {
  id: "arch-4",
  name: "Helper-Healer",
  color: "from-rose-500 to-pink-600",
  mpid: "d73e7cd7-f146-4446-928d-43215018bfcc"
}, {
  id: "arch-5",
  name: "Independent Maker",
  color: "from-amber-500 to-orange-600",
  mpid: "01632c6c-3ea2-4b22-8c34-9cf5a7bde1f3"
}, {
  id: "arch-6",
  name: "Systematic Organizer",
  color: "from-indigo-500 to-blue-600",
  mpid: "cfe47ef7-7650-4363-837b-7096f136f1ae"
}] as const;
const PRICING_FEATURES = [{
  id: "price-1",
  text: "20-question Ikigai assessment",
  mpid: "328696ee-1aa7-4f55-afd0-367387fd9986"
}, {
  id: "price-2",
  text: "Personalized archetype profile",
  mpid: "2878299f-cd5b-494e-a0ea-83a152d6880f"
}, {
  id: "price-3",
  text: "Skills gap analysis for any role",
  mpid: "08525d14-8f4d-4425-a805-55061442afa8"
}, {
  id: "price-4",
  text: "Priority learning pathway",
  mpid: "a00701dc-02b2-4b93-9def-611eb89416c4"
}, {
  id: "price-5",
  text: "Expert Q&A (1 question/month)",
  mpid: "4a6bd8bd-9bbf-434b-bcb0-a3b8d4ebcb3f"
}, {
  id: "price-6",
  text: "Professional CV builder",
  mpid: "ccbbe2fc-cc6e-48e2-ac01-3126db1ce48f"
}, {
  id: "price-7",
  text: "Curated job matches",
  mpid: "1fe825c6-967c-469a-935e-f6bf1367c41d"
}, {
  id: "price-8",
  text: "Downloadable career PDF",
  mpid: "f113a4e3-389a-4bf7-b4c8-f86ef3575ef3"
}] as const;
export default function CareerPath(_props: CareerBoxLandingProps) {
  const [activeArchetype, setActiveArchetype] = React.useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveArchetype(prev => (prev + 1) % ARCHETYPE_DATA.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);
  return <SortableContainer dndKitId="1dcc0e4c-816c-4b55-9146-f3ba8c5d14c2" containerType="regular" prevTag="div" className="min-h-screen bg-white" data-magicpath-id="0" data-magicpath-path="CareerPath.tsx">
      {/* Navigation */}
      <SortableContainer dndKitId="e9545bbb-56db-4e58-a71f-6fce8fac731d" containerType="regular" prevTag="nav" className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-2xl border-b border-neutral-100/50" data-magicpath-id="1" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="c6bfa0ca-56c0-408c-9100-3cce2867a8b8" containerType="regular" prevTag="div" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-5" data-magicpath-id="2" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="cf19755f-a62a-4f7c-be80-3b8239a5d1b0" containerType="regular" prevTag="div" className="flex items-center justify-between" data-magicpath-id="3" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="05815dfd-c16f-4cea-a06b-282fd68e07e3" containerType="regular" prevTag="div" className="flex items-center gap-2.5" data-magicpath-id="4" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="b45218ef-eade-4c00-aa61-53a4d42162eb" containerType="regular" prevTag="div" className="relative" data-magicpath-id="5" data-magicpath-path="CareerPath.tsx">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-xl blur-md opacity-30" data-magicpath-id="6" data-magicpath-path="CareerPath.tsx"></div>
                <SortableContainer dndKitId="97b42e4d-c0c2-4606-95be-ff2e54090c6a" containerType="regular" prevTag="div" className="relative w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl flex items-center justify-center" data-magicpath-id="7" data-magicpath-path="CareerPath.tsx">
                  <Compass className="h-5 w-5 text-white" strokeWidth={2.5} data-magicpath-id="8" data-magicpath-path="CareerPath.tsx" />
                </SortableContainer>
              </SortableContainer>
              <span className="text-xl font-bold tracking-tight text-neutral-900" data-magicpath-id="9" data-magicpath-path="CareerPath.tsx">
                CareerBox
              </span>
            </SortableContainer>
            <SortableContainer dndKitId="51d2651d-c75c-4410-937a-980f209910c7" containerType="regular" prevTag="button" className="px-5 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors duration-200" data-magicpath-id="10" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="11" data-magicpath-path="CareerPath.tsx">Sign in</span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Hero Section */}
      <SortableContainer dndKitId="12f6e1cf-8746-4fc4-93ec-5d093502102a" containerType="regular" prevTag="section" className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-12" data-magicpath-id="12" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="cfe3424d-8a04-4109-8855-b3b09cf5f631" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="13" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="e65d2f01-63bb-4ea5-b4fd-bfa6a47f5dbe" containerType="regular" prevTag="div" className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8" data-magicpath-id="14" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="4c7a7571-984b-47e9-9e7c-12f9ed3530a6" containerType="regular" prevTag="div" className="inline-flex items-center gap-2 px-4 py-2 bg-violet-50 rounded-full border border-violet-100" data-magicpath-id="15" data-magicpath-path="CareerPath.tsx">
              <Sparkles className="h-4 w-4 text-violet-600" />
              <span className="text-sm font-medium text-violet-900" data-magicpath-id="16" data-magicpath-path="CareerPath.tsx">
                Find Your Career Path
              </span>
            </SortableContainer>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.08] px-4" data-magicpath-id="17" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="18" data-magicpath-path="CareerPath.tsx">Discover your</span>
              <br data-magicpath-id="19" data-magicpath-path="CareerPath.tsx" />
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent" data-magicpath-id="20" data-magicpath-path="CareerPath.tsx">
                career purpose
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed font-light px-4" data-magicpath-id="21" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="22" data-magicpath-path="CareerPath.tsx">Ikigai profiling, skills gap analysis, and expert guidance to build a future-proof career you'll love.</span>
            </p>

            <SortableContainer dndKitId="e4a4c342-5194-491d-94ed-48fe03ba6015" containerType="regular" prevTag="div" className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 px-4" data-magicpath-id="23" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="60010ec6-8de9-40f6-8c28-8e167e5ba486" containerType="regular" prevTag="button" className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" data-magicpath-id="24" data-magicpath-path="CareerPath.tsx">
                <span className="flex items-center justify-center gap-2" data-magicpath-id="25" data-magicpath-path="CareerPath.tsx">
                  <span data-magicpath-id="26" data-magicpath-path="CareerPath.tsx">Start free assessment</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="27" data-magicpath-path="CareerPath.tsx" />
                </span>
              </SortableContainer>
              <SortableContainer dndKitId="78442548-a3ae-437d-b238-bc07a086e9c5" containerType="regular" prevTag="button" className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-900 rounded-2xl font-semibold text-base border-2 border-neutral-200 hover:border-neutral-300 transition-all duration-300 hover:-translate-y-0.5" data-magicpath-id="28" data-magicpath-path="CareerPath.tsx">
                <span data-magicpath-id="29" data-magicpath-path="CareerPath.tsx">See how it works</span>
              </SortableContainer>
            </SortableContainer>

            <p className="text-sm text-neutral-400 pt-2" data-magicpath-id="30" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="31" data-magicpath-path="CareerPath.tsx">Free assessment · Upgrade for £9/month</span>
            </p>
          </SortableContainer>

          {/* Hero Visual - Ikigai Archetypes */}
          <SortableContainer dndKitId="6b682792-4d9b-4d48-93b9-587bbf35eb2f" containerType="regular" prevTag="div" className="mt-16 sm:mt-24 max-w-5xl mx-auto px-4" data-magicpath-id="32" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="accd4691-7edf-4023-815a-ac8c1fe218b4" containerType="regular" prevTag="div" className="bg-gradient-to-br from-neutral-50 via-white to-violet-50/30 rounded-3xl p-6 sm:p-10 lg:p-12 border border-neutral-200/60 shadow-2xl shadow-neutral-900/5" data-magicpath-id="33" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="948c1cce-df32-497d-a011-d48fa34e1417" containerType="regular" prevTag="div" className="text-center space-y-4 mb-8 sm:mb-10" data-magicpath-id="34" data-magicpath-path="CareerPath.tsx">
                <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider" data-magicpath-id="35" data-magicpath-path="CareerPath.tsx">
                  <span data-magicpath-id="36" data-magicpath-path="CareerPath.tsx">Your Archetype</span>
                </h3>
                <SortableContainer dndKitId="d3dc2c11-7a40-4334-98fd-81331bba1668" containerType="collection" prevTag="div" className="h-16 sm:h-20 flex items-center justify-center" data-magicpath-id="37" data-magicpath-path="CareerPath.tsx">
                  {ARCHETYPE_DATA.map((archetype, index) => <h2 key={archetype.id} className={`text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r ${archetype.color} bg-clip-text text-transparent absolute transition-all duration-700 ${index === activeArchetype ? "opacity-100 scale-100" : "opacity-0 scale-95"}`} data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="38" data-magicpath-path="CareerPath.tsx">
                      <span data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-field="name:unknown" data-magicpath-id="39" data-magicpath-path="CareerPath.tsx">{archetype.name}</span>
                    </h2>)}
                </SortableContainer>
              </SortableContainer>

              {/* Archetype Pills */}
              <SortableContainer dndKitId="9bd8613f-b9d5-4e0c-a0dd-84cd9f7a89af" containerType="collection" prevTag="div" className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4" data-magicpath-id="40" data-magicpath-path="CareerPath.tsx">
                {ARCHETYPE_DATA.map((archetype, index) => <div key={archetype.id} className={`relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all duration-500 ${index === activeArchetype ? "scale-105 shadow-lg" : "scale-100"}`} data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="41" data-magicpath-path="CareerPath.tsx">
                    <div className={`absolute inset-0 bg-gradient-to-br ${archetype.color} ${index === activeArchetype ? "opacity-100" : "opacity-60"} transition-opacity duration-500`} data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="42" data-magicpath-path="CareerPath.tsx"></div>
                    <div className="relative z-10" data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="43" data-magicpath-path="CareerPath.tsx">
                      <p className="text-xs sm:text-sm font-semibold text-white text-center leading-snug" data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="44" data-magicpath-path="CareerPath.tsx">
                        <span data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-field="name:unknown" data-magicpath-id="45" data-magicpath-path="CareerPath.tsx">{archetype.name}</span>
                      </p>
                    </div>
                  </div>)}
              </SortableContainer>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Features Section */}
      <SortableContainer dndKitId="688e2464-8320-44a7-a747-dcf92e0db7d7" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 bg-neutral-50/50" data-magicpath-id="46" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="0ea4f406-57fb-4168-87ce-41e9ad69663b" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="47" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="f1c3d113-be45-467d-a845-f69787e57e1e" containerType="regular" prevTag="div" className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20" data-magicpath-id="48" data-magicpath-path="CareerPath.tsx">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="49" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="50" data-magicpath-path="CareerPath.tsx">Everything you need</span>
            </h2>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-light px-4" data-magicpath-id="51" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="52" data-magicpath-path="CareerPath.tsx">A complete toolkit for career clarity and growth.</span>
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="ae022419-9e9e-4afa-8da9-d3d9132f5fb1" containerType="collection" prevTag="div" className="grid sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10" data-magicpath-id="53" data-magicpath-path="CareerPath.tsx">
            {FEATURE_DATA.map(feature => {
            const iconMap = {
              compass: Compass,
              trending: TrendingUp,
              users: Users,
              file: FileText
            };
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return <div key={feature.id} className="group bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-neutral-200/60 hover:border-violet-200 transition-all duration-300 hover:shadow-xl hover:shadow-neutral-900/5 hover:-translate-y-1" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="54" data-magicpath-path="CareerPath.tsx">
                  <div className="space-y-5" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="55" data-magicpath-path="CareerPath.tsx">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="56" data-magicpath-path="CareerPath.tsx">
                      <Icon className="h-7 w-7 text-violet-600" strokeWidth={2} data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="57" data-magicpath-path="CareerPath.tsx" />
                    </div>
                    <div className="space-y-3" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="58" data-magicpath-path="CareerPath.tsx">
                      <h3 className="text-xl sm:text-2xl font-bold text-neutral-900" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="59" data-magicpath-path="CareerPath.tsx">
                        <span data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-field="title:unknown" data-magicpath-id="60" data-magicpath-path="CareerPath.tsx">{feature.title}</span>
                      </h3>
                      <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-light" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="61" data-magicpath-path="CareerPath.tsx">
                        <span data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:unknown" data-magicpath-id="62" data-magicpath-path="CareerPath.tsx">{feature.description}</span>
                      </p>
                    </div>
                  </div>
                </div>;
          })}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* How It Works */}
      <SortableContainer dndKitId="59b02cac-4436-4557-b92a-cd52fd6677cf" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12" data-magicpath-id="63" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="5b83096d-2a62-4cb1-a717-176f0b7c30b7" containerType="regular" prevTag="div" className="max-w-6xl mx-auto" data-magicpath-id="64" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="22727371-a87e-4747-9025-3a82dc1bdd90" containerType="regular" prevTag="div" className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20" data-magicpath-id="65" data-magicpath-path="CareerPath.tsx">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="66" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="67" data-magicpath-path="CareerPath.tsx">Your journey in 4 steps</span>
            </h2>
          </SortableContainer>

          <SortableContainer dndKitId="4feef5c8-f0f7-409d-b231-4f521933713b" containerType="collection" prevTag="div" className="space-y-6 sm:space-y-8" data-magicpath-id="68" data-magicpath-path="CareerPath.tsx">
            {[{
            id: "step-1",
            number: "01",
            title: "Take the Ikigai Assessment",
            description: "Complete our 20-question profile to discover your unique archetype and recommended career paths.",
            mpid: "4470c228-7779-42f4-bcce-89a43fe2b90a"
          }, {
            id: "step-2",
            number: "02",
            title: "Identify Your Skills Gaps",
            description: "Enter your target role and current skills. See exactly what you need to learn to get there.",
            mpid: "8a866198-6baf-438f-94b3-ff7aad6f5152"
          }, {
            id: "step-3",
            number: "03",
            title: "Follow Your Learning Path",
            description: "Get prioritized course recommendations and a clear roadmap to build future-proof skills.",
            mpid: "26a692a4-b258-462b-b293-9f061ed779bc"
          }, {
            id: "step-4",
            number: "04",
            title: "Get Expert Support",
            description: "Ask questions, build your CV, and discover curated job matches tailored to your profile.",
            mpid: "26e47898-048f-446e-8989-c7e72baad5b5"
          }].map(step => <div key={step.id} className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start bg-gradient-to-br from-white to-neutral-50 rounded-3xl p-6 sm:p-8 lg:p-10 border border-neutral-200/60" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="69" data-magicpath-path="CareerPath.tsx">
                <div className="flex-shrink-0" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="70" data-magicpath-path="CareerPath.tsx">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="71" data-magicpath-path="CareerPath.tsx">
                    <span className="text-2xl sm:text-3xl font-bold text-white" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-field="number:unknown" data-magicpath-id="72" data-magicpath-path="CareerPath.tsx">
                      {step.number}
                    </span>
                  </div>
                </div>
                <div className="space-y-2 sm:space-y-3 flex-1" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="73" data-magicpath-path="CareerPath.tsx">
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="74" data-magicpath-path="CareerPath.tsx">
                    <span data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-field="title:unknown" data-magicpath-id="75" data-magicpath-path="CareerPath.tsx">{step.title}</span>
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-light" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="76" data-magicpath-path="CareerPath.tsx">
                    <span data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:unknown" data-magicpath-id="77" data-magicpath-path="CareerPath.tsx">{step.description}</span>
                  </p>
                </div>
              </div>)}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Pricing Section */}
      <SortableContainer dndKitId="dcae2953-cef5-4b4a-9389-6184fcc0054c" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-white via-violet-50/30 to-white" data-magicpath-id="78" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="cdc4ad62-1c5d-42fc-96d4-e5cdb017547c" containerType="regular" prevTag="div" className="max-w-4xl mx-auto" data-magicpath-id="79" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="dec3a48f-e2c1-4a1d-8e9c-2e5e72a61f1a" containerType="regular" prevTag="div" className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16" data-magicpath-id="80" data-magicpath-path="CareerPath.tsx">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="81" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="82" data-magicpath-path="CareerPath.tsx">Simple, transparent pricing</span>
            </h2>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-light px-4" data-magicpath-id="83" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="84" data-magicpath-path="CareerPath.tsx">Start free. Upgrade anytime to unlock your full potential.</span>
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="f778ddad-4c47-48bd-98cb-0edec870f083" containerType="regular" prevTag="div" className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border-2 border-violet-200 shadow-2xl shadow-violet-500/10" data-magicpath-id="85" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="40881637-0b80-41f8-8946-bdbc49478d69" containerType="regular" prevTag="div" className="text-center space-y-6 sm:space-y-8 mb-8 sm:mb-10" data-magicpath-id="86" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="bfb69a29-8742-4c55-84af-83007f9bda67" containerType="regular" prevTag="div" className="inline-flex items-center gap-2 px-4 py-2 bg-violet-50 rounded-full border border-violet-100" data-magicpath-id="87" data-magicpath-path="CareerPath.tsx">
                <Target className="h-4 w-4 text-violet-600" data-magicpath-id="88" data-magicpath-path="CareerPath.tsx" />
                <span className="text-sm font-semibold text-violet-900" data-magicpath-id="89" data-magicpath-path="CareerPath.tsx">
                  STANDARD PLAN
                </span>
              </SortableContainer>
              <SortableContainer dndKitId="b3e08102-d973-43a7-a12c-40476f9efd46" containerType="regular" prevTag="div" className="space-y-2" data-magicpath-id="90" data-magicpath-path="CareerPath.tsx">
                <SortableContainer dndKitId="79cb12ce-6ca2-461c-8a55-bc89be6839c7" containerType="regular" prevTag="div" className="flex items-end justify-center gap-2" data-magicpath-id="91" data-magicpath-path="CareerPath.tsx">
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-bold text-neutral-900" data-magicpath-id="92" data-magicpath-path="CareerPath.tsx">
                    £9
                  </span>
                  <span className="text-2xl sm:text-3xl text-neutral-500 font-light pb-2 sm:pb-3" data-magicpath-id="93" data-magicpath-path="CareerPath.tsx">
                    /month
                  </span>
                </SortableContainer>
                <p className="text-base sm:text-lg text-neutral-600" data-magicpath-id="94" data-magicpath-path="CareerPath.tsx">
                  <span data-magicpath-id="95" data-magicpath-path="CareerPath.tsx">Everything you need to succeed</span>
                </p>
              </SortableContainer>
            </SortableContainer>

            <SortableContainer dndKitId="e183470e-3f4f-46d3-9c41-39c03bd5db50" containerType="collection" prevTag="div" className="space-y-4 mb-8 sm:mb-10" data-magicpath-id="96" data-magicpath-path="CareerPath.tsx">
              {PRICING_FEATURES.map(feature => <div key={feature.id} className="flex items-start gap-3 sm:gap-4" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="97" data-magicpath-path="CareerPath.tsx">
                  <CheckCircle2 className="h-6 w-6 text-violet-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="98" data-magicpath-path="CareerPath.tsx" />
                  <span className="text-base sm:text-lg text-neutral-700" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-field="text:unknown" data-magicpath-id="99" data-magicpath-path="CareerPath.tsx">
                    {feature.text}
                  </span>
                </div>)}
            </SortableContainer>

            <SortableContainer dndKitId="eb0b35f0-205e-4201-b543-e203694b574d" containerType="regular" prevTag="button" className="w-full group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base sm:text-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" data-magicpath-id="100" data-magicpath-path="CareerPath.tsx">
              <span className="flex items-center justify-center gap-2" data-magicpath-id="101" data-magicpath-path="CareerPath.tsx">
                <span data-magicpath-id="102" data-magicpath-path="CareerPath.tsx">Start free assessment</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="103" data-magicpath-path="CareerPath.tsx" />
              </span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* CTA Section */}
      <SortableContainer dndKitId="80b26b2e-088e-43c0-b78d-a7add01b77a7" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12" data-magicpath-id="104" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="ea8fb9bd-412b-42aa-b6e4-1b998b3af6f6" containerType="regular" prevTag="div" className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8" data-magicpath-id="105" data-magicpath-path="CareerPath.tsx">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="106" data-magicpath-path="CareerPath.tsx">
            <span data-magicpath-id="107" data-magicpath-path="CareerPath.tsx">Ready to find your path?</span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed font-light px-4" data-magicpath-id="108" data-magicpath-path="CareerPath.tsx">
            <span data-magicpath-id="109" data-magicpath-path="CareerPath.tsx">Join thousands building future-proof careers they love.</span>
          </p>
          <SortableContainer dndKitId="664692e5-42af-436f-8263-6b9f8997d2a4" containerType="regular" prevTag="div" className="pt-4" data-magicpath-id="110" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="1ebea295-67b8-424f-8724-98a64c654abd" containerType="regular" prevTag="button" className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base sm:text-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" data-magicpath-id="111" data-magicpath-path="CareerPath.tsx">
              <span className="flex items-center justify-center gap-2" data-magicpath-id="112" data-magicpath-path="CareerPath.tsx">
                <span data-magicpath-id="113" data-magicpath-path="CareerPath.tsx">Get started free</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="114" data-magicpath-path="CareerPath.tsx" />
              </span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="0dbb2c42-c6c6-47fc-97b7-5339ccf31dc5" containerType="regular" prevTag="footer" className="py-10 sm:py-12 px-4 sm:px-6 lg:px-12 border-t border-neutral-100" data-magicpath-id="115" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="7ffd63f5-568f-4aad-a129-44104fa1f66b" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="116" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="f270e337-1c21-4826-86d3-78f280167814" containerType="regular" prevTag="div" className="flex flex-col sm:flex-row items-center justify-between gap-6" data-magicpath-id="117" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="40d3c47a-d04d-4102-87a9-b38491d50309" containerType="regular" prevTag="div" className="flex items-center gap-2.5" data-magicpath-id="118" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="50655057-30cc-4b24-a0b8-1335af45ffd3" containerType="regular" prevTag="div" className="w-9 h-9 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl flex items-center justify-center" data-magicpath-id="119" data-magicpath-path="CareerPath.tsx">
                <Compass className="h-5 w-5 text-white" strokeWidth={2.5} data-magicpath-id="120" data-magicpath-path="CareerPath.tsx" />
              </SortableContainer>
              <span className="text-base font-bold text-neutral-900" data-magicpath-id="121" data-magicpath-path="CareerPath.tsx">
                CareerBox
              </span>
            </SortableContainer>
            <SortableContainer dndKitId="b24ec4d3-2929-4a70-9489-91a3d5cb89ab" containerType="regular" prevTag="div" className="flex items-center flex-wrap justify-center gap-6 sm:gap-8 text-sm text-neutral-600" data-magicpath-id="122" data-magicpath-path="CareerPath.tsx">
              <a href="#" className="hover:text-neutral-900 transition-colors duration-200" data-magicpath-id="123" data-magicpath-path="CareerPath.tsx">
                <span data-magicpath-id="124" data-magicpath-path="CareerPath.tsx">Privacy</span>
              </a>
              <a href="#" className="hover:text-neutral-900 transition-colors duration-200" data-magicpath-id="125" data-magicpath-path="CareerPath.tsx">
                <span data-magicpath-id="126" data-magicpath-path="CareerPath.tsx">Terms</span>
              </a>
              <a href="#" className="hover:text-neutral-900 transition-colors duration-200" data-magicpath-id="127" data-magicpath-path="CareerPath.tsx">
                <span data-magicpath-id="128" data-magicpath-path="CareerPath.tsx">Contact</span>
              </a>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
}