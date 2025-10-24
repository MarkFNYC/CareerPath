import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from 'react';
import { CheckCircle2, Target, TrendingUp, Zap, ArrowRight, BarChart3 } from 'lucide-react';
type HabitTrackerLandingProps = Record<string, never>;

// @component: HabitTrackerLanding
export const HabitTrackerLanding = (_props: HabitTrackerLandingProps) => {
  // @return
  return <SortableContainer dndKitId="c5092c56-48d9-4650-8f28-7675ecf9f0a1" containerType="regular" prevTag="div" className="min-h-screen bg-gradient-to-b from-blue-50 to-white" data-magicpath-id="0" data-magicpath-path="HabitTrackerLanding.tsx">
      {/* Hero Section */}
      <SortableContainer dndKitId="546aaa4a-ae56-4144-a452-ad3b7e8fc397" containerType="regular" prevTag="header" className="container mx-auto px-4 py-6" data-magicpath-id="1" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="862d2138-2fd3-46d4-91de-f663d9d34df2" containerType="regular" prevTag="nav" className="flex items-center justify-between" data-magicpath-id="2" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="ddcada6d-ca7c-418d-b8ff-1aae27941607" containerType="regular" prevTag="div" className="flex items-center space-x-2" data-magicpath-id="3" data-magicpath-path="HabitTrackerLanding.tsx">
            <Target className="h-8 w-8 text-blue-600" data-magicpath-id="4" data-magicpath-path="HabitTrackerLanding.tsx" />
            <span className="text-2xl font-bold text-gray-900" data-magicpath-id="5" data-magicpath-path="HabitTrackerLanding.tsx">HabitFlow</span>
          </SortableContainer>
          <button className="px-6 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors" data-magicpath-id="6" data-magicpath-path="HabitTrackerLanding.tsx">
            Sign In
          </button>
        </SortableContainer>
      </SortableContainer>

      {/* Hero Content */}
      <SortableContainer dndKitId="ecd85612-fb1c-450a-a0ca-31e28c480230" containerType="regular" prevTag="section" className="container mx-auto px-4 py-20 text-center" data-magicpath-id="7" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="53c275fe-3f8d-4d21-a70c-12e9f3bf6ad3" containerType="regular" prevTag="div" className="max-w-4xl mx-auto" data-magicpath-id="8" data-magicpath-path="HabitTrackerLanding.tsx">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight" data-magicpath-id="9" data-magicpath-path="HabitTrackerLanding.tsx">
            Build Better Habits,
            <br data-magicpath-id="10" data-magicpath-path="HabitTrackerLanding.tsx" />
            <span className="text-blue-600" data-magicpath-id="11" data-magicpath-path="HabitTrackerLanding.tsx">One Day at a Time</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto" data-magicpath-id="12" data-magicpath-path="HabitTrackerLanding.tsx">
            Track your progress, stay motivated, and transform your life with our simple yet powerful habit tracking system.
          </p>
          <SortableContainer dndKitId="879e0ab9-99d9-4159-b4e2-fb8bfa71db35" containerType="regular" prevTag="button" className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl inline-flex items-center space-x-2" data-magicpath-id="13" data-magicpath-path="HabitTrackerLanding.tsx">
            <span data-magicpath-id="14" data-magicpath-path="HabitTrackerLanding.tsx">Get Started Free</span>
            <ArrowRight className="h-5 w-5" data-magicpath-id="15" data-magicpath-path="HabitTrackerLanding.tsx" />
          </SortableContainer>
          <p className="text-sm text-gray-500 mt-4" data-magicpath-id="16" data-magicpath-path="HabitTrackerLanding.tsx">No credit card required • Start in 30 seconds</p>
        </SortableContainer>

        {/* Hero Visual */}
        <SortableContainer dndKitId="0b11ee2f-7569-4d4d-b5c5-0e44debc6eaf" containerType="regular" prevTag="div" className="mt-16 max-w-5xl mx-auto" data-magicpath-id="17" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="445c3944-f343-492b-a3fe-ae7bf2605a2f" containerType="regular" prevTag="div" className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100" data-magicpath-id="18" data-magicpath-path="HabitTrackerLanding.tsx">
            <div className="grid grid-cols-7 gap-2 mb-6" data-magicpath-id="19" data-magicpath-path="HabitTrackerLanding.tsx">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => <div key={day} className="text-center text-sm font-medium text-gray-500" data-magicpath-id="20" data-magicpath-path="HabitTrackerLanding.tsx">
                  {day}
                </div>)}
            </div>
            <div className="grid grid-cols-7 gap-2" data-magicpath-id="21" data-magicpath-path="HabitTrackerLanding.tsx">
              {Array.from({
              length: 35
            }).map((_, i) => <div key={i} className={`aspect-square rounded-lg ${i < 28 ? i % 7 === 0 || i % 7 === 6 ? 'bg-green-100' : 'bg-green-500' : 'bg-gray-100'}`} data-magicpath-id="22" data-magicpath-path="HabitTrackerLanding.tsx" />)}
            </div>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Features Section */}
      <SortableContainer dndKitId="47da246b-e97f-48e7-838b-13644181f0f6" containerType="regular" prevTag="section" className="container mx-auto px-4 py-20" data-magicpath-id="23" data-magicpath-path="HabitTrackerLanding.tsx">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16" data-magicpath-id="24" data-magicpath-path="HabitTrackerLanding.tsx">
          Everything you need to succeed
        </h2>
        <SortableContainer dndKitId="2825db77-08f8-43a3-981a-14b7f15b72ee" containerType="regular" prevTag="div" className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto" data-magicpath-id="25" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="3a05131c-46a4-4791-9a05-1e3b7ed5b92f" containerType="regular" prevTag="div" className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow" data-magicpath-id="26" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="e384002b-0c05-4e62-88be-c0bbff82d0c3" containerType="regular" prevTag="div" className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4" data-magicpath-id="27" data-magicpath-path="HabitTrackerLanding.tsx">
              <CheckCircle2 className="h-6 w-6 text-blue-600" data-magicpath-id="28" data-magicpath-path="HabitTrackerLanding.tsx" />
            </SortableContainer>
            <h3 className="text-xl font-semibold text-gray-900 mb-3" data-magicpath-id="29" data-magicpath-path="HabitTrackerLanding.tsx">Simple Tracking</h3>
            <p className="text-gray-600" data-magicpath-id="30" data-magicpath-path="HabitTrackerLanding.tsx">
              Check in daily with a single tap. No complicated forms or overwhelming features.
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="f7df7b8b-e1aa-46e1-81a0-b262ff54a154" containerType="regular" prevTag="div" className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow" data-magicpath-id="31" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="016d4741-952a-47e2-a967-48b25d7de47a" containerType="regular" prevTag="div" className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4" data-magicpath-id="32" data-magicpath-path="HabitTrackerLanding.tsx">
              <TrendingUp className="h-6 w-6 text-green-600" data-magicpath-id="33" data-magicpath-path="HabitTrackerLanding.tsx" />
            </SortableContainer>
            <h3 className="text-xl font-semibold text-gray-900 mb-3" data-magicpath-id="34" data-magicpath-path="HabitTrackerLanding.tsx">Visual Progress</h3>
            <p className="text-gray-600" data-magicpath-id="35" data-magicpath-path="HabitTrackerLanding.tsx">
              See your streaks grow with beautiful visualizations that keep you motivated.
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="ae9c65b7-719a-47f5-aa27-74873bba14ef" containerType="regular" prevTag="div" className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow" data-magicpath-id="36" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="2b73598c-3751-4330-99a8-5b568ec06d8a" containerType="regular" prevTag="div" className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4" data-magicpath-id="37" data-magicpath-path="HabitTrackerLanding.tsx">
              <BarChart3 className="h-6 w-6 text-purple-600" data-magicpath-id="38" data-magicpath-path="HabitTrackerLanding.tsx" />
            </SortableContainer>
            <h3 className="text-xl font-semibold text-gray-900 mb-3" data-magicpath-id="39" data-magicpath-path="HabitTrackerLanding.tsx">Smart Insights</h3>
            <p className="text-gray-600" data-magicpath-id="40" data-magicpath-path="HabitTrackerLanding.tsx">
              Get personalized recommendations to improve your consistency and reach your goals.
            </p>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Social Proof */}
      <SortableContainer dndKitId="3a9fbb45-e92f-4e70-9423-da815157094f" containerType="regular" prevTag="section" className="container mx-auto px-4 py-20 bg-blue-50 -mx-4" data-magicpath-id="41" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="4c3ab7d2-63a4-47d7-ad24-ecb1177da91e" containerType="regular" prevTag="div" className="max-w-4xl mx-auto text-center" data-magicpath-id="42" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="2042830a-374b-481e-94f8-58637ca964ce" containerType="regular" prevTag="div" className="flex items-center justify-center space-x-2 mb-8" data-magicpath-id="43" data-magicpath-path="HabitTrackerLanding.tsx">
            <Zap className="h-8 w-8 text-yellow-500" data-magicpath-id="44" data-magicpath-path="HabitTrackerLanding.tsx" />
            <span className="text-4xl font-bold text-gray-900" data-magicpath-id="45" data-magicpath-path="HabitTrackerLanding.tsx">Join 10,000+ habit builders</span>
          </SortableContainer>
          <SortableContainer dndKitId="e4dcf4b9-df96-4f79-8da6-f1e76298a110" containerType="regular" prevTag="div" className="grid md:grid-cols-3 gap-8 mt-12" data-magicpath-id="46" data-magicpath-path="HabitTrackerLanding.tsx">
            <SortableContainer dndKitId="1a23fcec-eda6-4682-a9d4-051f775dbc93" containerType="regular" prevTag="div" className="bg-white p-6 rounded-lg shadow-md" data-magicpath-id="47" data-magicpath-path="HabitTrackerLanding.tsx">
              <div className="text-4xl font-bold text-blue-600 mb-2" data-magicpath-id="48" data-magicpath-path="HabitTrackerLanding.tsx">89%</div>
              <p className="text-gray-600" data-magicpath-id="49" data-magicpath-path="HabitTrackerLanding.tsx">Users hit their goals consistently</p>
            </SortableContainer>
            <SortableContainer dndKitId="5acb3a84-b023-4bc6-a854-8dc6465b9771" containerType="regular" prevTag="div" className="bg-white p-6 rounded-lg shadow-md" data-magicpath-id="50" data-magicpath-path="HabitTrackerLanding.tsx">
              <div className="text-4xl font-bold text-green-600 mb-2" data-magicpath-id="51" data-magicpath-path="HabitTrackerLanding.tsx">21 days</div>
              <p className="text-gray-600" data-magicpath-id="52" data-magicpath-path="HabitTrackerLanding.tsx">Average streak for new users</p>
            </SortableContainer>
            <SortableContainer dndKitId="1842519a-498b-49a5-9e7f-2994dda70413" containerType="regular" prevTag="div" className="bg-white p-6 rounded-lg shadow-md" data-magicpath-id="53" data-magicpath-path="HabitTrackerLanding.tsx">
              <div className="text-4xl font-bold text-purple-600 mb-2" data-magicpath-id="54" data-magicpath-path="HabitTrackerLanding.tsx">4.9★</div>
              <p className="text-gray-600" data-magicpath-id="55" data-magicpath-path="HabitTrackerLanding.tsx">Rating from our community</p>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* CTA Section */}
      <SortableContainer dndKitId="e003ba9a-4ed4-438d-a726-7d42deca6327" containerType="regular" prevTag="section" className="container mx-auto px-4 py-20 text-center" data-magicpath-id="56" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="74d71d70-ea55-4613-82ab-68981d57b7f5" containerType="regular" prevTag="div" className="max-w-3xl mx-auto" data-magicpath-id="57" data-magicpath-path="HabitTrackerLanding.tsx">
          <h2 className="text-4xl font-bold text-gray-900 mb-6" data-magicpath-id="58" data-magicpath-path="HabitTrackerLanding.tsx">
            Ready to start your journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8" data-magicpath-id="59" data-magicpath-path="HabitTrackerLanding.tsx">
            Take the first step towards better habits today. It's free to start.
          </p>
          <SortableContainer dndKitId="788c5d70-8ac0-4499-9632-dd066d481d93" containerType="regular" prevTag="button" className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl inline-flex items-center space-x-2" data-magicpath-id="60" data-magicpath-path="HabitTrackerLanding.tsx">
            <span data-magicpath-id="61" data-magicpath-path="HabitTrackerLanding.tsx">Create Your Account</span>
            <ArrowRight className="h-5 w-5" data-magicpath-id="62" data-magicpath-path="HabitTrackerLanding.tsx" />
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="8985d32f-f096-4e06-a1cb-e636128869b1" containerType="regular" prevTag="footer" className="container mx-auto px-4 py-8 border-t border-gray-200" data-magicpath-id="63" data-magicpath-path="HabitTrackerLanding.tsx">
        <SortableContainer dndKitId="d3f78455-8595-44b8-9fc2-79af84c340c3" containerType="regular" prevTag="div" className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-600" data-magicpath-id="64" data-magicpath-path="HabitTrackerLanding.tsx">
          <SortableContainer dndKitId="43c47402-b87b-4a10-8cc6-0a228cd8454e" containerType="regular" prevTag="div" className="flex items-center space-x-2 mb-4 md:mb-0" data-magicpath-id="65" data-magicpath-path="HabitTrackerLanding.tsx">
            <Target className="h-5 w-5 text-blue-600" data-magicpath-id="66" data-magicpath-path="HabitTrackerLanding.tsx" />
            <span className="font-semibold" data-magicpath-id="67" data-magicpath-path="HabitTrackerLanding.tsx">HabitFlow</span>
          </SortableContainer>
          <SortableContainer dndKitId="fe059375-bbd5-47da-ae9e-14bcdc651859" containerType="regular" prevTag="div" className="flex space-x-6" data-magicpath-id="68" data-magicpath-path="HabitTrackerLanding.tsx">
            <a href="#" className="hover:text-blue-600 transition-colors" data-magicpath-id="69" data-magicpath-path="HabitTrackerLanding.tsx">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors" data-magicpath-id="70" data-magicpath-path="HabitTrackerLanding.tsx">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors" data-magicpath-id="71" data-magicpath-path="HabitTrackerLanding.tsx">Contact</a>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
};