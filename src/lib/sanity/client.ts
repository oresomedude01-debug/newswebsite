import { createClient } from 'next-sanity';

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-05-14';

if (!projectId) {
  console.error('CRITICAL: Sanity Project ID is missing. Please add NEXT_PUBLIC_SANITY_PROJECT_ID to your .env.local file.');
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Use CDN for fast response, but may have stale data (fine for news)
});
