# DIAMOND KING ENGINE — GitHub Studio Mother Record

**Repository:** `TRTT-VOYAGE/TRTT-GitHub-Studio`  
**Product role:** Browser-based Bangla GitHub profile and repository documentation studio  
**Record type:** Proposed canonical Mother PR record  
**Record status:** `PROPOSED` until Owner review and merge  
**Source inspection:** 2026-12-23

## 1. Canonical identity and integration boundary

GitHub Studio is a standalone React + TypeScript + Vite web application. Its README describes a Bangla workspace for profile auditing, Profile README generation, repository documentation generation, growth guidance and project ideas.

The DIAMOND KING ENGINE should integrate this repository through source-backed metadata, interface descriptions, links and verification evidence. It must not copy the repository source tree into a central Engine repository or infer a live runtime connection from portfolio links.

- Public repository: `https://github.com/TRTT-VOYAGE/TRTT-GitHub-Studio`
- Default branch observed: `main`
- Stack observed in `package.json`: React, TypeScript, Vite, Tailwind CSS, Lucide React, Motion, Express, dotenv and Google GenAI SDK.
- Portfolio relationship: README links this repository from the public Spider Web directory; README explicitly describes this as discovery/navigation, not a runtime dependency.
- Runtime dependency on another TRTT repository: **NOT ESTABLISHED**.

## 2. Source-backed feature inventory

| Area | Source evidence | Current finding |
|---|---|---|
| Application shell | `src/App.tsx` | Five tabs: profile audit, Profile README generator, repository docs, roadmap and project ideas |
| Profile audit | `src/components/ProfileAnalyzer.tsx` | Calls GitHub's public user and repository REST endpoints directly from the browser; displays profile fields, recent repositories and a heuristic score |
| README generator | `src/components/ReadmeGenerator.tsx` | Present in source; detailed output behavior requires a separate functional review |
| Repository docs generator | `src/components/RepoDocsGenerator.tsx` | Provides preset-driven README, .gitignore and CONTRIBUTING content with copy/download controls |
| Growth roadmap | `src/components/RoadmapGuide.tsx` | Static educational guidance and navigation to generators |
| Entry point | `src/main.tsx` | Mounts React application and global stylesheet |
| Styling | `src/index.css`, `index.html` | Tailwind CSS import; Bengali and Latin font loading; Bengali document language |
| Build configuration | `vite.config.ts`, `tsconfig.json`, `package.json` | Vite build, TypeScript no-emit lint script, dependency declarations |
| Runtime secrets template | `.env.example` | Contains placeholder Gemini key and APP_URL variables; no real secret observed in the inspected template |

This is a focused source-path inspection, not a complete audit of every component, asset, route, deployment file or historical commit.

## 3. Engine registry contract

The Engine may register:

- repository identity, visibility, default branch and canonical URL;
- this Mother PR and its actual lifecycle state;
- links to the README, application entry point, feature components, package manifest and this record;
- declared stack and public API boundaries;
- known limitations, dependency and provenance notes;
- exact-head check results and dated verification evidence.

The Engine must not claim that GitHub OAuth, authenticated GitHub writes, Gemini generation, backend APIs, hosting, production deployment, or persistent user storage are live unless independently verified end-to-end.

## 4. Security, privacy and API boundaries

1. Profile audit requests public GitHub user and repository data directly from the browser. GitHub public API rate limits and availability can affect the feature.
2. The inspected ProfileAnalyzer does not add an Authorization header. Do not introduce personal access tokens or credentials into browser code.
3. `.env.example` contains placeholders only. Never commit actual API keys, OAuth secrets or production URLs containing credentials.
4. The package manifest declares `@google/genai`, `express` and `dotenv`; declaration alone does not prove a working backend or AI integration. The inspected README generator did not show an obvious direct GenAI call in the reviewed source scan; confirm the full component implementation before making any AI-live claim.
5. The profile analyzer handles public profile fields, including fields returned by GitHub such as email. Avoid unnecessary display, persistence or transmission of personal data.
6. Validate and sanitize any generated Markdown/HTML before rendering or exporting. Do not render untrusted remote content as executable HTML.
7. No authenticated GitHub write operation was established in the inspected files.

## 5. Build, licensing and maintenance gaps

- `package.json` defines `build: vite build` and `lint: tsc --noEmit`.
- No root `package-lock.json`, `AGENTS.md`, `CONTRIBUTING.md`, `LICENSE`, `pyproject.toml`, or inspected `.github/workflows/ci.yml` was found at the checked paths.
- Dependency versions use ranges; reproducible lockfile installation was not verified.
- A declared Apache-2.0 SPDX header in `src/App.tsx` does not, by itself, establish the licence for the entire repository. Root licence and third-party asset provenance require Owner review.
- Automated build, TypeScript checks, browser behavior, mobile layout, accessibility, API rate-limit behavior, and deployment were **NOT TESTED** in this Mother PR preparation.
- External font availability and any third-party badge/image services were **NOT TESTED**.

## 6. Mother PR acceptance and lifecycle

This is the proposed canonical Mother PR for `TRTT-VOYAGE/TRTT-GitHub-Studio`. Before acceptance:

- inspect the complete diff and ensure the record is accurate and contains no secrets or private data;
- verify the root licence and third-party asset provenance in a separate review;
- run `npm run lint` and `npm run build` in a controlled environment and record exact results;
- add/confirm CI only through a separately scoped, justified change if needed;
- follow the README governance statement: **the Owner retains review and merge authority**;
- after merge, read the record back from the default branch and register the actual merge commit in the Engine.

Do not create another Mother PR for this repository if this one is accepted. Later implementation work must be separate, scoped Child PRs with explicit dependencies and evidence.

## 7. Evidence vocabulary

- `PASS`: named check ran and evidence was read back.
- `FAIL`: a check ran and failed.
- `NOT TESTED`: no test was run.
- `NOT VERIFIED`: evidence is insufficient to confirm the claim.
- `BLOCKED`: a documented dependency or permission prevents progress.
- `WAITING FOR OWNER`: an explicit Owner decision or approval is required.

## 8. Current truthful status

- Repository README, package manifest and selected source files: **PASS — inspected**.
- Focused open-PR search: **no PR returned**; no existing canonical Mother PR identified by that search.
- Profile analyzer public GitHub API boundary: **PASS — source inspected**.
- GenAI runtime integration: **NOT VERIFIED**.
- Root licence and complete asset provenance: **NOT VERIFIED**.
- Build, lint, browser, mobile and accessibility checks: **NOT TESTED**.
- Production readiness and deployment: **NOT VERIFIED**.
- Mother PR acceptance: **WAITING FOR OWNER REVIEW AND MERGE**.

**Owner authority:** The repository README states that the Owner retains review and merge authority. This PR does not merge itself, add credentials, enable authenticated GitHub writes, deploy or release.
