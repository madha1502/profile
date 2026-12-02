import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

export interface GitHubPublicProfile {
  login: string;
  name: string;
  bio: string | null;
  avatarUrl: string | null;
  htmlUrl: string;
  publicRepos: number | null;
  loadedFromApi: boolean;
}

const FALLBACK_PROFILE: GitHubPublicProfile = {
  login: PROFILE.githubUsername,
  name: PROFILE.name,
  bio: 'AI & Data Science Undergraduate · Full-Stack Developer',
  avatarUrl: null,
  htmlUrl: PROFILE.githubUrl,
  publicRepos: null,
  loadedFromApi: false,
};

export function useGitHubProfile() {
  const [profile, setProfile] = useState<GitHubPublicProfile>(FALLBACK_PROFILE);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProfile() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }
        );

        if (!response.ok) {
          setLoading(false);
          return;
        }

        const data = await response.json();
        setProfile({
          login: typeof data.login === 'string' ? data.login : PROFILE.githubUsername,
          name: typeof data.name === 'string' && data.name.trim() ? data.name : PROFILE.name,
          bio: typeof data.bio === 'string' && data.bio.trim() ? data.bio : FALLBACK_PROFILE.bio,
          avatarUrl: typeof data.avatar_url === 'string' ? data.avatar_url : null,
          htmlUrl: typeof data.html_url === 'string' ? data.html_url : PROFILE.githubUrl,
          publicRepos: typeof data.public_repos === 'number' ? data.public_repos : null,
          loadedFromApi: true,
        });
      } catch {
        // Silently keep clean local fallback without fabricating statistics
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
    return () => controller.abort();
  }, []);

  return { profile, loading };
}
