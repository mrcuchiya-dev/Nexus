// Read-only, single search against YouTube. Does not start Nexus or connect to its DB.
import { searchSocial } from '../bot/features/social_providers.js';
const q = process.argv.slice(2).join(' ').trim();
if (!q) {
  console.error('Provide a YouTube @handle, name, channel URL or UC channel ID.');
  process.exitCode = 1;
} else try {
  const items = await searchSocial('youtube', 'apple', q);
  console.log(JSON.stringify({
    configured: !!process.env.YOUTUBE_API_KEY?.trim(),
    results: items.map(({
      id,
      name,
      unverified
    }) => ({
      id,
      name,
      unverified: !!unverified
    }))
  }, null, 2));
  if (!items.length) {
    console.error('No matching YouTube channels found. Check the spelling or exact channel URL.');
    process.exitCode = 2;
  }
} catch (error) {
  console.error('YouTube check: ' + error.message);
  process.exitCode = 1;
}
