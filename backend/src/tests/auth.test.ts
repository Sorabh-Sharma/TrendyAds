import { AuthRepository } from '../modules/auth/auth.repository';

// 1. Stub the AuthRepository BEFORE importing the App server
const usersDb: any[] = [];
console.log('🧪 Stubbing AuthRepository database calls in-memory for testing...');

AuthRepository.prototype.findByEmail = async (email: string) => {
  return usersDb.find(u => u.email === email) || null;
};

AuthRepository.prototype.findById = async (id: string) => {
  return usersDb.find(u => u.id === id) || null;
};

AuthRepository.prototype.createUser = async (data: any) => {
  const newUser = {
    id: `mock-uuid-${Date.now()}`,
    ...data,
    role: data.role || 'USER',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  usersDb.push(newUser);
  return newUser;
};

AuthRepository.prototype.updateRefreshToken = async (userId: string, token: string | null) => {
  const user = usersDb.find(u => u.id === userId);
  if (user) {
    user.refreshToken = token;
    return user;
  }
  throw new Error('User not found');
};

// Now import app and start testing
import app from '../app';
import http from 'http';

const PORT = 5001;
const baseUrl = `http://localhost:${PORT}/api/auth`;

async function runTests() {
  const server = http.createServer(app);
  
  await new Promise<void>((resolve) => {
    server.listen(PORT, resolve);
  });
  console.log(`🚀 Test server started on port ${PORT}`);

  let testPassed = true;
  let accessToken = '';
  let cookies: string[] = [];

  const logResult = (name: string, passed: boolean, details = '') => {
    if (passed) {
      console.log(`  ✅ Passed: ${name}`);
    } else {
      console.error(`  ❌ Failed: ${name} ${details}`);
      testPassed = false;
    }
  };

  try {
    // --- Test 1: Register User ---
    const registerResponse = await fetch(`${baseUrl}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'Password123',
        name: 'Jane Doe',
        role: 'ADMIN',
      }),
    });

    const registerBody: any = await registerResponse.json();
    logResult(
      'User Registration (/register)',
      registerResponse.status === 201 && registerBody.data.email === 'test@example.com' && registerBody.data.role === 'ADMIN',
      `Status: ${registerResponse.status}, User: ${JSON.stringify(registerBody)}`
    );

    // --- Test 2: Validation Check (Invalid Email) ---
    const invalidRegResponse = await fetch(`${baseUrl}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'notanemail',
        password: 'short',
        name: 'Jane Doe',
      }),
    });

    const invalidRegBody: any = await invalidRegResponse.json();
    logResult(
      'Registration Validation (/register - Bad Inputs)',
      invalidRegResponse.status === 400 && (invalidRegBody.errors || []).length > 0,
      `Status: ${invalidRegResponse.status}`
    );

    // --- Test 3: Login User ---
    const loginResponse = await fetch(`${baseUrl}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'Password123',
      }),
    });

    const loginBody: any = await loginResponse.json();
    accessToken = loginBody.data?.accessToken;
    const rawCookies = loginResponse.headers.get('set-cookie');
    
    if (rawCookies) {
      cookies = rawCookies.split(',').map(c => c.trim().split(';')[0]);
    }

    const hasAccessTokenCookie = cookies.some(c => c.startsWith('access_token='));
    const hasRefreshTokenCookie = cookies.some(c => c.startsWith('refresh_token='));

    logResult(
      'User Login (/login)',
      loginResponse.status === 200 && !!accessToken && hasAccessTokenCookie && hasRefreshTokenCookie,
      `Status: ${loginResponse.status}, Tokens returned in headers: ${cookies.join(', ')}`
    );

    // --- Test 4: Retrieve Profile via Authorization Header ---
    const profileHeaderResponse = await fetch(`${baseUrl}/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    const profileBody: any = await profileHeaderResponse.json();
    logResult(
      'Fetch Profile (/me - Auth Header)',
      profileHeaderResponse.status === 200 && profileBody.data.email === 'test@example.com',
      `Status: ${profileHeaderResponse.status}, data: ${JSON.stringify(profileBody)}`
    );

    // --- Test 5: Retrieve Profile via Cookie Header ---
    const accessTokenCookie = cookies.find(c => c.startsWith('access_token=')) || '';
    const profileCookieResponse = await fetch(`${baseUrl}/me`, {
      method: 'GET',
      headers: {
        'Cookie': accessTokenCookie,
      },
    });

    const profileCookieBody: any = await profileCookieResponse.json();
    logResult(
      'Fetch Profile (/me - Cookie Auth)',
      profileCookieResponse.status === 200 && profileCookieBody.data.email === 'test@example.com',
      `Status: ${profileCookieResponse.status}`
    );

    // --- Test 6: Accessing Profile Without Token ---
    const unauthorizedResponse = await fetch(`${baseUrl}/me`, {
      method: 'GET',
    });

    const unauthorizedBody: any = await unauthorizedResponse.json();
    logResult(
      'Protected Route Rejection (/me - Unauthenticated)',
      unauthorizedResponse.status === 401 && unauthorizedBody.message.includes('required'),
      `Status: ${unauthorizedResponse.status}, Message: ${unauthorizedBody.message}`
    );

    // --- Test 7: Refresh Access Token ---
    const refreshTokenCookie = cookies.find(c => c.startsWith('refresh_token=')) || '';
    const refreshResponse = await fetch(`${baseUrl}/refresh`, {
      method: 'POST',
      headers: {
        'Cookie': refreshTokenCookie,
      },
    });

    const refreshBody: any = await refreshResponse.json();
    const newAccessToken = refreshBody.data?.accessToken;
    logResult(
      'Token Lifecycle Refresh (/refresh)',
      refreshResponse.status === 200 && !!newAccessToken,
      `Status: ${refreshResponse.status}, new token: ${newAccessToken}`
    );

    // --- Test 8: Logout ---
    const logoutResponse = await fetch(`${baseUrl}/logout`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    const logoutCookiesHeader = logoutResponse.headers.get('set-cookie') || '';
    logResult(
      'User Logout (/logout)',
      logoutResponse.status === 200 && logoutCookiesHeader.includes('Max-Age=0') || logoutCookiesHeader.includes('Expires='),
      `Status: ${logoutResponse.status}, cookies header returned: ${logoutCookiesHeader}`
    );

  } catch (error) {
    console.error('❌ Test execution error:', error);
    testPassed = false;
  } finally {
    server.close(() => {
      console.log('🛑 Test server stopped.');
      if (testPassed) {
        console.log('✅ ALL AUTHENTICATION FLOW TESTS PASSED SUCCESSFULLY! 🎉');
        process.exit(0);
      } else {
        console.error('❌ SOME TESTS FAILED.');
        process.exit(1);
      }
    });
  }
}

runTests();
