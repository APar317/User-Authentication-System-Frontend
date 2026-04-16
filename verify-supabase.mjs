import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://ufyqeuwlngwwaielsmvo.supabase.co', 'sb_publishable_ENnxpAuvvuiGeIaf-9YUYA_4AO1dW7Z');
const email = 'testuser12345@gmail.com';
const password = 'Password123!';

(async () => {
  try {
    const response = await supabase.auth.signUp({ email, password });
    console.log('response:', JSON.stringify(response, null, 2));
  } catch (error) {
    console.error('caught error:', error);
  }
})();
