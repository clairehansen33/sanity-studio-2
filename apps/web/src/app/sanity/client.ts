import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: '1zfufck8',
  dataset: 'production',
  apiVersion: '2025-07-09',
  useCdn: false,
});
