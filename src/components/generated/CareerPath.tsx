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
  mpid: "58986753-0b39-4721-8ddd-b7d223346f2a"
}, {
  id: "skills-2",
  icon: "trending",
  title: "Skills Gap Analysis",
  description: "See exactly which skills you need for your target role. Get a clear roadmap from where you are to where you want to be.",
  mpid: "d50f7b15-4e7b-4128-96c0-8be88dcea958"
}, {
  id: "expert-3",
  icon: "users",
  title: "Expert Guidance",
  description: "Submit questions to industry experts monthly. Get personalized advice tailored to your career goals and profile.",
  mpid: "311381a3-2158-4df4-a662-fceea56a2ec0"
}, {
  id: "cv-4",
  icon: "file",
  title: "Professional CV Builder",
  description: "Create stunning CVs with our modern templates. Download polished, ATS-friendly PDFs that get you noticed.",
  mpid: "3723c14e-7c25-4eb4-b733-c36960d41af7"
}] as const;
const ARCHETYPE_DATA = [{
  id: "arch-1",
  name: "Creator-Connector",
  color: "from-violet-500 to-purple-600",
  mpid: "3a5587e8-6853-4ff0-afc3-3bca8641db81"
}, {
  id: "arch-2",
  name: "Analytical Problem-Solver",
  color: "from-blue-500 to-cyan-600",
  mpid: "a45ab321-fb09-44d9-b70b-89c32f178aeb"
}, {
  id: "arch-3",
  name: "Strategic Builder",
  color: "from-emerald-500 to-teal-600",
  mpid: "b93106ee-f881-4dad-8af5-b2fd14c22125"
}, {
  id: "arch-4",
  name: "Helper-Healer",
  color: "from-rose-500 to-pink-600",
  mpid: "f4468652-e39d-4e80-8216-1a96f19efbe9"
}, {
  id: "arch-5",
  name: "Independent Maker",
  color: "from-amber-500 to-orange-600",
  mpid: "fa736daa-2a55-4486-80cc-b6bb1f1e2a8a"
}, {
  id: "arch-6",
  name: "Systematic Organizer",
  color: "from-indigo-500 to-blue-600",
  mpid: "8d7801f0-4dda-420b-9e07-43385937c0a5"
}] as const;
const PRICING_FEATURES = [{
  id: "price-1",
  text: "20-question Ikigai assessment",
  mpid: "7e4a5089-a60a-4a79-b715-00ce16a932ce"
}, {
  id: "price-2",
  text: "Personalized archetype profile",
  mpid: "4aef0201-6346-4359-bba1-f78bc57c46d7"
}, {
  id: "price-3",
  text: "Skills gap analysis for any role",
  mpid: "a5a3c9d5-442d-40ab-8797-833f7ed4caea"
}, {
  id: "price-4",
  text: "Priority learning pathway",
  mpid: "e67ab332-995c-475b-800a-ed1302f2830c"
}, {
  id: "price-5",
  text: "Expert Q&A (1 question/month)",
  mpid: "9fd3eef6-8fd2-42ec-a936-a6cccf569fcf"
}, {
  id: "price-6",
  text: "Professional CV builder",
  mpid: "3feff926-d6d9-45be-a1c0-7d4a19db1ff1"
}, {
  id: "price-7",
  text: "Curated job matches",
  mpid: "aee6b4bf-798c-46e2-a064-39ed3f5e7d55"
}, {
  id: "price-8",
  text: "Downloadable career PDF",
  mpid: "8cf7c11e-3fc4-4aa9-950d-4521e6867628"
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
  return <SortableContainer dndKitId="47b66713-40f9-4ae9-992f-83841c58ae0e" containerType="regular" prevTag="div" className="min-h-screen bg-white" data-magicpath-id="0" data-magicpath-path="CareerPath.tsx">
      {/* Navigation */}
      <SortableContainer dndKitId="0b77003e-6e47-4b22-a070-e5a5d1a567e2" containerType="regular" prevTag="nav" className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-2xl border-b border-neutral-100/50" data-magicpath-id="1" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="b8f5379e-7b45-420f-8b49-f4570dbdbe5b" containerType="regular" prevTag="div" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-5" data-magicpath-id="2" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="bc3d3a4b-686a-470c-8fb0-ac5ea112ad38" containerType="regular" prevTag="div" className="flex items-center justify-between" data-magicpath-id="3" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="58d23b56-0369-41fd-90dd-d21575a6c9cd" containerType="regular" prevTag="div" className="flex items-center gap-2.5" data-magicpath-id="4" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="9e7875cc-ba04-4ddd-b7d3-3b7f910caf49" containerType="regular" prevTag="div" className="relative" data-magicpath-id="5" data-magicpath-path="CareerPath.tsx">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-xl blur-md opacity-30" data-magicpath-id="6" data-magicpath-path="CareerPath.tsx"></div>
                <SortableContainer dndKitId="9a85192c-08c4-4237-8560-bd2e205b7611" containerType="regular" prevTag="div" className="relative w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl flex items-center justify-center" data-magicpath-id="7" data-magicpath-path="CareerPath.tsx">
                  <Compass className="h-5 w-5 text-white" strokeWidth={2.5} data-magicpath-id="8" data-magicpath-path="CareerPath.tsx" />
                </SortableContainer>
              </SortableContainer>
              <span className="text-xl font-bold tracking-tight text-neutral-900" data-magicpath-id="9" data-magicpath-path="CareerPath.tsx">
                CareerBox
              </span>
            </SortableContainer>
            <SortableContainer dndKitId="ed93f21d-ed21-4484-aa4b-e4c2c898d900" containerType="regular" prevTag="button" className="px-5 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors duration-200" data-magicpath-id="10" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="11" data-magicpath-path="CareerPath.tsx">Sign in</span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Hero Section */}
      <SortableContainer dndKitId="65054fd3-aab3-4115-9425-096675e7a495" containerType="regular" prevTag="section" className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-12" data-magicpath-id="12" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="2fecd815-cffb-44af-9c76-fddcbfc70f46" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="13" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="68259173-f1db-439c-80ef-8807beb42181" containerType="regular" prevTag="div" className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8" data-magicpath-id="14" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="429831ae-a511-421b-8168-03e308e22f89" containerType="regular" prevTag="div" className="inline-flex items-center gap-2 px-4 py-2 bg-violet-50 rounded-full border border-violet-100" data-magicpath-id="15" data-magicpath-path="CareerPath.tsx">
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

            <SortableContainer dndKitId="680198d3-a11e-4728-ac43-19e56fbdd4e3" containerType="regular" prevTag="div" className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 px-4" data-magicpath-id="23" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="12de8e60-4a19-44a8-a543-0a3c954abe6f" containerType="regular" prevTag="button" className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" data-magicpath-id="24" data-magicpath-path="CareerPath.tsx">
                <span className="flex items-center justify-center gap-2" data-magicpath-id="25" data-magicpath-path="CareerPath.tsx">
                  <span data-magicpath-id="26" data-magicpath-path="CareerPath.tsx">Start free assessment</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="27" data-magicpath-path="CareerPath.tsx" />
                </span>
              </SortableContainer>
              <SortableContainer dndKitId="ef32ed4d-2684-4130-8f5d-87fda6fb5063" containerType="regular" prevTag="button" className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-900 rounded-2xl font-semibold text-base border-2 border-neutral-200 hover:border-neutral-300 transition-all duration-300 hover:-translate-y-0.5" data-magicpath-id="28" data-magicpath-path="CareerPath.tsx">
                <span data-magicpath-id="29" data-magicpath-path="CareerPath.tsx">See how it works</span>
              </SortableContainer>
            </SortableContainer>

            <p className="text-sm text-neutral-400 pt-2" data-magicpath-id="30" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="31" data-magicpath-path="CareerPath.tsx">Free assessment · Upgrade for £9/month</span>
            </p>
          </SortableContainer>

          {/* Hero Visual - Ikigai Archetypes */}
          <SortableContainer dndKitId="c938629c-ad3f-445c-afe3-49a8006f5216" containerType="regular" prevTag="div" className="mt-16 sm:mt-24 max-w-5xl mx-auto px-4" data-magicpath-id="32" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="0946bffb-645f-4e76-8a87-7b78a8d1e57f" containerType="regular" prevTag="div" className="bg-gradient-to-br from-neutral-50 via-white to-violet-50/30 rounded-3xl p-6 sm:p-10 lg:p-12 border border-neutral-200/60 shadow-2xl shadow-neutral-900/5" data-magicpath-id="33" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="6306492d-3b66-45fd-9229-550e1e2bdfce" containerType="regular" prevTag="div" className="text-center space-y-4 mb-8 sm:mb-10" data-magicpath-id="34" data-magicpath-path="CareerPath.tsx">
                <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider" data-magicpath-id="35" data-magicpath-path="CareerPath.tsx">
                  <span data-magicpath-id="36" data-magicpath-path="CareerPath.tsx">Your Archetype</span>
                </h3>
                <SortableContainer dndKitId="866d2753-07d8-43f1-8b8d-6556ed917abb" containerType="collection" prevTag="div" className="h-16 sm:h-20 flex items-center justify-center" data-magicpath-id="37" data-magicpath-path="CareerPath.tsx">
                  {ARCHETYPE_DATA.map((archetype, index) => <h2 key={archetype.id} className={`text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r ${archetype.color} bg-clip-text text-transparent absolute transition-all duration-700 ${index === activeArchetype ? "opacity-100 scale-100" : "opacity-0 scale-95"}`} data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="38" data-magicpath-path="CareerPath.tsx">
                      <span data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-field="name:unknown" data-magicpath-id="39" data-magicpath-path="CareerPath.tsx">{archetype.name}</span>
                    </h2>)}
                </SortableContainer>
              </SortableContainer>

              {/* Archetype Pills */}
              <SortableContainer dndKitId="574a1be6-a0dc-43ff-9e6a-4a84211bd02d" containerType="collection" prevTag="div" className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4" data-magicpath-id="40" data-magicpath-path="CareerPath.tsx">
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
      <SortableContainer dndKitId="854a4b6e-6604-4b8d-b424-be5868bbf01d" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 bg-neutral-50/50" data-magicpath-id="46" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="65a5e2dd-b959-484d-b1e7-bf3add3e8753" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="47" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="65de6eb3-2a47-45d1-92b3-a3ba75ba0e53" containerType="regular" prevTag="div" className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20" data-magicpath-id="48" data-magicpath-path="CareerPath.tsx">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="49" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="50" data-magicpath-path="CareerPath.tsx">Everything you need</span>
            </h2>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-light px-4" data-magicpath-id="51" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="52" data-magicpath-path="CareerPath.tsx">A complete toolkit for career clarity and growth.</span>
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="206b21d1-1c46-415d-937d-39bb0666680d" containerType="collection" prevTag="div" className="grid sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10" data-magicpath-id="53" data-magicpath-path="CareerPath.tsx">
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
      <SortableContainer dndKitId="57338786-f006-477a-9568-2b9552ed613e" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12" data-magicpath-id="63" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="cee99d7b-9b75-48cb-af3e-f098a24c4696" containerType="regular" prevTag="div" className="max-w-6xl mx-auto" data-magicpath-id="64" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="709ff6ce-96ab-4193-82b0-b2f91917c530" containerType="regular" prevTag="div" className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20" data-magicpath-id="65" data-magicpath-path="CareerPath.tsx">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="66" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="67" data-magicpath-path="CareerPath.tsx">Your journey in 4 steps</span>
            </h2>
          </SortableContainer>

          <SortableContainer dndKitId="d7133908-ded6-44a2-97b1-f75de42bc06f" containerType="collection" prevTag="div" className="space-y-6 sm:space-y-8" data-magicpath-id="68" data-magicpath-path="CareerPath.tsx">
            {[{
            id: "step-1",
            number: "01",
            title: "Take the Ikigai Assessment",
            description: "Complete our 20-question profile to discover your unique archetype and recommended career paths.",
            mpid: "83a2e788-9900-4ed8-9804-47a6e4c3db75"
          }, {
            id: "step-2",
            number: "02",
            title: "Identify Your Skills Gaps",
            description: "Enter your target role and current skills. See exactly what you need to learn to get there.",
            mpid: "ed19a3fc-a59d-4854-8ce1-729bf3bca2d2"
          }, {
            id: "step-3",
            number: "03",
            title: "Follow Your Learning Path",
            description: "Get prioritized course recommendations and a clear roadmap to build future-proof skills.",
            mpid: "cf223bea-d7c3-4c85-911d-212178b5aa27"
          }, {
            id: "step-4",
            number: "04",
            title: "Get Expert Support",
            description: "Ask questions, build your CV, and discover curated job matches tailored to your profile.",
            mpid: "f3b9f967-f195-4d4b-b0eb-16464ca4c9c9"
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
      <SortableContainer dndKitId="7142bd1a-e0b8-4db7-b6fc-81cf66ff0248" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-white via-violet-50/30 to-white" data-magicpath-id="78" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="6c619dd4-21f8-49b5-9b97-662c0b81826b" containerType="regular" prevTag="div" className="max-w-4xl mx-auto" data-magicpath-id="79" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="555b78c7-6b54-440f-888e-001efde23e66" containerType="regular" prevTag="div" className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16" data-magicpath-id="80" data-magicpath-path="CareerPath.tsx">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="81" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="82" data-magicpath-path="CareerPath.tsx">Simple, transparent pricing</span>
            </h2>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-light px-4" data-magicpath-id="83" data-magicpath-path="CareerPath.tsx">
              <span data-magicpath-id="84" data-magicpath-path="CareerPath.tsx">Start free. Upgrade anytime to unlock your full potential.</span>
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="94689901-32c9-4f6b-b6a9-7c860617410a" containerType="regular" prevTag="div" className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border-2 border-violet-200 shadow-2xl shadow-violet-500/10" data-magicpath-id="85" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="76e80dd1-68aa-4464-aceb-a4bb9321f68b" containerType="regular" prevTag="div" className="text-center space-y-6 sm:space-y-8 mb-8 sm:mb-10" data-magicpath-id="86" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="673beaa3-8d6f-4594-85e6-1dde701cf439" containerType="regular" prevTag="div" className="inline-flex items-center gap-2 px-4 py-2 bg-violet-50 rounded-full border border-violet-100" data-magicpath-id="87" data-magicpath-path="CareerPath.tsx">
                <Target className="h-4 w-4 text-violet-600" data-magicpath-id="88" data-magicpath-path="CareerPath.tsx" />
                <span className="text-sm font-semibold text-violet-900" data-magicpath-id="89" data-magicpath-path="CareerPath.tsx">
                  STANDARD PLAN
                </span>
              </SortableContainer>
              <SortableContainer dndKitId="a0ca152b-81b2-40c4-a0d2-1b89df10fd99" containerType="regular" prevTag="div" className="space-y-2" data-magicpath-id="90" data-magicpath-path="CareerPath.tsx">
                <SortableContainer dndKitId="7a8276d7-621a-40c4-b77a-be1365e90aad" containerType="regular" prevTag="div" className="flex items-end justify-center gap-2" data-magicpath-id="91" data-magicpath-path="CareerPath.tsx">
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

            <SortableContainer dndKitId="f3696b91-10ee-48af-b339-8e124e93aea1" containerType="collection" prevTag="div" className="space-y-4 mb-8 sm:mb-10" data-magicpath-id="96" data-magicpath-path="CareerPath.tsx">
              {PRICING_FEATURES.map(feature => <div key={feature.id} className="flex items-start gap-3 sm:gap-4" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="97" data-magicpath-path="CareerPath.tsx">
                  <CheckCircle2 className="h-6 w-6 text-violet-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="98" data-magicpath-path="CareerPath.tsx" />
                  <span className="text-base sm:text-lg text-neutral-700" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-field="text:unknown" data-magicpath-id="99" data-magicpath-path="CareerPath.tsx">
                    {feature.text}
                  </span>
                </div>)}
            </SortableContainer>

            <SortableContainer dndKitId="ec637b3a-dbfd-4e2a-9dfa-b3e44b409094" containerType="regular" prevTag="button" className="w-full group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base sm:text-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" data-magicpath-id="100" data-magicpath-path="CareerPath.tsx">
              <span className="flex items-center justify-center gap-2" data-magicpath-id="101" data-magicpath-path="CareerPath.tsx">
                <span data-magicpath-id="102" data-magicpath-path="CareerPath.tsx">Start free assessment</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="103" data-magicpath-path="CareerPath.tsx" />
              </span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* CTA Section */}
      <SortableContainer dndKitId="6d192e19-9a8d-489a-98cd-d8651537f665" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12" data-magicpath-id="104" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="8788620a-f2bd-48ef-94e6-1e45cb544135" containerType="regular" prevTag="div" className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8" data-magicpath-id="105" data-magicpath-path="CareerPath.tsx">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="106" data-magicpath-path="CareerPath.tsx">
            <span data-magicpath-id="107" data-magicpath-path="CareerPath.tsx">Ready to find your path?</span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed font-light px-4" data-magicpath-id="108" data-magicpath-path="CareerPath.tsx">
            <span data-magicpath-id="109" data-magicpath-path="CareerPath.tsx">Join thousands building future-proof careers they love.</span>
          </p>
          <SortableContainer dndKitId="aba027ea-2e80-4aaa-8854-3d0dccf96658" containerType="regular" prevTag="div" className="pt-4" data-magicpath-id="110" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="b6170f85-9a61-47f0-8e77-db36a5b126ee" containerType="regular" prevTag="button" className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base sm:text-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" data-magicpath-id="111" data-magicpath-path="CareerPath.tsx">
              <span className="flex items-center justify-center gap-2" data-magicpath-id="112" data-magicpath-path="CareerPath.tsx">
                <span data-magicpath-id="113" data-magicpath-path="CareerPath.tsx">Get started free</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="114" data-magicpath-path="CareerPath.tsx" />
              </span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="ae406f99-2e1b-4964-947f-89c4916ed28b" containerType="regular" prevTag="footer" className="py-10 sm:py-12 px-4 sm:px-6 lg:px-12 border-t border-neutral-100" data-magicpath-id="115" data-magicpath-path="CareerPath.tsx">
        <SortableContainer dndKitId="f49f86d7-fff9-4e10-8f6e-d98b518c0b82" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="116" data-magicpath-path="CareerPath.tsx">
          <SortableContainer dndKitId="ab61c9c5-597f-41c6-9cc8-10aadd3a7f4e" containerType="regular" prevTag="div" className="flex flex-col sm:flex-row items-center justify-between gap-6" data-magicpath-id="117" data-magicpath-path="CareerPath.tsx">
            <SortableContainer dndKitId="9002f144-dae9-4273-8ede-5bdd228e7883" containerType="regular" prevTag="div" className="flex items-center gap-2.5" data-magicpath-id="118" data-magicpath-path="CareerPath.tsx">
              <SortableContainer dndKitId="527c0ea0-2657-48f5-8429-6cd0aba672cd" containerType="regular" prevTag="div" className="w-9 h-9 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl flex items-center justify-center" data-magicpath-id="119" data-magicpath-path="CareerPath.tsx">
                <Compass className="h-5 w-5 text-white" strokeWidth={2.5} data-magicpath-id="120" data-magicpath-path="CareerPath.tsx" />
              </SortableContainer>
              <span className="text-base font-bold text-neutral-900" data-magicpath-id="121" data-magicpath-path="CareerPath.tsx">
                CareerBox
              </span>
            </SortableContainer>
            <SortableContainer dndKitId="e4671caa-393e-49f9-8fb0-bf9bcdcd7565" containerType="regular" prevTag="div" className="flex items-center flex-wrap justify-center gap-6 sm:gap-8 text-sm text-neutral-600" data-magicpath-id="122" data-magicpath-path="CareerPath.tsx">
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