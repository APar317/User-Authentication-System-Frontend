import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ufyqeuwlngwwaielsmvo.supabase.co';
const supabaseKey = 'sb_publishable_ENnxpAuvvuiGeIaf-9YUYA_4AO1dW7Z';

export const supabase = createClient(supabaseUrl, supabaseKey);