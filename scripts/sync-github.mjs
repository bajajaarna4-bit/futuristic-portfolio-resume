#!/usr/bin/env node
/**
 * Syncs public repository metadata from GitHub for bajajaarna4-bit
 * and writes a fresh snapshot to data/github-sync.json.
 *
 * Usage: npm run sync:github
 */
import fs from "node:fs";
import path from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "bajajaarna4-bit";
const OUTPUT_PATH = path.resolve(process.cwd(), "data/github-sync.json");

async function syncGitHub() {
  const headers = {
    "User-Agent": "aarna-portfolio-sync",
    Accept: "application/vnd.github+json",
    ...(process.env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
      : {}),
  };

  console.log(`Fetching GitHub profile and repos for @${USERNAME}...`);

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${USERNAME}`, { headers }),
    fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`, {
      headers,
    }),
  ]);

  if (!userRes.ok) {
    throw new Error(`GitHub user fetch failed: ${userRes.status} ${userRes.statusText}`);
  }
  if (!reposRes.ok) {
    throw new Error(`GitHub repos fetch failed: ${reposRes.status} ${reposRes.statusText}`);
  }

  const user = await userRes.json();
  const repos = await reposRes.json();

  const snapshot = {
    syncedAt: new Date().toISOString(),
    profile: {
      login: user.login,
      name: user.name,
      bio: user.bio,
      location: user.location,
      publicRepos: user.public_repos,
      followers: user.followers,
      avatarUrl: user.avatar_url,
      htmlUrl: user.html_url,
    },
    repos: repos.map((repo) => ({
      name: repo.name,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      topics: repo.topics || [],
      homepage: repo.homepage || null,
      htmlUrl: repo.html_url,
      updatedAt: repo.updated_at,
      pushedAt: repo.pushed_at,
      fork: repo.fork,
    })),
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(snapshot, null, 2) + "\n", "utf-8");

  console.log(
    `Synced ${snapshot.repos.length} repositories for @${USERNAME} -> ${OUTPUT_PATH}`
  );
}

syncGitHub().catch((err) => {
  console.error("GitHub sync failed:", err);
  process.exit(1);
});
