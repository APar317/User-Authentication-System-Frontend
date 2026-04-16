import { createClient } from '@supabase/supabase-js';

const supabase = createClient('https://tniczuhoplzamqfvmzje.supabase.co', 'sb_publishable_if9o87O-wK9RKHDiLCvMww_kZwuFMOx');

async function testSupabase() {
  console.log('\n=== TESTING SUPABASE ===\n');
  
  try {
    const testEmail = 'validuser@gmail.com';
    const { data, error } = await supabase.auth.signUp({
      email: testEmail,
      password: 'TestPass123!'
    });
    
    if (error) {
      console.log('❌ Supabase Error:', error.message);
      console.log('Code:', error.code);
    } else {
      console.log('✅ Supabase Signup Success');
      console.log('User ID:', data.user?.id);
      console.log('Email:', data.user?.email);
    }
  } catch (e) {
    console.log('❌ Exception:', e.message);
  }
}

async function testBackendAll() {
  console.log('\n=== TESTING BACKEND APIS ===\n');
  
  const testEmail = `backend${Date.now()}@test.com`;
  const testPassword = 'BackendTest123!';
  let token = null;
  
  try {
    // Test 1: Register
    console.log('1️⃣  Testing POST /auth/register...');
    const registerRes = await fetch('http://localhost:3000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: testPassword })
    });
    
    if (registerRes.ok) {
      const registerData = await registerRes.json();
      console.log('✅ Register WORKING');
      console.log('   Response:', registerData);
    } else {
      console.log('❌ Register failed:', registerRes.status);
      return;
    }
    
    // Test 2: Login
    console.log('\n2️⃣  Testing POST /auth/login...');
    const loginRes = await fetch('http://localhost:3000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: testPassword })
    });
    
    if (loginRes.ok) {
      const loginData = await loginRes.json();
      console.log('✅ Login WORKING');
      console.log('   Got token:', loginData.access_token?.substring(0, 20) + '...');
      token = loginData.access_token;
    } else {
      console.log('❌ Login failed:', loginRes.status);
      return;
    }
    
    // Test 3: Profile (protected)
    console.log('\n3️⃣  Testing GET /auth/profile (protected)...');
    if (token) {
      const profileRes = await fetch('http://localhost:3000/auth/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (profileRes.ok) {
        const profileData = await profileRes.json();
        console.log('✅ Profile WORKING');
        console.log('   User data:', profileData);
      } else {
        console.log('❌ Profile failed:', profileRes.status);
      }
    }
    
  } catch (e) {
    console.log('❌ Backend error:', e.message);
  }
}

await testSupabase();
await testBackendAll();
console.log('\n=== ALL TESTS COMPLETE ===\n');
