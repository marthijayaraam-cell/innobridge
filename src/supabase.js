import { createClient } from '@supabase/supabase-js'

const supabaseUrl =  'https://rlecbblonmebctoiedss.supabase.co'

const supabaseKey = 'sb_publishable_0VJZbc3jJKaaHhZKLVjFHg_2NZv9Aiv'


export const supabase = createClient(supabaseUrl, supabaseKey)