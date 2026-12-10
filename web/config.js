import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
export const SUPABASE_URL = 'https://jkvlwrcjqhsspnmyjkgl.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_rDtSrkEb5P_1c2QHHSDONw_zCCBWOwO';
export const sb = createClient(SUPABASE_URL, SUPABASE_KEY, { realtime: { params: { eventsPerSecond: 20 } } });
