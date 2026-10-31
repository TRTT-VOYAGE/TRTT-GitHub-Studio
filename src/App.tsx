/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Github,
  Sparkles,
  FileCode,
  Compass,
  CheckCircle2,
  FolderGit2,
  ArrowRight,
  TrendingUp,
  Layout,
  BookOpen,
  Laptop,
  ShoppingCart,
  Briefcase,
  Terminal,
} from 'lucide-react';
import { ProfileAnalyzer } from './components/ProfileAnalyzer';
import { ReadmeGenerator } from './components/ReadmeGenerator';
import { RepoDocsGenerator } from './components/RepoDocsGenerator';
import { RoadmapGuide } from './components/RoadmapGuide';

type TabType = 'audit' | 'readme' | 'repodocs' | 'roadmap' | 'ideas';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('audit');
  const [targetUsername, setTargetUsername] = useState('muntasirrahaman');
  const [targetName, setTargetName] = useState('Muntasir Rahaman');
  const [targetBio, setTargetBio] = useState('Full-Stack Developer passionate about clean code & open source');

  const handleSelectUserForReadme = (username: string, name?: string, bio?: string) => {
    setTargetUsername(username);
    if (name) setTargetName(name);
    if (bio) setTargetBio(bio);
    setActiveTab('readme');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sampleRepoProjects = [
    {
      title: 'ফুল-স্ট্যাক ই-কমার্স স্টোর',
      tech: 'React, TypeScript, Tailwind, Node.js',
      description: 'কার্ট, চেকআউট, পণ্য ফিল্টারিং ও পেমেন্ট গেটওয়ে সংবলিত পূর্ণাঙ্গ অনলাইন শপ।',
      icon: ShoppingCart,
    },
    {
      title: 'মডার্ন ডেভেলপার পোর্টফোলিও',
      tech: 'React, Tailwind CSS, Motion',
      description: 'অ্যানিমেশন, প্রজেক্ট শোকেস, কন্টাক্ট ফর্ম এবং পারফেক্ট লাইট/ডার্ক মোড সমৃদ্ধ।',
      icon: Briefcase,
    },
    {
      title: 'টাস্ক ও কানবান বোর্ড অ্যাপ্লিকেশন',
      tech: 'React, Drag & Drop, LocalStorage',
      description: 'টাস্ক ট্র্যাকিং, প্রায়োরিটি ট্যাগিং ও প্রগ্রেস অ্যানালিটিক্স সংবলিত প্রোডাক্টিভিটি অ্যাপ।',
      icon: Laptop,
    },
    {
      title: 'RESTful API ব্যাকএন্ড ইঞ্জিন',
      tech: 'Node.js, Express, PostgreSQL / MongoDB',
      description: 'JWT সিকিউর অথেনটিকেশন, রোল-বেসড এক্সেস ও স্বয়ংক্রিয় সোয়েগার ডক্সসহ।',
      icon: Terminal,
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            onClick={() => setActiveTab('audit')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-stone-900 text-white flex items-center justify-center shadow-xs">
              <Github className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-stone-900">
              গিটহাব বিল্ডার স্টুডিও
            </span>
          </button>

          {/* Zone 2: Navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            <button
              onClick={() => setActiveTab('audit')}
              className={`hover:text-stone-900 transition-colors whitespace-nowrap shrink-0 py-1 ${
                activeTab === 'audit'
                  ? 'text-amber-800 font-semibold border-b-2 border-amber-700'
                  : ''
              }`}
            >
              প্রোফাইল অডিট
            </button>
            <button
              onClick={() => setActiveTab('readme')}
              className={`hover:text-stone-900 transition-colors whitespace-nowrap shrink-0 py-1 ${
                activeTab === 'readme'
                  ? 'text-amber-800 font-semibold border-b-2 border-amber-700'
                  : ''
              }`}
            >
              Profile README জেনারেটর
            </button>
            <button
              onClick={() => setActiveTab('repodocs')}
              className={`hover:text-stone-900 transition-colors whitespace-nowrap shrink-0 py-1 ${
                activeTab === 'repodocs'
                  ? 'text-amber-800 font-semibold border-b-2 border-amber-700'
                  : ''
              }`}
            >
              রিপোজিটরি ডক্স
            </button>
            <button
              onClick={() => setActiveTab('roadmap')}
              className={`hover:text-stone-900 transition-colors whitespace-nowrap shrink-0 py-1 ${
                activeTab === 'roadmap'
                  ? 'text-amber-800 font-semibold border-b-2 border-amber-700'
                  : ''
              }`}
            >
              গ্রোথ রোডম্যাপ
            </button>
            <button
              onClick={() => setActiveTab('ideas')}
              className={`hover:text-stone-900 transition-colors whitespace-nowrap shrink-0 py-1 ${
                activeTab === 'ideas'
                  ? 'text-amber-800 font-semibold border-b-2 border-amber-700'
                  : ''
              }`}
            >
              প্রজেক্ট আইডিয়া
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                setActiveTab('readme');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg shadow-2xs transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>README তৈরি করুন</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Tab Bar */}
      <div className="md:hidden bg-stone-200/80 px-4 py-2 border-b border-stone-300">
        <div className="flex items-center gap-1 overflow-x-auto text-xs font-medium">
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
              activeTab === 'audit' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600'
            }`}
          >
            অডিট
          </button>
          <button
            onClick={() => setActiveTab('readme')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
              activeTab === 'readme' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600'
            }`}
          >
            README জেনারেটর
          </button>
          <button
            onClick={() => setActiveTab('repodocs')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
              activeTab === 'repodocs' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600'
            }`}
          >
            রিপো ডক্স
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
              activeTab === 'roadmap' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600'
            }`}
          >
            রোডম্যাপ
          </button>
          <button
            onClick={() => setActiveTab('ideas')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
              activeTab === 'ideas' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600'
            }`}
          >
            প্রজেক্ট আইডিয়া
          </button>
        </div>
      </div>

      {/* Main Dynamic Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 md:py-10">
        {/* TAB 1: Profile Analyzer & Audit */}
        {activeTab === 'audit' && (
          <ProfileAnalyzer onSelectUserForReadme={handleSelectUserForReadme} />
        )}

        {/* TAB 2: Profile README Generator */}
        {activeTab === 'readme' && (
          <ReadmeGenerator
            initialUsername={targetUsername}
            initialName={targetName}
            initialBio={targetBio}
          />
        )}

        {/* TAB 3: Repository Docs Generator */}
        {activeTab === 'repodocs' && <RepoDocsGenerator />}

        {/* TAB 4: Career & GitHub Growth Roadmap */}
        {activeTab === 'roadmap' && (
          <RoadmapGuide
            onNavigateToReadme={() => setActiveTab('readme')}
            onNavigateToRepoDocs={() => setActiveTab('repodocs')}
          />
        )}

        {/* TAB 5: Project Ideas to build together */}
        {activeTab === 'ideas' && (
          <section className="space-y-8">
            <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 shadow-xs">
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
                গিটহাব শোকেস প্রজেক্ট
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mt-1">
                আপনার গিটহাবে যোগ করার মতো সেরা ৪টি প্রজেক্ট
              </h2>
              <p className="text-stone-600 text-sm mt-2 leading-relaxed max-w-3xl">
                রিক্রুটার বা ক্লায়েন্টরা গিটহাবে মূলত দেখেন যে আপনি বাস্তবিক কোনো সমস্যার সমাধান করতে পারেন কিনা। 
                নিচের যে কোনো প্রজেক্ট আমি আপনার জন্য এখানে সম্পূর্ণ কোডসহ বানিয়ে দিতে পারি।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sampleRepoProjects.map((p, idx) => {
                const IconComponent = p.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs flex flex-col justify-between hover:border-amber-400 transition-all text-left"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="p-3 bg-amber-50 text-amber-800 rounded-xl">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className="text-xs text-stone-500 font-mono">
                          প্রজেক্ট #{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-stone-900 mt-4">
                        {p.title}
                      </h3>
                      <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                        {p.description}
                      </p>

                      <div className="mt-4 pt-3 border-t border-stone-100 text-xs">
                        <span className="text-stone-500 font-medium">প্রস্তাবিত টেক স্ট্যাক: </span>
                        <span className="text-stone-800 font-semibold">{p.tech}</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                      <button
                        onClick={() => {
                          setActiveTab('repodocs');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-xs font-medium text-amber-700 hover:text-amber-800 flex items-center gap-1"
                      >
                        <span>ডকুমেন্টেশন তৈরি করুন</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-stone-900 text-white rounded-2xl p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-xl font-bold">
                  আপনার নির্দিষ্ট কোনো প্রজেক্ট তৈরি করার ইচ্ছা আছে?
                </h3>
                <p className="text-stone-300 text-xs max-w-xl leading-relaxed">
                  আমাকে চ্যাটে বলুন আপনি কী বানাতে চান। আমি ফ্রন্টএন্ড, ব্যাকএন্ড, সম্পূর্ণ লজিক এবং গিটহাব রেডি কোড তৈরি করে দেব!
                </p>
              </div>
              <button
                onClick={() => setActiveTab('roadmap')}
                className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-medium rounded-xl text-xs whitespace-nowrap transition-colors shadow-2xs"
              >
                গ্রোথ রোডম্যাপ দেখুন
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Clean Unboxed Footer */}
      <footer className="border-t border-stone-200 bg-white py-6 mt-16 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>গিটহাব বিল্ডার স্টুডিও · আপনার সফটওয়্যার ইঞ্জিনিয়ারিং ক্যারিয়ারের বিশ্বস্ত পার্টনার</span>
          <div className="flex items-center gap-3 text-stone-600">
            <span>প্রোফাইল অডিট</span>
            <span>·</span>
            <span>README জেনারেটর</span>
            <span>·</span>
            <span>ওপেন সোর্স গাইড</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
