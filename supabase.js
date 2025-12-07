import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ctxpchphkfecsqpsyhlh.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0eHBjaHBoa2ZlY3NxcHN5aGxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2MTc0OTgsImV4cCI6MjA4MDE5MzQ5OH0.UxfJFb8Rjb2vVSWjyZQV4K8CEHw2-oe1R6foUjKBFGM";
export const supabase = createClient(supabaseUrl, supabaseKey);
