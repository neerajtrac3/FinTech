import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://idobwuygoqazjbugfyqm.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlkb2J3dXlnb3FhempidWdmeXFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU3NTMyMDMsImV4cCI6MjA4MTMyOTIwM30.567iVl8Lrs1j1TE5b1B2-Ng8WrIsSapSXNPi0-hgFdU';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};
