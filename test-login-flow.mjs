async function testFullFlow() {
  console.log('\n=== FULL AUTH FLOW TEST ===\n');
  
  const testEmail = `test${Date.now()}@example.com`;
  const testPassword = 'TestPassword123!';
  
  try {
    // Step 1: Register
    console.log('1️⃣  Registering user...');
    const registerRes = await fetch('http://localhost:3000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: testPassword })
    });
    
    if (!registerRes.ok) {
      console.log('❌ Register failed:', registerRes.status);
      return;
    }
    
    const registerData = await registerRes.json();
    console.log('✅ Registered successfully');
    console.log('   Email:', testEmail);
    console.log('   User ID:', registerData.userId);
    
    // Step 2: Login immediately (same user, same server session)
    console.log('\n2️⃣  Logging in with same credentials...');
    const loginRes = await fetch('http://localhost:3000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: testPassword })
    });
    
    if (!loginRes.ok) {
      console.log('❌ Login failed:', loginRes.status);
      const errorData = await loginRes.json();
      console.log('   Error:', errorData);
      return;
    }
    
    const loginData = await loginRes.json();
    console.log('✅ Logged in successfully');
    console.log('   Token:', loginData.access_token?.substring(0, 30) + '...');
    
    // Step 3: Access protected profile
    console.log('\n3️⃣  Accessing protected profile...');
    const profileRes = await fetch('http://localhost:3000/auth/profile', {
      headers: { 'Authorization': `Bearer ${loginData.access_token}` }
    });
    
    if (!profileRes.ok) {
      console.log('❌ Profile access failed:', profileRes.status);
      return;
    }
    
    const profileData = await profileRes.json();
    console.log('✅ Profile access successful');
    console.log('   User ID:', profileData.userId);
    console.log('   Email:', profileData.email);
    
    console.log('\n✅ FULL AUTH FLOW WORKING PERFECTLY!\n');
    
  } catch (e) {
    console.log('❌ Error:', e.message);
  }
}

await testFullFlow();
