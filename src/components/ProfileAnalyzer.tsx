import React, { useState, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  GitFork,
  Star,
  Users,
  FolderGit2,
  Calendar,
  MapPin,
  Link as LinkIcon,
  Sparkles,
  ArrowRight,
  TrendingUp,
  RefreshCw,
} from 'lucide-react';
import { GitHubUser, GitHubRepo, ProfileAuditScore } from '../types/github';

interface ProfileAnalyzerProps {
  onSelectUserForReadme: (username: string, name?: string, bio?: string) => void;
}

export function ProfileAnalyzer({ onSelectUserForReadme }: ProfileAnalyzerProps) {
  const [usernameInput, setUsernameInput] = useState('muntasirrahaman');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userData, setUserData] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);

  const fetchGitHubData = async (userToFetch: string) => {
    const cleanUser = userToFetch.trim();
    if (!cleanUser) return;

    setLoading(true);
    setError(null);

    try {
      const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`);
      if (!userRes.ok) {
        if (userRes.status === 404) {
          throw new Error('গিটহাব ইউজারনেম পাওয়া যায়নি! দয়া করে সঠিক ইউজারনেম লিখুন।');
        } else if (userRes.status === 403) {
          throw new Error('গিটহাব পাবলিক এপিআই রেট লিমিট অতিক্রম হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন।');
        } else {
          throw new Error(`সার্ভার ত্রুটি: ${userRes.status}`);
        }
      }
      const uData: GitHubUser = await userRes.json();
      setUserData(uData);

      // Fetch repos
      const reposRes = await fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=8`
      );
      if (reposRes.ok) {
        const rData: GitHubRepo[] = await reposRes.json();
        setRepos(rData);
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('ডাটা লোড করতে সমস্যা হয়েছে।');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch for starter preview
    fetchGitHubData('muntasirrahaman');
  }, []);

  const auditScore: ProfileAuditScore | null = React.useMemo(() => {
    if (!userData) return null;

    let score = 0;
    const recommendations: string[] = [];

    const hasAvatar = !userData.avatar_url.includes('identicons') && !!userData.avatar_url;
    if (hasAvatar) score += 15;
    else recommendations.push('প্রোফাইলে একটি পেশাদার ও পরিষ্কার ছবি (Avatar) যুক্ত করুন।');

    const hasName = Boolean(userData.name && userData.name.trim().length > 0);
    if (hasName) score += 15;
    else recommendations.push('আপনার পূর্ণ নাম (Full Name) যুক্ত করুন যাতে রিক্রুটাররা আপনাকে সহজে চিনতে পারে।');

    const hasBio = Boolean(userData.bio && userData.bio.trim().length > 10);
    if (hasBio) score += 20;
    else recommendations.push('একটি আকর্ষণীয় বায়ো (Bio) লিখুন — আপনার প্রযুক্তিগত দক্ষতা ও বর্তমান লক্ষ্য উল্লেখ করুন।');

    const hasLocation = Boolean(userData.location);
    if (hasLocation) score += 10;
    else recommendations.push('লোকেশন যুক্ত করুন (যেমন: Dhaka, Bangladesh)।');

    const hasBlogOrPortfolio = Boolean(userData.blog);
    if (hasBlogOrPortfolio) score += 15;
    else recommendations.push('আপনার পোর্টফোলিও ওয়েবসাইট বা লিঙ্কডইন প্রোফাইল লিঙ্ক যুক্ত করুন।');

    const hasEnoughRepos = userData.public_repos >= 4;
    if (hasEnoughRepos) score += 15;
    else recommendations.push('কমপক্ষে ৪-৬টি মানসম্মত ও সম্পূর্ণ পাবলিক প্রজেক্ট/রিপোজিটরি যোগ করুন।');

    const hasFollowers = userData.followers >= 2;
    if (hasFollowers) score += 10;
    else recommendations.push('অন্যান্য ডেভেলপারদের সাথে কানেক্ট করুন এবং ওপেন-সোর্সে কন্ট্রিবিউট করুন।');

    return {
      totalScore: Math.min(100, score),
      hasName,
      hasBio,
      hasAvatar,
      hasLocation,
      hasBlogOrPortfolio,
      hasEnoughRepos,
      hasFollowers,
      recommendations,
    };
  }, [userData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchGitHubData(usernameInput);
  };

  return (
    <div className="space-y-8">
      {/* Header & Search Bar */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 shadow-xs">
        <div className="max-w-2xl">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
            গিটহাব অডিট ও এনালাইজার
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mt-1">
            আপনার গিটহাব প্রোফাইল পর্যবেক্ষণ ও স্কোর
          </h2>
          <p className="text-stone-600 text-sm mt-2 leading-relaxed">
            আপনার গিটহাব ইউজারনেম দিয়ে সার্চ করুন। সিস্টেম আপনার বর্তমান প্রোফাইল পর্যবেক্ষণ করে 
            কী কী উন্নতি করা প্রয়োজন তার পূর্ণাঙ্গ চেকলিস্ট ও স্কোর তৈরি করে দেবে।
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="গিটহাব ইউজারনেম লিখুন (যেমন: muntasirrahaman)"
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-400 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>লোড হচ্ছে...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>অডিট করুন</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">খুঁজে পাওয়া যায়নি</p>
                <p className="text-xs text-red-600 mt-0.5">{error}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Profile Inspection Display */}
      {userData && auditScore && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Profile Card & Score */}
          <div className="space-y-6">
            {/* User Details Card */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <img
                  src={userData.avatar_url}
                  alt={userData.login}
                  className="w-20 h-20 rounded-full border-2 border-stone-100 shadow-sm object-cover"
                />
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-stone-900">
                    {userData.name || userData.login}
                  </h3>
                  <p className="text-sm text-stone-500 font-mono">@{userData.login}</p>
                  <a
                    href={userData.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-amber-700 hover:text-amber-800 font-medium pt-1"
                  >
                    <span>গিটহাবে প্রোফাইল দেখুন</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {userData.bio && (
                <p className="text-sm text-stone-700 mt-4 pt-4 border-t border-stone-100 leading-relaxed">
                  {userData.bio}
                </p>
              )}

              {/* Meta stats */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-stone-100 text-center">
                <div className="p-3 bg-stone-50 rounded-lg">
                  <div className="text-xl font-bold text-stone-900 font-mono tabular-nums">
                    {userData.public_repos}
                  </div>
                  <div className="text-xs text-stone-500 font-medium">পাবলিক রিপো</div>
                </div>
                <div className="p-3 bg-stone-50 rounded-lg">
                  <div className="text-xl font-bold text-stone-900 font-mono tabular-nums">
                    {userData.followers}
                  </div>
                  <div className="text-xs text-stone-500 font-medium">ফলোয়ার্স</div>
                </div>
              </div>

              {/* Metadata rows */}
              <div className="mt-4 space-y-2 text-xs text-stone-600">
                {userData.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                    <span>{userData.location}</span>
                  </div>
                )}
                {userData.blog && (
                  <div className="flex items-center gap-2 truncate">
                    <LinkIcon className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                    <a
                      href={userData.blog.startsWith('http') ? userData.blog : `https://${userData.blog}`}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline text-amber-700 truncate"
                    >
                      {userData.blog}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <span>যুক্ত হয়েছেন: {new Date(userData.created_at).getFullYear()}</span>
                </div>
              </div>

              {/* Action: Use this user for README Generator */}
              <button
                onClick={() =>
                  onSelectUserForReadme(
                    userData.login,
                    userData.name || userData.login,
                    userData.bio || ''
                  )
                }
                className="w-full mt-6 py-2.5 px-4 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors border border-amber-200"
              >
                <Sparkles className="w-4 h-4 text-amber-700" />
                <span>এই তথ্য দিয়ে প্রোফাইল README বানান</span>
              </button>
            </div>

            {/* Scorecard Box */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-bold text-stone-900">প্রোফাইল স্কোর</h4>
                  <p className="text-xs text-stone-500">প্রফেশনাল মানদণ্ড অনুযায়ী</p>
                </div>
                <div className="text-2xl font-bold font-mono text-amber-700">
                  {auditScore.totalScore}/১০০
                </div>
              </div>

              {/* Visual Progress Bar */}
              <div className="w-full bg-stone-100 rounded-full h-2.5 mt-3 overflow-hidden">
                <div
                  className={`h-full transition-all duration-700 ${
                    auditScore.totalScore >= 80
                      ? 'bg-emerald-500'
                      : auditScore.totalScore >= 50
                      ? 'bg-amber-500'
                      : 'bg-orange-500'
                  }`}
                  style={{ width: `${auditScore.totalScore}%` }}
                />
              </div>

              {/* Checklist */}
              <div className="mt-5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-stone-600">পূর্ণ নাম ও পরিচিতি</span>
                  {auditScore.hasName ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-stone-300" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-600">পেশাদার বায়ো (Bio)</span>
                  {auditScore.hasBio ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-stone-300" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-600">লোকেশন ও ঠিকানা</span>
                  {auditScore.hasLocation ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-stone-300" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-600">পোর্টফোলিও বা সোশ্যাল লিঙ্ক</span>
                  {auditScore.hasBlogOrPortfolio ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-stone-300" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-600">পর্যাপ্ত পাবলিক রিপোজিটরি (৪+)</span>
                  {auditScore.hasEnoughRepos ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-stone-300" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Recommendations & Recent Repositories */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recommendations Section */}
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2 text-amber-800">
                <TrendingUp className="w-5 h-5" />
                <h3 className="text-lg font-bold">
                  প্রোফাইলকে আকর্ষক ও শক্তিশালী করার পরামর্শ
                </h3>
              </div>
              <p className="text-sm text-stone-700">
                একটি আন্তর্জাতিক মানের গিটহাব প্রোফাইল গড়ে তুলতে নিচের ধাপগুলো অনুসরণ করুন:
              </p>

              {auditScore.recommendations.length > 0 ? (
                <div className="space-y-2.5 pt-2">
                  {auditScore.recommendations.map((rec, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2.5 text-xs text-stone-800 bg-white p-3 rounded-lg border border-amber-100 shadow-2xs"
                    >
                      <span className="w-5 h-5 rounded-full bg-amber-600 text-white font-mono flex items-center justify-center shrink-0 text-xs">
                        {index + 1}
                      </span>
                      <span className="mt-0.5 leading-relaxed">{rec}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>
                    চমৎকার! আপনার প্রোফাইলটির প্রাথমিক মৌলিক ফিল্ডগুলো সম্পূর্ণ রয়েছে। এখন প্রোফাইল README এবং আকর্ষণীয় রিপোজিটরি তৈরি করুন।
                  </span>
                </div>
              )}
            </div>

            {/* Repositories Display */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-stone-900">
                    সাম্প্রতিক পাবলিক রিপোজিটরি
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    সর্বশেষ আপডেট করা রিপোগুলোর তালিকা
                  </p>
                </div>
                <a
                  href={`https://github.com/${userData.login}?tab=repositories`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-amber-700 hover:text-amber-800 flex items-center gap-1"
                >
                  <span>সব রিপো দেখুন ({userData.public_repos})</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {repos.length === 0 ? (
                <div className="bg-white rounded-xl border border-stone-200 p-8 text-center text-stone-500 text-sm">
                  কোনো পাবলিক রিপোজিটরি পাওয়া যায়নি। একটি নতুন রিপো তৈরি করে শুরু করুন!
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {repos.map((repo) => (
                    <div
                      key={repo.id}
                      className="bg-white rounded-xl border border-stone-200 p-5 hover:border-amber-500/50 hover:shadow-xs transition-all flex flex-col justify-between text-left"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-stone-900 text-sm hover:text-amber-700 truncate"
                          >
                            {repo.name}
                          </a>
                          <ExternalLink className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                        </div>
                        <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                          {repo.description || 'কোনো বিবরণ যোগ করা হয়নি। একটি ভালো README এবং বর্ণনা যোগ করুন।'}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 mt-3 border-t border-stone-100 text-xs text-stone-500">
                        <div className="flex items-center gap-3">
                          {repo.language && (
                            <span className="font-medium text-stone-700">
                              {repo.language}
                            </span>
                          )}
                          <div className="flex items-center gap-1 font-mono tabular-nums">
                            <Star className="w-3.5 h-3.5 text-amber-500" />
                            <span>{repo.stargazers_count}</span>
                          </div>
                          <div className="flex items-center gap-1 font-mono tabular-nums">
                            <GitFork className="w-3.5 h-3.5 text-stone-400" />
                            <span>{repo.forks_count}</span>
                          </div>
                        </div>
                        <span className="text-stone-400 text-[11px]">
                          {new Date(repo.updated_at).toLocaleDateString('bn-BD', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
