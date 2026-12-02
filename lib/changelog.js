import data from '@/content/changelog.json';

// UnfollowX Pro release history (content/changelog.json), newest first.
export const releases = data.releases;
export const latestRelease = releases[0];

export const releaseDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
