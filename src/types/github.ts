export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  fork: boolean;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
}

export interface ProfileAuditScore {
  totalScore: number;
  hasName: boolean;
  hasBio: boolean;
  hasAvatar: boolean;
  hasLocation: boolean;
  hasBlogOrPortfolio: boolean;
  hasEnoughRepos: boolean;
  hasFollowers: boolean;
  recommendations: string[];
}
