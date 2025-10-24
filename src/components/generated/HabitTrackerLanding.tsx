"use client";

import { SortableContainer } from "@/dnd-kit/SortableContainer";
import * as React from "react";
import { Compass, ArrowRight, Target, TrendingUp, Users, FileText, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
export interface CareerBoxLandingProps {
  mpid?: string;
}
const FEATURE_DATA = [{
  id: "ikigai-1",
  icon: "compass",
  title: "Ikigai Assessment",
  description: "Discover your unique archetype through our 20-question profiling system. Understand what you love, what you're good at, what the world needs, and what you can be paid for.",
  mpid: "23fcfb70-48dc-4906-ad06-3e02fdeedb84"
}, {
  id: "skills-2",
  icon: "trending",
  title: "Skills Gap Analysis",
  description: "See exactly which skills you need for your target role. Get a clear roadmap from where you are to where you want to be.",
  mpid: "e8db1340-9b23-4ae9-a7ff-5bf89691bed5"
}, {
  id: "expert-3",
  icon: "users",
  title: "Expert Guidance",
  description: "Submit questions to industry experts monthly. Get personalized advice tailored to your career goals and profile.",
  mpid: "2b46539e-d08a-4564-9150-be88a969e164"
}, {
  id: "cv-4",
  icon: "file",
  title: "Professional CV Builder",
  description: "Create stunning CVs with our modern templates. Download polished, ATS-friendly PDFs that get you noticed.",
  mpid: "9634e4cb-0e46-4420-bfc0-7af7ca7eea99"
}] as const;
const ARCHETYPE_DATA = [{
  id: "arch-1",
  name: "Creator-Connector",
  color: "from-violet-500 to-purple-600",
  mpid: "7ddee69a-02eb-4ed6-b3a9-dc94f8191f81"
}, {
  id: "arch-2",
  name: "Analytical Problem-Solver",
  color: "from-blue-500 to-cyan-600",
  mpid: "a2536947-3195-41de-9279-69590710aec6"
}, {
  id: "arch-3",
  name: "Strategic Builder",
  color: "from-emerald-500 to-teal-600",
  mpid: "773005d5-6614-40cd-8ff2-2ac32b398d2c"
}, {
  id: "arch-4",
  name: "Helper-Healer",
  color: "from-rose-500 to-pink-600",
  mpid: "013d1cb1-a781-4a9c-9015-c2ef09692d93"
}, {
  id: "arch-5",
  name: "Independent Maker",
  color: "from-amber-500 to-orange-600",
  mpid: "6e27107c-e4bd-4ade-a5c2-fdbc9051fb1c"
}, {
  id: "arch-6",
  name: "Systematic Organizer",
  color: "from-indigo-500 to-blue-600",
  mpid: "dc89a470-3c72-43fe-88cb-180b5043ac37"
}] as const;
const PRICING_FEATURES = [{
  id: "price-1",
  text: "20-question Ikigai assessment",
  mpid: "d6d6314c-704e-4c4d-a873-1640208784e1"
}, {
  id: "price-2",
  text: "Personalized archetype profile",
  mpid: "b397bf44-ea03-448f-8ccf-6c3beeecfa6f"
}, {
  id: "price-3",
  text: "Skills gap analysis for any role",
  mpid: "1e46ab53-0f97-4772-ae6a-9aaf105b9b16"
}, {
  id: "price-4",
  text: "Priority learning pathway",
  mpid: "2db8b8f0-ab2b-4f74-ac43-4eb91278f4e2"
}, {
  id: "price-5",
  text: "Expert Q&A (1 question/month)",
  mpid: "2802fe0e-3c25-47fd-ac96-5f2a8db1522f"
}, {
  id: "price-6",
  text: "Professional CV builder",
  mpid: "5b563f57-7d8e-496a-bb39-696e7eb72a76"
}, {
  id: "price-7",
  text: "Curated job matches",
  mpid: "1bcb1779-d9f6-4f18-844c-85cec3efecfb"
}, {
  id: "price-8",
  text: "Downloadable career PDF",
  mpid: "daae809a-88fb-4f97-b1cc-77c52099b916"
}] as const;
export default function CareerBoxLanding(_props: CareerBoxLandingProps) {
  const [activeArchetype, setActiveArchetype] = React.useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveArchetype(prev => (prev + 1) % ARCHETYPE_DATA.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);
  return <SortableContainer dndKitId="eb2b955d-cd0b-4120-8ea2-cf6b28b40193" containerType="regular" prevTag="div" className="min-h-screen bg-white" data-magicpath-id="0" data-magicpath-path="HabitTrackerLanding.tsx">
      {/* Navigation */}
      <SortableContainer dndKitId="9be86599-50fe-4b06-9c07-34d7ee637196" containerType="regular" prevTag="nav" className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-2xl border-b border-neutral-100/50" data-magicpath-id="1" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="d2a5961d-a552-427a-a158-8a27d0d24846" containerType="regular" prevTag="div" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-5" data-magicpath-id="2" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="1e9f06ee-0ad0-4352-8b20-d8ab151fea2a" containerType="regular" prevTag="div" className="flex items-center justify-between" data-magicpath-id="3" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="cbad8462-d63f-4f74-842e-c3955ae40004" containerType="regular" prevTag="div" className="flex items-center gap-2.5" data-magicpath-id="4" data-magicpath-path="HabitTrackerLanding.tsx">
              <SortableContainer dndKitId="d0cac99f-d594-4c87-9d9d-75afb97f220a" containerType="regular" prevTag="div" className="relative" data-magicpath-id="5" data-magicpath-path="HabitTrackerLanding.tsx">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-xl blur-md opacity-30" data-magicpath-id="6" data-magicpath-path="HabitTrackerLanding.tsx"></div>
                <SortableContainer dndKitId="2308209f-4ffe-4b49-98ab-5425fce605c2" containerType="regular" prevTag="div" className="relative w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl flex items-center justify-center" data-magicpath-id="7" data-magicpath-path="HabitTrackerLanding.tsx">
                  <Compass className="h-5 w-5 text-white" strokeWidth={2.5} data-magicpath-id="8" data-magicpath-path="HabitTrackerLanding.tsx" />
                </SortableContainer>
              </SortableContainer>
              <span className="text-xl font-bold tracking-tight text-neutral-900" data-magicpath-id="9" data-magicpath-path="HabitTrackerLanding.tsx">
                CareerBox
              </span>
            </SortableContainer>
            <SortableContainer dndKitId="57b7aeae-e1e0-428c-b8a4-c1a5e85d29c9" containerType="regular" prevTag="button" className="px-5 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors duration-200" data-magicpath-id="10" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="11" data-magicpath-path="HabitTrackerLanding.tsx">Sign in</span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Hero Section */}
      <SortableContainer dndKitId="0cc87c50-f217-4f61-a8c1-48e3a8eb8984" containerType="regular" prevTag="section" className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-12" data-magicpath-id="12" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="8e81b3dc-f4f5-4a3c-9fe2-76fac5de1d7f" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="13" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="56d87b40-31f3-4758-92cb-1cbad6030be0" containerType="regular" prevTag="div" className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8" data-magicpath-id="14" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="cccb4203-e0c3-4534-bd78-5bbbe8a9f47d" containerType="regular" prevTag="div" className="inline-flex items-center gap-2 px-4 py-2 bg-violet-50 rounded-full border border-violet-100" data-magicpath-id="15" data-magicpath-path="HabitTrackerLanding.tsx">
              <Sparkles className="h-4 w-4 text-violet-600" />
              <span className="text-sm font-medium text-violet-900" data-magicpath-id="16" data-magicpath-path="HabitTrackerLanding.tsx">
                Find Your Career Path
              </span>
            </SortableContainer>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.08] px-4" data-magicpath-id="17" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="18" data-magicpath-path="HabitTrackerLanding.tsx">Discover your</span>
              <br data-magicpath-id="19" data-magicpath-path="HabitTrackerLanding.tsx" />
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent" data-magicpath-id="20" data-magicpath-path="HabitTrackerLanding.tsx">
                career purpose
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed font-light px-4" data-magicpath-id="21" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="22" data-magicpath-path="HabitTrackerLanding.tsx">Ikigai profiling, skills gap analysis, and expert guidance to build a future-proof career you'll love.</span>
            </p>

            <SortableContainer dndKitId="38b31ad0-9960-4247-955a-d5a85ce611c3" containerType="regular" prevTag="div" className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 px-4" data-magicpath-id="23" data-magicpath-path="HabitTrackerLanding.tsx">
              <SortableContainer dndKitId="0f7966bc-1d88-4c99-a51b-36e507ffad77" containerType="regular" prevTag="button" className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" data-magicpath-id="24" data-magicpath-path="HabitTrackerLanding.tsx">
                <span className="flex items-center justify-center gap-2" data-magicpath-id="25" data-magicpath-path="HabitTrackerLanding.tsx">
                  <span data-magicpath-id="26" data-magicpath-path="HabitTrackerLanding.tsx">Start free assessment</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="27" data-magicpath-path="HabitTrackerLanding.tsx" />
                </span>
              </SortableContainer>
              <SortableContainer dndKitId="1d19f35e-b0eb-4855-8345-ec8927bc5143" containerType="regular" prevTag="button" className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-900 rounded-2xl font-semibold text-base border-2 border-neutral-200 hover:border-neutral-300 transition-all duration-300 hover:-translate-y-0.5" data-magicpath-id="28" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="29" data-magicpath-path="HabitTrackerLanding.tsx">See how it works</span>
              </SortableContainer>
            </SortableContainer>

            <p className="text-sm text-neutral-400 pt-2" data-magicpath-id="30" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="31" data-magicpath-path="HabitTrackerLanding.tsx">Free assessment · Upgrade for £9/month</span>
            </p>
          </SortableContainer>

          {/* Hero Visual - Ikigai Archetypes */}
          <SortableContainer dndKitId="51820568-1622-4194-8ae5-f981f06bd5c6" containerType="regular" prevTag="div" className="mt-16 sm:mt-24 max-w-5xl mx-auto px-4" data-magicpath-id="32" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="077b1a14-8d5a-4756-bde1-69b319378ab4" containerType="regular" prevTag="div" className="bg-gradient-to-br from-neutral-50 via-white to-violet-50/30 rounded-3xl p-6 sm:p-10 lg:p-12 border border-neutral-200/60 shadow-2xl shadow-neutral-900/5" data-magicpath-id="33" data-magicpath-path="HabitTrackerLanding.tsx">
              <SortableContainer dndKitId="1861d8b4-6f0c-4fb6-a704-ec6e897f640a" containerType="regular" prevTag="div" className="text-center space-y-4 mb-8 sm:mb-10" data-magicpath-id="34" data-magicpath-path="HabitTrackerLanding.tsx">
                <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider" data-magicpath-id="35" data-magicpath-path="HabitTrackerLanding.tsx">
                  <span data-magicpath-id="36" data-magicpath-path="HabitTrackerLanding.tsx">Your Archetype</span>
                </h3>
                <SortableContainer dndKitId="927144e0-9a8e-49dc-bc5a-8ace20dae279" containerType="collection" prevTag="div" className="h-16 sm:h-20 flex items-center justify-center" data-magicpath-id="37" data-magicpath-path="HabitTrackerLanding.tsx">
                  {ARCHETYPE_DATA.map((archetype, index) => <h2 key={archetype.id} className={`text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r ${archetype.color} bg-clip-text text-transparent absolute transition-all duration-700 ${index === activeArchetype ? "opacity-100 scale-100" : "opacity-0 scale-95"}`} data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="38" data-magicpath-path="HabitTrackerLanding.tsx">
                      <span data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-field="name:unknown" data-magicpath-id="39" data-magicpath-path="HabitTrackerLanding.tsx">{archetype.name}</span>
                    </h2>)}
                </SortableContainer>
              </SortableContainer>

              {/* Archetype Pills */}
              <SortableContainer dndKitId="820329d9-2bae-49d6-b8fa-6d6a934c5dc7" containerType="collection" prevTag="div" className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4" data-magicpath-id="40" data-magicpath-path="HabitTrackerLanding.tsx">
                {ARCHETYPE_DATA.map((archetype, index) => <div key={archetype.id} className={`relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all duration-500 ${index === activeArchetype ? "scale-105 shadow-lg" : "scale-100"}`} data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="41" data-magicpath-path="HabitTrackerLanding.tsx">
                    <div className={`absolute inset-0 bg-gradient-to-br ${archetype.color} ${index === activeArchetype ? "opacity-100" : "opacity-60"} transition-opacity duration-500`} data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="42" data-magicpath-path="HabitTrackerLanding.tsx"></div>
                    <div className="relative z-10" data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="43" data-magicpath-path="HabitTrackerLanding.tsx">
                      <p className="text-xs sm:text-sm font-semibold text-white text-center leading-snug" data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-id="44" data-magicpath-path="HabitTrackerLanding.tsx">
                        <span data-magicpath-uuid={(archetype as any)["mpid"] ?? "unsafe"} data-magicpath-field="name:unknown" data-magicpath-id="45" data-magicpath-path="HabitTrackerLanding.tsx">{archetype.name}</span>
                      </p>
                    </div>
                  </div>)}
              </SortableContainer>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Features Section */}
      <SortableContainer dndKitId="058c999b-147b-4d96-b647-e14f57c2182d" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 bg-neutral-50/50" data-magicpath-id="46" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="31932786-7421-4854-b24b-8279c37a3d0e" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="47" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="4bf96f98-9f48-48ee-a660-8daf042fee0a" containerType="regular" prevTag="div" className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20" data-magicpath-id="48" data-magicpath-path="HabitTrackerLanding.tsx">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="49" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="50" data-magicpath-path="HabitTrackerLanding.tsx">Everything you need</span>
            </h2>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-light px-4" data-magicpath-id="51" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="52" data-magicpath-path="HabitTrackerLanding.tsx">A complete toolkit for career clarity and growth.</span>
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="bc00017b-798d-4abe-ae97-4e33ea5ce56c" containerType="collection" prevTag="div" className="grid sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10" data-magicpath-id="53" data-magicpath-path="HabitTrackerLanding.tsx">
            {FEATURE_DATA.map(feature => {
            const iconMap = {
              compass: Compass,
              trending: TrendingUp,
              users: Users,
              file: FileText
            };
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return <div key={feature.id} className="group bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-neutral-200/60 hover:border-violet-200 transition-all duration-300 hover:shadow-xl hover:shadow-neutral-900/5 hover:-translate-y-1" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="54" data-magicpath-path="HabitTrackerLanding.tsx">
                  <div className="space-y-5" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="55" data-magicpath-path="HabitTrackerLanding.tsx">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="56" data-magicpath-path="HabitTrackerLanding.tsx">
                      <Icon className="h-7 w-7 text-violet-600" strokeWidth={2} data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="57" data-magicpath-path="HabitTrackerLanding.tsx" />
                    </div>
                    <div className="space-y-3" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="58" data-magicpath-path="HabitTrackerLanding.tsx">
                      <h3 className="text-xl sm:text-2xl font-bold text-neutral-900" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="59" data-magicpath-path="HabitTrackerLanding.tsx">
                        <span data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-field="title:unknown" data-magicpath-id="60" data-magicpath-path="HabitTrackerLanding.tsx">{feature.title}</span>
                      </h3>
                      <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-light" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="61" data-magicpath-path="HabitTrackerLanding.tsx">
                        <span data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:unknown" data-magicpath-id="62" data-magicpath-path="HabitTrackerLanding.tsx">{feature.description}</span>
                      </p>
                    </div>
                  </div>
                </div>;
          })}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* How It Works */}
      <SortableContainer dndKitId="75aba7d1-f967-44b5-bbe2-dbf98f274587" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12" data-magicpath-id="63" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="c7191264-4551-42b5-b7e9-a5be67608be6" containerType="regular" prevTag="div" className="max-w-6xl mx-auto" data-magicpath-id="64" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="f61bd31c-9695-4b16-89f8-192dba7dec9f" containerType="regular" prevTag="div" className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20" data-magicpath-id="65" data-magicpath-path="HabitTrackerLanding.tsx">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="66" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="67" data-magicpath-path="HabitTrackerLanding.tsx">Your journey in 4 steps</span>
            </h2>
          </SortableContainer>

          <SortableContainer dndKitId="bc8c4554-e12c-4532-8b88-d856afc1d42e" containerType="collection" prevTag="div" className="space-y-6 sm:space-y-8" data-magicpath-id="68" data-magicpath-path="HabitTrackerLanding.tsx">
            {[{
            id: "step-1",
            number: "01",
            title: "Take the Ikigai Assessment",
            description: "Complete our 20-question profile to discover your unique archetype and recommended career paths.",
            mpid: "ec32b62b-ed95-459a-9518-41fb4b6d7eec"
          }, {
            id: "step-2",
            number: "02",
            title: "Identify Your Skills Gaps",
            description: "Enter your target role and current skills. See exactly what you need to learn to get there.",
            mpid: "2e253204-47e3-4956-99a4-85bf5b8c88fe"
          }, {
            id: "step-3",
            number: "03",
            title: "Follow Your Learning Path",
            description: "Get prioritized course recommendations and a clear roadmap to build future-proof skills.",
            mpid: "6f68971f-f392-4fff-b8f5-6989fe3e0f73"
          }, {
            id: "step-4",
            number: "04",
            title: "Get Expert Support",
            description: "Ask questions, build your CV, and discover curated job matches tailored to your profile.",
            mpid: "2d41b6bb-2e28-4557-ab99-ceac0e9b5234"
          }].map((step, index) => <div key={step.id} className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start bg-gradient-to-br from-white to-neutral-50 rounded-3xl p-6 sm:p-8 lg:p-10 border border-neutral-200/60" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="69" data-magicpath-path="HabitTrackerLanding.tsx">
                <div className="flex-shrink-0" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="70" data-magicpath-path="HabitTrackerLanding.tsx">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="71" data-magicpath-path="HabitTrackerLanding.tsx">
                    <span className="text-2xl sm:text-3xl font-bold text-white" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-field="number:unknown" data-magicpath-id="72" data-magicpath-path="HabitTrackerLanding.tsx">
                      {step.number}
                    </span>
                  </div>
                </div>
                <div className="space-y-2 sm:space-y-3 flex-1" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="73" data-magicpath-path="HabitTrackerLanding.tsx">
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="74" data-magicpath-path="HabitTrackerLanding.tsx">
                    <span data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-field="title:unknown" data-magicpath-id="75" data-magicpath-path="HabitTrackerLanding.tsx">{step.title}</span>
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-light" data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-id="76" data-magicpath-path="HabitTrackerLanding.tsx">
                    <span data-magicpath-uuid={(step as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:unknown" data-magicpath-id="77" data-magicpath-path="HabitTrackerLanding.tsx">{step.description}</span>
                  </p>
                </div>
              </div>)}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Pricing Section */}
      <SortableContainer dndKitId="96ade82f-f621-4f4f-921b-3c436d2d3442" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-white via-violet-50/30 to-white" data-magicpath-id="78" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="849ada99-dfeb-4413-b6d9-2d1c1c6a4853" containerType="regular" prevTag="div" className="max-w-4xl mx-auto" data-magicpath-id="79" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="a271993b-7abf-4b7d-ab53-ce1e2f12148b" containerType="regular" prevTag="div" className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16" data-magicpath-id="80" data-magicpath-path="HabitTrackerLanding.tsx">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="81" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="82" data-magicpath-path="HabitTrackerLanding.tsx">Simple, transparent pricing</span>
            </h2>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto font-light px-4" data-magicpath-id="83" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="84" data-magicpath-path="HabitTrackerLanding.tsx">Start free. Upgrade anytime to unlock your full potential.</span>
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="2e91a22c-f25a-4848-af6f-86ee8f7a64ca" containerType="regular" prevTag="div" className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border-2 border-violet-200 shadow-2xl shadow-violet-500/10" data-magicpath-id="85" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="e6ddb532-add0-4d90-80da-2e25d628f489" containerType="regular" prevTag="div" className="text-center space-y-6 sm:space-y-8 mb-8 sm:mb-10" data-magicpath-id="86" data-magicpath-path="HabitTrackerLanding.tsx">
              <SortableContainer dndKitId="351a167c-6320-4344-b719-2ee67ab548c1" containerType="regular" prevTag="div" className="inline-flex items-center gap-2 px-4 py-2 bg-violet-50 rounded-full border border-violet-100" data-magicpath-id="87" data-magicpath-path="HabitTrackerLanding.tsx">
                <Target className="h-4 w-4 text-violet-600" data-magicpath-id="88" data-magicpath-path="HabitTrackerLanding.tsx" />
                <span className="text-sm font-semibold text-violet-900" data-magicpath-id="89" data-magicpath-path="HabitTrackerLanding.tsx">
                  STANDARD PLAN
                </span>
              </SortableContainer>
              <SortableContainer dndKitId="9d0a58bb-0613-49b4-a6a5-138ce483bb46" containerType="regular" prevTag="div" className="space-y-2" data-magicpath-id="90" data-magicpath-path="HabitTrackerLanding.tsx">
                <SortableContainer dndKitId="af47c288-cd46-44e1-b18a-977275097884" containerType="regular" prevTag="div" className="flex items-end justify-center gap-2" data-magicpath-id="91" data-magicpath-path="HabitTrackerLanding.tsx">
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-bold text-neutral-900" data-magicpath-id="92" data-magicpath-path="HabitTrackerLanding.tsx">
                    £9
                  </span>
                  <span className="text-2xl sm:text-3xl text-neutral-500 font-light pb-2 sm:pb-3" data-magicpath-id="93" data-magicpath-path="HabitTrackerLanding.tsx">
                    /month
                  </span>
                </SortableContainer>
                <p className="text-base sm:text-lg text-neutral-600" data-magicpath-id="94" data-magicpath-path="HabitTrackerLanding.tsx">
                  <span data-magicpath-id="95" data-magicpath-path="HabitTrackerLanding.tsx">Everything you need to succeed</span>
                </p>
              </SortableContainer>
            </SortableContainer>

            <SortableContainer dndKitId="fb663fc7-5c19-4cad-abd5-42ffee983b4b" containerType="collection" prevTag="div" className="space-y-4 mb-8 sm:mb-10" data-magicpath-id="96" data-magicpath-path="HabitTrackerLanding.tsx">
              {PRICING_FEATURES.map(feature => <div key={feature.id} className="flex items-start gap-3 sm:gap-4" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="97" data-magicpath-path="HabitTrackerLanding.tsx">
                  <CheckCircle2 className="h-6 w-6 text-violet-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="98" data-magicpath-path="HabitTrackerLanding.tsx" />
                  <span className="text-base sm:text-lg text-neutral-700" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-field="text:unknown" data-magicpath-id="99" data-magicpath-path="HabitTrackerLanding.tsx">
                    {feature.text}
                  </span>
                </div>)}
            </SortableContainer>

            <SortableContainer dndKitId="be4fe1d5-1c55-4c64-84cf-223bd393bd3e" containerType="regular" prevTag="button" className="w-full group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base sm:text-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" data-magicpath-id="100" data-magicpath-path="HabitTrackerLanding.tsx">
              <span className="flex items-center justify-center gap-2" data-magicpath-id="101" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="102" data-magicpath-path="HabitTrackerLanding.tsx">Start free assessment</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="103" data-magicpath-path="HabitTrackerLanding.tsx" />
              </span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* CTA Section */}
      <SortableContainer dndKitId="c02eeb92-0545-4730-b1bd-13d34300737d" containerType="regular" prevTag="section" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12" data-magicpath-id="104" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="92a3e2c5-a0f3-4bdf-8187-8d3dca925636" containerType="regular" prevTag="div" className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8" data-magicpath-id="105" data-magicpath-path="HabitTrackerLanding.tsx">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 px-4" data-magicpath-id="106" data-magicpath-path="HabitTrackerLanding.tsx">
            <span data-magicpath-id="107" data-magicpath-path="HabitTrackerLanding.tsx">Ready to find your path?</span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed font-light px-4" data-magicpath-id="108" data-magicpath-path="HabitTrackerLanding.tsx">
            <span data-magicpath-id="109" data-magicpath-path="HabitTrackerLanding.tsx">Join thousands building future-proof careers they love.</span>
          </p>
          <SortableContainer dndKitId="e40b4d85-b804-4e6c-88f5-2a5b27f8cdf6" containerType="regular" prevTag="div" className="pt-4" data-magicpath-id="110" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="cd177ed6-c3a1-44ea-b1ff-3b230bf1f2d4" containerType="regular" prevTag="button" className="w-full sm:w-auto group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl font-semibold text-base sm:text-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" data-magicpath-id="111" data-magicpath-path="HabitTrackerLanding.tsx">
              <span className="flex items-center justify-center gap-2" data-magicpath-id="112" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="113" data-magicpath-path="HabitTrackerLanding.tsx">Get started free</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="114" data-magicpath-path="HabitTrackerLanding.tsx" />
              </span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="5d4db5ce-b595-443c-9c84-2c4843776dff" containerType="regular" prevTag="footer" className="py-10 sm:py-12 px-4 sm:px-6 lg:px-12 border-t border-neutral-100" data-magicpath-id="115" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="fe7cf825-fa72-4ad9-9fd6-c14ac9fadd8a" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="116" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="bcd36efd-032d-481d-9881-8c6c1d61dde9" containerType="regular" prevTag="div" className="flex flex-col sm:flex-row items-center justify-between gap-6" data-magicpath-id="117" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="7a11e7ce-a375-4e94-bdfd-ecde831b5d01" containerType="regular" prevTag="div" className="flex items-center gap-2.5" data-magicpath-id="118" data-magicpath-path="HabitTrackerLanding.tsx">
              <SortableContainer dndKitId="d6465858-f67c-4cfd-8691-65148f83786f" containerType="regular" prevTag="div" className="w-9 h-9 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl flex items-center justify-center" data-magicpath-id="119" data-magicpath-path="HabitTrackerLanding.tsx">
                <Compass className="h-5 w-5 text-white" strokeWidth={2.5} data-magicpath-id="120" data-magicpath-path="HabitTrackerLanding.tsx" />
              </SortableContainer>
              <span className="text-base font-bold text-neutral-900" data-magicpath-id="121" data-magicpath-path="HabitTrackerLanding.tsx">
                CareerBox
              </span>
            </SortableContainer>
            <SortableContainer dndKitId="1ae2640e-4183-491c-9304-6120038b8563" containerType="regular" prevTag="div" className="flex items-center flex-wrap justify-center gap-6 sm:gap-8 text-sm text-neutral-600" data-magicpath-id="122" data-magicpath-path="HabitTrackerLanding.tsx">
              <a href="#" className="hover:text-neutral-900 transition-colors duration-200" data-magicpath-id="123" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="124" data-magicpath-path="HabitTrackerLanding.tsx">Privacy</span>
              </a>
              <a href="#" className="hover:text-neutral-900 transition-colors duration-200" data-magicpath-id="125" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="126" data-magicpath-path="HabitTrackerLanding.tsx">Terms</span>
              </a>
              <a href="#" className="hover:text-neutral-900 transition-colors duration-200" data-magicpath-id="127" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="128" data-magicpath-path="HabitTrackerLanding.tsx">Contact</span>
              </a>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
}