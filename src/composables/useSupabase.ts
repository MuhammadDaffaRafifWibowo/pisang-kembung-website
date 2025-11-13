import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wwhzkemhljusajtciaqy.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind3aHprZW1obGp1c2FqdGNpYXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5NDg1NTYsImV4cCI6MjA3ODUyNDU1Nn0.vijVO2QhZwQY_1VoseQ85RRYfnBPPOD4tRhIgg38DFg'

export const supabase = createClient(supabaseUrl, supabaseKey)