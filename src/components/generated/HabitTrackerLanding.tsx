"use client";

import { SortableContainer } from "@/dnd-kit/SortableContainer";
import * as React from "react";
import { Target, ArrowRight, Sparkles, TrendingUp, Calendar } from "lucide-react";
export interface HabitTrackerLandingProps {
  mpid?: string;
}
const FEATURE_DATA = [{
  id: "visual-1",
  title: "Intuitive Design",
  description: "A minimal interface that gets out of your way, letting you focus on what matters.",
  mpid: "9e249682-7725-4ad2-be60-1302c2795f69"
}, {
  id: "visual-2",
  title: "Track Effortlessly",
  description: "Building habits should be simple. One tap, one moment, lasting change.",
  mpid: "edd7719d-e3f5-420f-a421-18389db0a2de"
}, {
  id: "visual-3",
  title: "Watch Growth",
  description: "Visualize your progress with elegant patterns that tell your story.",
  mpid: "f69ebb63-99cf-4d21-91a5-719ffeb1b13f"
}] as any[];
const STAT_DATA = [{
  id: "stat-1",
  value: "21",
  label: "Days to build a habit",
  unit: "",
  mpid: "cc8af6cc-a718-4c58-8824-4241184d287b"
}, {
  id: "stat-2",
  value: "89",
  label: "Success rate",
  unit: "%",
  mpid: "67d29fc2-dfc8-4031-bcf3-90a89bfed265"
}, {
  id: "stat-3",
  value: "3m",
  label: "Daily engagement",
  unit: "",
  mpid: "f1046d58-adf2-4a3c-b100-ee75393ddba7"
}] as any[];
export default function HabitTrackerLanding(_props: HabitTrackerLandingProps) {
  const [activeHabit, setActiveHabit] = React.useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveHabit(prev => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return <SortableContainer dndKitId="65e75880-d887-45ee-9e6f-ba30a21b46d3" containerType="regular" prevTag="div" className="min-h-screen bg-white" data-magicpath-id="0" data-magicpath-path="HabitTrackerLanding.tsx">
      {/* Navigation */}
      <SortableContainer dndKitId="e6220af8-fab6-4bd7-b0f9-a6441032e16d" containerType="regular" prevTag="nav" className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100" data-magicpath-id="1" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="7d9af0de-e479-48d1-9583-4bc3b63a4570" containerType="regular" prevTag="div" className="max-w-7xl mx-auto px-6 lg:px-12 py-6" data-magicpath-id="2" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="03999b87-4126-4e6f-93c8-2183da5ad578" containerType="regular" prevTag="div" className="flex items-center justify-between" data-magicpath-id="3" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="9dbbcd05-1517-4508-bf58-30f51a67dd33" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="4" data-magicpath-path="HabitTrackerLanding.tsx">
              <SortableContainer dndKitId="ee76f9bc-fc9f-4802-8e30-88fe3ad60ca3" containerType="regular" prevTag="div" className="relative" data-magicpath-id="5" data-magicpath-path="HabitTrackerLanding.tsx">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full blur-sm opacity-40" data-magicpath-id="6" data-magicpath-path="HabitTrackerLanding.tsx"></div>
                <Target className="h-7 w-7 text-indigo-600 relative" strokeWidth={2.5} data-magicpath-id="7" data-magicpath-path="HabitTrackerLanding.tsx" />
              </SortableContainer>
              <span className="text-xl font-semibold tracking-tight text-neutral-900" data-magicpath-id="8" data-magicpath-path="HabitTrackerLanding.tsx">
                Flow
              </span>
            </SortableContainer>
            <SortableContainer dndKitId="83464c95-c321-4712-b5fc-aa3b3ce63f4a" containerType="regular" prevTag="button" className="px-5 py-2.5 text-sm font-medium text-neutral-900 hover:text-neutral-600 transition-colors duration-300" data-magicpath-id="9" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="10" data-magicpath-path="HabitTrackerLanding.tsx">Sign in</span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Hero Section */}
      <SortableContainer dndKitId="b6136d13-99bb-4849-9feb-d77c7fa4a3ba" containerType="regular" prevTag="section" className="pt-32 pb-20 px-6 lg:px-12" data-magicpath-id="11" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="3cf4fef1-e627-4485-a57b-95874c65f344" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="12" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="045b5f1b-00b5-46e2-9422-bb5b33573245" containerType="regular" prevTag="div" className="max-w-4xl mx-auto text-center space-y-8" data-magicpath-id="13" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="0aeae164-3e1c-4bf8-af3c-6281d5ebb6df" containerType="regular" prevTag="div" className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100" data-magicpath-id="14" data-magicpath-path="HabitTrackerLanding.tsx">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-900" data-magicpath-id="15" data-magicpath-path="HabitTrackerLanding.tsx">
                Building better, together
              </span>
            </SortableContainer>
            
            <h1 className="text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.1]" data-magicpath-id="16" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="17" data-magicpath-path="HabitTrackerLanding.tsx">Your journey to</span>
              <br data-magicpath-id="18" data-magicpath-path="HabitTrackerLanding.tsx" />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent" data-magicpath-id="19" data-magicpath-path="HabitTrackerLanding.tsx">
                lasting habits
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed font-light" data-magicpath-id="20" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="21" data-magicpath-path="HabitTrackerLanding.tsx">A thoughtfully designed space to track, reflect, and grow. Simple enough to use daily, powerful enough to transform.</span>
            </p>

            <SortableContainer dndKitId="6f6cbacf-8e9a-448a-8e33-9a8c77a753f1" containerType="regular" prevTag="div" className="pt-4" data-magicpath-id="22" data-magicpath-path="HabitTrackerLanding.tsx">
              <SortableContainer dndKitId="a9459d4f-fa51-45e0-a908-a51ab3e0fa7a" containerType="regular" prevTag="button" className="group relative px-8 py-4 bg-neutral-900 text-white rounded-2xl font-medium text-base hover:bg-neutral-800 transition-all duration-300 shadow-lg shadow-neutral-900/10 hover:shadow-xl hover:shadow-neutral-900/20 hover:-translate-y-0.5" data-magicpath-id="23" data-magicpath-path="HabitTrackerLanding.tsx">
                <span className="flex items-center gap-2" data-magicpath-id="24" data-magicpath-path="HabitTrackerLanding.tsx">
                  <span data-magicpath-id="25" data-magicpath-path="HabitTrackerLanding.tsx">Start your journey</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="26" data-magicpath-path="HabitTrackerLanding.tsx" />
                </span>
              </SortableContainer>
            </SortableContainer>

            <p className="text-sm text-neutral-400 pt-2" data-magicpath-id="27" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="28" data-magicpath-path="HabitTrackerLanding.tsx">Free forever · No credit card required</span>
            </p>
          </SortableContainer>

          {/* Hero Visual - Elegant Habit Grid */}
          <SortableContainer dndKitId="a405c417-e483-4231-8486-c8ccb81a610c" containerType="regular" prevTag="div" className="mt-24 max-w-5xl mx-auto" data-magicpath-id="29" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="31c451dc-caa2-4e2b-8aa8-4ff3e3d42056" containerType="regular" prevTag="div" className="bg-gradient-to-br from-neutral-50 to-white rounded-3xl p-12 border border-neutral-200/50 shadow-2xl shadow-neutral-900/5" data-magicpath-id="30" data-magicpath-path="HabitTrackerLanding.tsx">
              <SortableContainer dndKitId="603823be-3ee9-4936-b733-c6341a76d509" containerType="collection" prevTag="div" className="space-y-8" data-magicpath-id="31" data-magicpath-path="HabitTrackerLanding.tsx">
                {/* Habit Rows */}
                {[{
                name: "Morning meditation",
                color: "indigo",
                completion: 90,
                mpid: "fa607975-96af-49de-a74e-a57e143e0f82"
              }, {
                name: "Daily writing",
                color: "purple",
                completion: 75,
                mpid: "955bdd19-d242-4525-b65b-a5f73612cfc8"
              }, {
                name: "Evening walk",
                color: "pink",
                completion: 85,
                mpid: "c7ca9c20-c29e-4b84-babe-1af6afd4da6e"
              }].map((habit, habitIndex) => <div key={habit.name} className="space-y-4" data-magicpath-uuid={(habit as any)["mpid"] ?? "unsafe"} data-magicpath-id="32" data-magicpath-path="HabitTrackerLanding.tsx">
                    <div className="flex items-center justify-between" data-magicpath-uuid={(habit as any)["mpid"] ?? "unsafe"} data-magicpath-id="33" data-magicpath-path="HabitTrackerLanding.tsx">
                      <h3 className="text-sm font-medium text-neutral-700" data-magicpath-uuid={(habit as any)["mpid"] ?? "unsafe"} data-magicpath-id="34" data-magicpath-path="HabitTrackerLanding.tsx">
                        <span data-magicpath-uuid={(habit as any)["mpid"] ?? "unsafe"} data-magicpath-field="name:unknown" data-magicpath-id="35" data-magicpath-path="HabitTrackerLanding.tsx">{habit.name}</span>
                      </h3>
                      <span className="text-xs text-neutral-400" data-magicpath-uuid={(habit as any)["mpid"] ?? "unsafe"} data-magicpath-field="completion:unknown" data-magicpath-id="36" data-magicpath-path="HabitTrackerLanding.tsx">
                        {habit.completion}% complete
                      </span>
                    </div>
                    <div className="grid grid-cols-12 gap-2" data-magicpath-uuid={(habit as any)["mpid"] ?? "unsafe"} data-magicpath-id="37" data-magicpath-path="HabitTrackerLanding.tsx">
                      {Array.from({
                    length: 12
                  }).map((_, dayIndex) => {
                    const isActive = habitIndex === activeHabit;
                    const isComplete = dayIndex < Math.floor(12 * (habit.completion / 100));
                    const colorClasses = {
                      indigo: isComplete ? "bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-md shadow-indigo-500/20" : "bg-neutral-100",
                      purple: isComplete ? "bg-gradient-to-br from-purple-500 to-purple-600 shadow-md shadow-purple-500/20" : "bg-neutral-100",
                      pink: isComplete ? "bg-gradient-to-br from-pink-500 to-pink-600 shadow-md shadow-pink-500/20" : "bg-neutral-100"
                    };
                    return <div key={`${habit.name}-${dayIndex}`} className={`
                              aspect-square rounded-xl transition-all duration-500
                              ${colorClasses[habit.color as keyof typeof colorClasses]}
                              ${isActive && isComplete ? "scale-105" : "scale-100"}
                            `} data-magicpath-uuid={(habit as any)["mpid"] ?? "unsafe"} data-magicpath-id="38" data-magicpath-path="HabitTrackerLanding.tsx"></div>;
                  })}
                    </div>
                  </div>)}
              </SortableContainer>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Stats Section */}
      <SortableContainer dndKitId="c0eb6168-1947-4440-81cc-9df83ad831a9" containerType="regular" prevTag="section" className="py-20 px-6 lg:px-12 bg-neutral-50" data-magicpath-id="39" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="1a67b06b-8a37-42e6-a9db-98cf009ec350" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="40" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="36896bff-5264-4598-aea1-9f944c966b71" containerType="collection" prevTag="div" className="grid md:grid-cols-3 gap-12" data-magicpath-id="41" data-magicpath-path="HabitTrackerLanding.tsx">
            {STAT_DATA.map(stat => <div key={stat.id} className="text-center space-y-2" data-magicpath-uuid={(stat as any)["mpid"] ?? "unsafe"} data-magicpath-id="42" data-magicpath-path="HabitTrackerLanding.tsx">
                <div className="text-5xl lg:text-6xl font-bold text-neutral-900" data-magicpath-uuid={(stat as any)["mpid"] ?? "unsafe"} data-magicpath-id="43" data-magicpath-path="HabitTrackerLanding.tsx">
                  <span data-magicpath-uuid={(stat as any)["mpid"] ?? "unsafe"} data-magicpath-field="value:string" data-magicpath-id="44" data-magicpath-path="HabitTrackerLanding.tsx">{stat.value}</span>
                  <span className="text-neutral-400" data-magicpath-uuid={(stat as any)["mpid"] ?? "unsafe"} data-magicpath-field="unit:string" data-magicpath-id="45" data-magicpath-path="HabitTrackerLanding.tsx">{stat.unit}</span>
                </div>
                <p className="text-base text-neutral-600 font-light" data-magicpath-uuid={(stat as any)["mpid"] ?? "unsafe"} data-magicpath-id="46" data-magicpath-path="HabitTrackerLanding.tsx">
                  <span data-magicpath-uuid={(stat as any)["mpid"] ?? "unsafe"} data-magicpath-field="label:string" data-magicpath-id="47" data-magicpath-path="HabitTrackerLanding.tsx">{stat.label}</span>
                </p>
              </div>)}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Features Section */}
      <SortableContainer dndKitId="08b4a708-86c4-4152-9869-5b87f44ca656" containerType="regular" prevTag="section" className="py-32 px-6 lg:px-12" data-magicpath-id="48" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="bfbbf6cc-da3d-467a-9fab-587153abe556" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="49" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="45dbcc65-3e42-46a0-a918-3740ee8c27ed" containerType="regular" prevTag="div" className="text-center space-y-6 mb-20" data-magicpath-id="50" data-magicpath-path="HabitTrackerLanding.tsx">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900" data-magicpath-id="51" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="52" data-magicpath-path="HabitTrackerLanding.tsx">Designed for consistency</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto font-light" data-magicpath-id="53" data-magicpath-path="HabitTrackerLanding.tsx">
              <span data-magicpath-id="54" data-magicpath-path="HabitTrackerLanding.tsx">Every detail crafted to support your daily practice.</span>
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="71a8e97a-2262-41b6-8895-a600bded886e" containerType="collection" prevTag="div" className="grid md:grid-cols-3 gap-8 lg:gap-12" data-magicpath-id="55" data-magicpath-path="HabitTrackerLanding.tsx">
            {FEATURE_DATA.map((feature, index) => {
            const icons = [Calendar, TrendingUp, Sparkles];
            const Icon = icons[index];
            const colors = ["indigo", "purple", "pink"];
            const color = colors[index];
            const bgClasses = {
              indigo: "bg-gradient-to-br from-indigo-50 to-indigo-100/50",
              purple: "bg-gradient-to-br from-purple-50 to-purple-100/50",
              pink: "bg-gradient-to-br from-pink-50 to-pink-100/50"
            };
            const iconClasses = {
              indigo: "text-indigo-600",
              purple: "text-purple-600",
              pink: "text-pink-600"
            };
            return <div key={feature.id} className="space-y-6" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="56" data-magicpath-path="HabitTrackerLanding.tsx">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${bgClasses[color as keyof typeof bgClasses]}`} data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="57" data-magicpath-path="HabitTrackerLanding.tsx">
                    <Icon className={`h-7 w-7 ${iconClasses[color as keyof typeof iconClasses]}`} strokeWidth={2} data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="58" data-magicpath-path="HabitTrackerLanding.tsx" />
                  </div>
                  <div className="space-y-3" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="59" data-magicpath-path="HabitTrackerLanding.tsx">
                    <h3 className="text-xl font-semibold text-neutral-900" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="60" data-magicpath-path="HabitTrackerLanding.tsx">
                      <span data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-field="title:string" data-magicpath-id="61" data-magicpath-path="HabitTrackerLanding.tsx">{feature.title}</span>
                    </h3>
                    <p className="text-base text-neutral-600 leading-relaxed font-light" data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-id="62" data-magicpath-path="HabitTrackerLanding.tsx">
                      <span data-magicpath-uuid={(feature as any)["mpid"] ?? "unsafe"} data-magicpath-field="description:string" data-magicpath-id="63" data-magicpath-path="HabitTrackerLanding.tsx">{feature.description}</span>
                    </p>
                  </div>
                </div>;
          })}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* CTA Section */}
      <SortableContainer dndKitId="6b66207f-eac1-452f-87be-311e026167fc" containerType="regular" prevTag="section" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-white via-indigo-50/30 to-white" data-magicpath-id="64" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="8b036bc9-ac0c-41d8-933a-6db5b51cb53b" containerType="regular" prevTag="div" className="max-w-4xl mx-auto text-center space-y-8" data-magicpath-id="65" data-magicpath-path="HabitTrackerLanding.tsx">
          <h2 className="text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900" data-magicpath-id="66" data-magicpath-path="HabitTrackerLanding.tsx">
            <span data-magicpath-id="67" data-magicpath-path="HabitTrackerLanding.tsx">Begin today</span>
          </h2>
          <p className="text-xl lg:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed font-light" data-magicpath-id="68" data-magicpath-path="HabitTrackerLanding.tsx">
            <span data-magicpath-id="69" data-magicpath-path="HabitTrackerLanding.tsx">Join thousands building better habits, one day at a time.</span>
          </p>
          <SortableContainer dndKitId="d6c3542a-691c-4ed0-941f-224b5c7360e8" containerType="regular" prevTag="div" className="pt-4" data-magicpath-id="70" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="6a21709f-1057-444c-b19c-a663867312dd" containerType="regular" prevTag="button" className="group relative px-8 py-4 bg-neutral-900 text-white rounded-2xl font-medium text-base hover:bg-neutral-800 transition-all duration-300 shadow-lg shadow-neutral-900/10 hover:shadow-xl hover:shadow-neutral-900/20 hover:-translate-y-0.5" data-magicpath-id="71" data-magicpath-path="HabitTrackerLanding.tsx">
              <span className="flex items-center gap-2" data-magicpath-id="72" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="73" data-magicpath-path="HabitTrackerLanding.tsx">Get started free</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" data-magicpath-id="74" data-magicpath-path="HabitTrackerLanding.tsx" />
              </span>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="9e14f315-6aa4-45db-a1e9-be31ca9bdb66" containerType="regular" prevTag="footer" className="py-12 px-6 lg:px-12 border-t border-neutral-100" data-magicpath-id="75" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="48d88a05-176b-4944-a9b6-232809168736" containerType="regular" prevTag="div" className="max-w-7xl mx-auto" data-magicpath-id="76" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="08fefea2-091f-4571-8192-b174eb19777d" containerType="regular" prevTag="div" className="flex flex-col md:flex-row items-center justify-between gap-6" data-magicpath-id="77" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="fe0a06de-d880-4e80-9f3b-8f6cdde1bb93" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="78" data-magicpath-path="HabitTrackerLanding.tsx">
              <Target className="h-6 w-6 text-indigo-600" strokeWidth={2.5} data-magicpath-id="79" data-magicpath-path="HabitTrackerLanding.tsx" />
              <span className="text-base font-semibold text-neutral-900" data-magicpath-id="80" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="81" data-magicpath-path="HabitTrackerLanding.tsx">Flow</span>
              </span>
            </SortableContainer>
            <SortableContainer dndKitId="f7d4193b-8eb8-497f-8eb2-759fc395c767" containerType="regular" prevTag="div" className="flex items-center gap-8 text-sm text-neutral-600" data-magicpath-id="82" data-magicpath-path="HabitTrackerLanding.tsx">
              <a href="#" className="hover:text-neutral-900 transition-colors duration-300" data-magicpath-id="83" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="84" data-magicpath-path="HabitTrackerLanding.tsx">Privacy</span>
              </a>
              <a href="#" className="hover:text-neutral-900 transition-colors duration-300" data-magicpath-id="85" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="86" data-magicpath-path="HabitTrackerLanding.tsx">Terms</span>
              </a>
              <a href="#" className="hover:text-neutral-900 transition-colors duration-300" data-magicpath-id="87" data-magicpath-path="HabitTrackerLanding.tsx">
                <span data-magicpath-id="88" data-magicpath-path="HabitTrackerLanding.tsx">Contact</span>
              </a>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
}