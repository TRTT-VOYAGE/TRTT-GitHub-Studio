import React, { useState } from 'react';
import {
  Copy,
  Check,
  Download,
  Eye,
  Code,
  Sparkles,
  HelpCircle,
  Plus,
  Trash2,
  Layers,
  BarChart2,
  ExternalLink,
} from 'lucide-react';
import { popularTechBadges, TechBadge } from '../data/techStacks';
import { normalizeGitHubUsername, normalizePortfolioUrl } from '../utils/readmeLinks.js';

interface ReadmeGeneratorProps {
  initialUsername?: string;
  initialName?: string;
  initialBio?: string;
}

export function ReadmeGenerator({
  initialUsername = 'muntasirrahaman',
  initialName = 'Muntasir Rahaman',
  initialBio = 'Full-Stack Developer passionate about clean code & open source',
}: ReadmeGeneratorProps) {
  const [username, setUsername] = useState(initialUsername);
  const [fullName, setFullName] = useState(initialName);
  const [headline, setHeadline] = useState('Full-Stack Software Engineer & Web Craftsman');
  const [aboutIntro, setAboutIntro] = useState(initialBio);
  
  // Bullet points
  const [workingOn, setWorkingOn] = useState('Scalable Web Applications & Interactive Tools');
  const [learning, setLearning] = useState('Cloud Architecture, Distributed Systems & AI Integrations');
  const [collaborating, setCollaborating] = useState('Innovative Open-Source Projects');
  const [askMeAbout, setAskMeAbout] = useState('React, TypeScript, Node.js, and Modern Web APIs');
  const [reachMe, setReachMe] = useState('muntasirrahaman695@gmail.com');
  const [portfolioLink, setPortfolioLink] = useState('https://github.com/' + (initialUsername || 'username'));

  // Stats toggles
  const [showStatsCard, setShowStatsCard] = useState(true);
  const [showStreakCard, setShowStreakCard] = useState(true);
  const [showTopLangs, setShowTopLangs] = useState(true);
  const [statsTheme, setStatsTheme] = useState('tokyonight');

  // Selected tech badges
  const [selectedBadges, setSelectedBadges] = useState<string[]>([
    'JavaScript',
    'TypeScript',
    'React',
    'Tailwind CSS',
    'Node.js',
    'PostgreSQL',
    'Git',
    'GitHub',
  ]);

  const [activeTab, setActiveTab] = useState<'preview' | 'markdown'>('preview');
  const [copied, setCopied] = useState(false);

  const toggleBadge = (name: string) => {
    if (selectedBadges.includes(name)) {
      setSelectedBadges(selectedBadges.filter((b) => b !== name));
    } else {
      setSelectedBadges([...selectedBadges, name]);
    }
  };

  // Generate the Raw Markdown
  const markdownContent = React.useMemo(() => {
    const cleanUser = normalizeGitHubUsername(username);
    const safePortfolioLink = normalizePortfolioUrl(portfolioLink);
    const cleanName = fullName.trim() || 'Developer';

    let md = `# Hi there, I'm ${cleanName} 👋\n\n`;
    if (headline) {
      md += `### ${headline}\n\n`;
    }
    if (aboutIntro) {
      md += `${aboutIntro}\n\n`;
    }

    md += `---\n\n`;
    md += `### 💫 About Me\n\n`;
    if (workingOn) md += `- 🔭 I’m currently working on **${workingOn}**\n`;
    if (learning) md += `- 🌱 I’m currently learning **${learning}**\n`;
    if (collaborating) md += `- 👯 I’m looking to collaborate on **${collaborating}**\n`;
    if (askMeAbout) md += `- 💬 Ask me about **${askMeAbout}**\n`;
    if (reachMe) md += `- 📫 How to reach me: **${reachMe}**\n`;
    if (portfolioLink) md += `- 🔗 Portfolio & Web: [Check it out](${portfolioLink})\n`;
    md += `\n`;

    if (selectedBadges.length > 0) {
      md += `### 🛠️ Languages & Technologies\n\n<p align="left">\n`;
      const activeBadgesList = popularTechBadges.filter((b) =>
        selectedBadges.includes(b.name)
      );
      activeBadgesList.forEach((b) => {
        md += `  <img src="${b.badgeUrl}" alt="${b.name}" style="margin: 3px 2px;" />\n`;
      });
      md += `</p>\n\n`;
    }

    if (showStatsCard || showStreakCard || showTopLangs) {
      md += `### 📊 GitHub Activity & Stats\n\n<p align="center">\n`;
      if (showStatsCard) {
        md += `  <img src="https://github-readme-stats.vercel.app/api?username=${cleanUser}&show_icons=true&theme=${statsTheme}&hide_border=true&count_private=true" alt="GitHub Stats" />\n`;
      }
      if (showStreakCard) {
        md += `  <img src="https://github-readme-streak-stats.herokuapp.com/?user=${cleanUser}&theme=${statsTheme}&hide_border=true" alt="GitHub Streak" />\n`;
      }
      if (showTopLangs) {
        md += `  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${cleanUser}&layout=compact&theme=${statsTheme}&hide_border=true" alt="Top Languages" />\n`;
      }
      md += `</p>\n\n`;
    }

    md += `---\n\n*⭐️ From [${cleanUser}](https://github.com/${cleanUser})*`;
    return md;
  }, [
    username,
    fullName,
    headline,
    aboutIntro,
    workingOn,
    learning,
    collaborating,
    askMeAbout,
    reachMe,
    portfolioLink,
    selectedBadges,
    showStatsCard,
    showStreakCard,
    showTopLangs,
    statsTheme,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = 'README.md';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-8">
      {/* Introduction Guide Box */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
              প্রোফাইল রিডমি জেনারেটর
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mt-1">
              প্রফেশনাল গিটহাব প্রোফাইল README.md তৈরি করুন
            </h2>
            <p className="text-stone-600 text-sm mt-2 leading-relaxed">
              আপনার গিটহাব অ্যাকাউন্টে ঢোকার সাথে সাথে একজন রিক্রুটার বা অন্য ডেভেলপার যেন চমৎকৃত হয়, 
              তার জন্য স্পেশাল প্রোফাইল README অত্যন্ত কার্যকর। নিচের তথ্যগুলো পূরণ করুন এবং এক ক্লিকে 
              সম্পূর্ণ ফাইলটি পেয়ে যান।
            </p>
          </div>

          {/* Quick instructions box */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 text-xs text-stone-700 max-w-sm shrink-0 space-y-2">
            <div className="font-bold text-amber-900 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-amber-700" />
              <span>কীভাবে গিটহাবে যোগ করবেন?</span>
            </div>
            <p className="leading-relaxed">
              ১. গিটহাবে গিয়ে আপনার ইউজারনেমের নামেই একটি <strong>New Repository</strong> তৈরি করুন (যেমন: <code>{username}/{username}</code>)।<br />
              ২. রিপোজিটরিটি <strong>Public</strong> রাখুন এবং <strong>Add a README file</strong> চেক করুন।<br />
              ৩. নিচের জেনারেট করা কোডটি পেস্ট করে Commit করে দিন!
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Editor: 5 Cols */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-5">
            <h3 className="text-base font-bold text-stone-900 border-b border-stone-100 pb-3">
              ১. প্রাথমিক ও ব্যক্তিগত তথ্য
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-stone-700">গিটহাব ইউজারনেম</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="mt-1 w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-900 focus:outline-amber-600 font-mono"
                  placeholder="e.g. muntasirrahaman"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700">পূর্ণ নাম</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-900 focus:outline-amber-600"
                  placeholder="e.g. Muntasir Rahaman"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700">পেশাদার শিরোনাম (Headline)</label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="mt-1 w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-900 focus:outline-amber-600"
                  placeholder="e.g. Full-Stack Developer | Open Source Enthusiast"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700">সংক্ষিপ্ত পরিচিতি (Bio)</label>
                <textarea
                  value={aboutIntro}
                  onChange={(e) => setAboutIntro(e.target.value)}
                  rows={2}
                  className="mt-1 w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-900 focus:outline-amber-600 resize-none"
                  placeholder="আপনার মূল লক্ষ্য ও কাজের বিষয়..."
                />
              </div>
            </div>

            <h3 className="text-base font-bold text-stone-900 border-b border-stone-100 pb-3 pt-3">
              ২. বর্তমান কাজ ও লক্ষ্য
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-stone-700">🔭 বর্তমান প্রজেক্ট</label>
                <input
                  type="text"
                  value={workingOn}
                  onChange={(e) => setWorkingOn(e.target.value)}
                  className="mt-1 w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-stone-900 focus:outline-amber-600"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700">🌱 বর্তমানে শিখছি</label>
                <input
                  type="text"
                  value={learning}
                  onChange={(e) => setLearning(e.target.value)}
                  className="mt-1 w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-stone-900 focus:outline-amber-600"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700">💬 জিজ্ঞাসা করতে পারেন</label>
                <input
                  type="text"
                  value={askMeAbout}
                  onChange={(e) => setAskMeAbout(e.target.value)}
                  className="mt-1 w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-stone-900 focus:outline-amber-600"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700">📫 যোগাযোগের ইমেইল</label>
                <input
                  type="text"
                  value={reachMe}
                  onChange={(e) => setReachMe(e.target.value)}
                  className="mt-1 w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-stone-900 focus:outline-amber-600 font-mono"
                />
              </div>
            </div>

            <h3 className="text-base font-bold text-stone-900 border-b border-stone-100 pb-3 pt-3">
              ৩. প্রযুক্তি ও টুলস ব্যাজ নির্বাচন
            </h3>

            <div className="flex flex-wrap gap-1.5 max-h-56 overflow-y-auto p-1 border border-stone-100 rounded-lg">
              {popularTechBadges.map((badge) => {
                const isSelected = selectedBadges.includes(badge.name);
                return (
                  <button
                    key={badge.name}
                    type="button"
                    onClick={() => toggleBadge(badge.name)}
                    className={`px-2.5 py-1 text-xs rounded-md transition-all font-medium ${
                      isSelected
                        ? 'bg-amber-700 text-white shadow-2xs'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {badge.name}
                  </button>
                );
              })}
            </div>

            <h3 className="text-base font-bold text-stone-900 border-b border-stone-100 pb-3 pt-3">
              ৪. গিটহাব স্ট্যাটাস কার্ডস
            </h3>

            <div className="space-y-2 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showStatsCard}
                  onChange={(e) => setShowStatsCard(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500"
                />
                <span className="text-stone-700">GitHub Stats কার্ড দেখান</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showStreakCard}
                  onChange={(e) => setShowStreakCard(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500"
                />
                <span className="text-stone-700">GitHub Streak (কমিট ধারাবাহিকতা) কার্ড দেখান</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTopLangs}
                  onChange={(e) => setShowTopLangs(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500"
                />
                <span className="text-stone-700">শীর্ষ ব্যবহৃত প্রোগ্রামিং ভাষা কার্ড দেখান</span>
              </label>

              <div className="pt-2">
                <label className="text-xs font-semibold text-stone-700 block mb-1">কার্ড থিম</label>
                <select
                  value={statsTheme}
                  onChange={(e) => setStatsTheme(e.target.value)}
                  className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-900"
                >
                  <option value="tokyonight">Tokyo Night</option>
                  <option value="dracula">Dracula</option>
                  <option value="radical">Radical</option>
                  <option value="nord">Nord</option>
                  <option value="gruvbox">Gruvbox</option>
                  <option value="github_dark">GitHub Dark</option>
                  <option value="default">Light (Default)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Output: 7 Cols (Preview & Code) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs flex flex-col h-full">
            {/* Top Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
              <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg">
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
                    activeTab === 'preview'
                      ? 'bg-white text-stone-900 shadow-2xs font-semibold'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>লাইভ প্রিভিউ</span>
                </button>
                <button
                  onClick={() => setActiveTab('markdown')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
                    activeTab === 'markdown'
                      ? 'bg-white text-stone-900 shadow-2xs font-semibold'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>মার্কডাউন কোড</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 text-xs font-medium bg-amber-700 hover:bg-amber-800 text-white rounded-lg flex items-center gap-1.5 transition-colors shadow-2xs"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'কপি সম্পন্ন!' : 'কোড কপি করুন'}</span>
                </button>
                <button
                  onClick={handleDownload}
                  className="px-3 py-1.5 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>README.md</span>
                </button>
              </div>
            </div>

            {/* Content Display */}
            <div className="mt-4 flex-1">
              {activeTab === 'preview' ? (
                <div className="border border-stone-200 rounded-xl p-6 bg-white min-h-[520px] space-y-6">
                  {/* Hero Header */}
                  <div>
                    <h1 className="text-2xl font-bold text-stone-900">
                      Hi there, I'm {fullName || 'Developer'} 👋
                    </h1>
                    {headline && (
                      <p className="text-base text-stone-600 font-medium mt-1">
                        {headline}
                      </p>
                    )}
                    {aboutIntro && (
                      <p className="text-xs text-stone-500 mt-2 leading-relaxed">
                        {aboutIntro}
                      </p>
                    )}
                  </div>

                  <hr className="border-stone-100" />

                  {/* About me list */}
                  <div className="space-y-2 text-xs text-stone-700">
                    <h4 className="font-bold text-stone-900 text-sm">💫 About Me</h4>
                    {workingOn && (
                      <div>
                        🔭 I’m currently working on <strong>{workingOn}</strong>
                      </div>
                    )}
                    {learning && (
                      <div>
                        🌱 I’m currently learning <strong>{learning}</strong>
                      </div>
                    )}
                    {collaborating && (
                      <div>
                        👯 I’m looking to collaborate on <strong>{collaborating}</strong>
                      </div>
                    )}
                    {askMeAbout && (
                      <div>
                        💬 Ask me about <strong>{askMeAbout}</strong>
                      </div>
                    )}
                    {reachMe && (
                      <div>
                        📫 How to reach me: <strong>{reachMe}</strong>
                      </div>
                    )}
                  </div>

                  {/* Technologies Badges */}
                  {selectedBadges.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-stone-900 text-sm">
                        🛠️ Languages & Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {popularTechBadges
                          .filter((b) => selectedBadges.includes(b.name))
                          .map((b) => (
                            <img
                              key={b.name}
                              src={b.badgeUrl}
                              alt={b.name}
                              className="h-6 rounded shadow-2xs"
                              loading="lazy"
                            />
                          ))}
                      </div>
                    </div>
                  )}

                  {/* Stats Cards simulation */}
                  {(showStatsCard || showStreakCard || showTopLangs) && (
                    <div className="space-y-3 pt-2">
                      <h4 className="font-bold text-stone-900 text-sm">
                        📊 GitHub Activity & Stats
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                        {showStatsCard && (
                          <div className="bg-stone-900 text-white rounded-lg p-4 font-mono text-xs shadow-xs space-y-2">
                            <div className="text-amber-400 font-bold flex items-center justify-between">
                              <span>{username}'s GitHub Stats</span>
                              <BarChart2 className="w-3.5 h-3.5" />
                            </div>
                            <div className="space-y-1 text-stone-300 text-[11px]">
                              <div>Total Stars Earned: ⭐ 12+</div>
                              <div>Total Commits (2026): 340+</div>
                              <div>Total PRs: 18</div>
                              <div>Total Issues: 7</div>
                            </div>
                          </div>
                        )}
                        {showStreakCard && (
                          <div className="bg-stone-900 text-white rounded-lg p-4 font-mono text-xs shadow-xs space-y-2">
                            <div className="text-emerald-400 font-bold">
                              🔥 Contribution Streak
                            </div>
                            <div className="space-y-1 text-stone-300 text-[11px]">
                              <div>Current Streak: 14 days</div>
                              <div>Longest Streak: 42 days</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative">
                  <pre className="w-full bg-stone-950 text-stone-200 p-5 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed h-[520px]">
                    {markdownContent}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
