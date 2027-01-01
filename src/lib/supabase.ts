import { createClient } from '@supabase/supabase-js';

// The site's Supabase project (automatex-site). Both values are public by design:
// the anon key only allows what the row level security rules in supabase/ allow.
// They are set here, not in GitHub secrets, so the build always points at this project.
const supabaseUrl = 'https://ysawfpksdlwbrkxdhqpr.supabase.co';
const supabaseAnonKey =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzYXdmcGtzZGx3YnJreGRocXByIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3Njg4NDcsImV4cCI6MjExNDM0NDg0N30.h9xsn5G7sbMYBJd_4mra7xDMUAi_Sb86Ek-eVvoULI4';

// Initialize the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper function to check if Supabase is properly configured
export const isSupabaseConfigured = () => Boolean(supabaseUrl && supabaseAnonKey);
