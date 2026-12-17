import { getStore } from '@netlify/blobs';
import { createImpactHandler } from './lib/impact.mjs';

// getStore is resolved inside the request so the platform context is available.
const handle = createImpactHandler({ store: async () => getStore({ name: 'stem-pathfinder-impact', consistency: 'strong' }) });
export default async function impact(request) { return handle(request); }

export const config = {
  rateLimit: { action: 'rate_limit', aggregateBy: ['domain', 'ip'], windowSize: 60, windowLimit: 30 },
};
