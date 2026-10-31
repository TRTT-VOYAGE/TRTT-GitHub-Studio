import React from 'react';
import {
  TrendingUp,
  CheckCircle2,
  FolderGit2,
  GitCommit,
  GitPullRequest,
  Star,
  ExternalLink,
  ShieldCheck,
  Terminal,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

interface RoadmapGuideProps {
  onNavigateToReadme: () => void;
  onNavigateToRepoDocs: () => void;
}

export function RoadmapGuide({ onNavigateToReadme, onNavigateToRepoDocs }: RoadmapGuideProps) {
  const steps = [
    {
      step: '১',
      title: 'প্রোফাইল ব্র্যান্ডিং ও আকর্ষণীয় Profile README',
      description:
        'গিটহাব প্রোফাইল হলো আপনার প্রোগ্রামিং রেজুমে। বিশেষ রিপোজিটরি (username/username) বানিয়ে সেখানে আপনার দক্ষতা, টেক স্ট্যাক ব্যাজ, লাইভ স্ট্যাটাস কার্ড ও যোগাযোগের তথ্য রাখুন।',
      actionLabel: 'প্রোফাইল README তৈরি করুন',
      actionHandler: onNavigateToReadme,
      points: [
        'একটি পরিষ্কার, প্রফেশনাল প্রোফাইল পিকচার দিন।',
        'এক লাইনের লক্ষ্যভিত্তিক বায়ো (Bio) লিখুন।',
        'পোর্টফোলিও ওয়েবসাইট, লিঙ্কডইন ও ইমেইল যুক্ত করুন।',
      ],
    },
    {
      step: '২',
      title: '৪টি অপরিহার্য শোকেস রিপোজিটরি (Pinned Repositories)',
      description:
        'গিটহাবে অসংখ্য অসম্পূর্ণ রিপোর চেয়ে ৪টি চমৎকার ও সম্পূর্ণ প্রোজেক্ট থাকা অনেক বেশি মূল্যবান যা রিক্রুটার ও ক্লায়েন্টদের নজর কাড়ে।',
      actionLabel: 'রিপোজিটরি ডকুমেন্টেশন লিখুন',
      actionHandler: onNavigateToRepoDocs,
      points: [
        '১. একটি সম্পূর্ণ ফুল-স্ট্যাক প্রজেক্ট (Auth, Database, Responsive UI এবং লাইভ Vercel/Netlify লিঙ্কসহ)।',
        '২. একটি ক্লিন আর্কিটেকচার RESTful API (স্বচ্ছ ডকুমেন্টেশন ও সঠিক ভ্যালিডেশনসহ)।',
        '৩. একটি পার্সোনাল পোর্টফোলিও বা ইন্টারঅ্যাক্টিভ ড্যাশবোর্ড।',
        '৪. একটি ইউটিলিটি স্ক্রিপ্ট বা ওপেন-সোর্স লাইব্রেরি/টুল।',
      ],
    },
    {
      step: '৩',
      title: 'কনভেনশনাল কমিট ও ধারাবাহিক গ্রিন গ্রাফ (Green Graph)',
      description:
        'প্রতিদিন বা প্রতি সপ্তাহে অর্থপূর্ণ কোড কমিট করার অভ্যাস গড়ে তুলুন। এলোমেলো কমিট মেসেজের পরিবর্তে কনভেনশনাল কমিট ফরম্যাট ব্যবহার করুন।',
      points: [
        'feat: নতুন ফিচার যোগ করার জন্য (যেমন: feat: add authentication)',
        'fix: কোনো বাগ বা ত্রুটি সংশোধনে (যেমন: fix: handle null user response)',
        'docs: ডকুমেন্টেশন বা রিডমি আপডেটে (যেমন: docs: update installation guide)',
        'refactor: কোড ক্লিন বা অপটিমাইজেশনে (যেমন: refactor: simplify state logic)',
      ],
    },
    {
      step: '৪',
      title: 'ওপেন-সোর্স কন্ট্রিবিউশন ও কমিউনিটি উপস্থিতি',
      description:
        'আন্তর্জাতিক পরিসরে পরিচিতি পেতে জনপ্রিয় ওপেন-সোর্স প্রোজেক্টের "good first issue" লেবেল করা সমস্যায় সাহায্য করুন এবং পুষ্টিকর পুল রিকোয়েস্ট (PR) পাঠান।',
      points: [
        'যেকোনো বড় প্রোজেক্ট ফর্ক (Fork) করে ফিচার ব্রাঞ্চ বানিয়ে কাজ করুন।',
        'ইস্যু ও পিআর ডেসক্রিপশনে বিস্তারিত লিখুন কী পরিবর্তন করা হয়েছে।',
        'অন্য ডেভেলপারদের কোড রিভিউ করুন এবং ভালো কাজের প্রশংসা করুন।',
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Card */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-10 shadow-xs">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
          গিটহাব গ্রোথ ও ক্যারিয়ার ব্লুপ্রিন্ট
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mt-1">
          একটি শক্তিশালি ও চাকরি-বান্ধব গিটহাব অ্যাকাউন্ট তৈরির পূর্ণাঙ্গ গাইড
        </h2>
        <p className="text-stone-600 text-sm mt-3 leading-relaxed max-w-3xl">
          গিটহাব শুধু কোড রাখার জায়গা নয়, এটি সফটওয়্যার ইঞ্জিনিয়ারদের কাজের পরিচয়পত্র। 
          এখানে দেওয়া প্রমাণিত ধাপগুলো অনুসরণ করে আপনি আপনার প্রোফাইলকে শীর্ষ ৫% ডেভেলপারের কাতারে নিয়ে যেতে পারেন।
        </p>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {steps.map((s) => (
          <div
            key={s.step}
            className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 flex flex-col justify-between shadow-xs hover:border-amber-400/60 transition-all text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center font-mono text-sm shadow-2xs">
                  {s.step}
                </span>
                <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  ধাপ {s.step}
                </span>
              </div>

              <h3 className="text-lg font-bold text-stone-900 mt-4 leading-snug">
                {s.title}
              </h3>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                {s.description}
              </p>

              <div className="mt-5 pt-4 border-t border-stone-100 space-y-2">
                {s.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {s.actionLabel && s.actionHandler && (
              <div className="mt-6 pt-4 border-t border-stone-100">
                <button
                  onClick={s.actionHandler}
                  className="w-full py-2.5 px-4 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{s.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Collaborative Prompting Callout */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-6 md:p-8">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-600 text-white rounded-xl shadow-xs shrink-0 hidden sm:block">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-stone-900">
              আমি কীভাবে সরাসরি আপনার গিটহাব প্রজেক্টগুলো তৈরি করতে পারি?
            </h3>
            <p className="text-xs md:text-sm text-stone-700 leading-relaxed">
              আপনি আমাকে সরাসরি চ্যাটে বলতে পারেন যে আপনি কী ধরনের প্রোজেক্ট আপনার গিটহাবে যোগ করতে চান। উদাহরণস্বরূপ:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-stone-800 pt-1">
              <div className="bg-white p-3 rounded-lg border border-amber-200/60 shadow-2xs font-mono">
                "আমাকে একটি রেস্টুরেন্ট ফুড অর্ডারিং অ্যাপ তৈরি করে দাও"
              </div>
              <div className="bg-white p-3 rounded-lg border border-amber-200/60 shadow-2xs font-mono">
                "আমার পোর্টফোলিও সাইটের জন্য একটি ডার্ক-মোড থিমড পেজ বানাও"
              </div>
              <div className="bg-white p-3 rounded-lg border border-amber-200/60 shadow-2xs font-mono">
                "একটি কাস্টম নোট টেকিং ও ক্যালেন্ডার সিস্টেম কোড কর"
              </div>
              <div className="bg-white p-3 rounded-lg border border-amber-200/60 shadow-2xs font-mono">
                "একটি নোড/এক্সপ্রেস REST API এর ব্যাকএন্ড স্ট্রাকচার লিখ"
              </div>
            </div>
            <p className="text-xs text-amber-900 font-medium pt-2">
              আমি সম্পূর্ণ কোড, ফাইল স্ট্রাকচার এবং রিডমি তৈরি করে দেব, যা আপনি সরাসরি গিটহাবে পুশ করে দিতে পারবেন!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
