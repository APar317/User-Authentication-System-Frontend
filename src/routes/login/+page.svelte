<script lang="ts">
  import { goto } from '$app/navigation';
  import { AuthService } from '$lib/auth';
  import { login } from '$lib/stores/auth';

  let email = $state('');
  let password = $state('');
  let error = $state('');
  let loading = $state(false);

  async function handleLogin(event: Event) {
    event.preventDefault();

    if (!email || !password) {
      error = 'Please fill all fields';
      return;
    }

    loading = true;
    error = '';

    try {
      const response = await AuthService.login({ email, password });
      if (response.user) {
        login(response.user);
        goto('/');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      if (message.toLowerCase().includes('not confirmed') || message.toLowerCase().includes('email not confirmed')) {
        error = 'Your email is not confirmed yet. Please check your inbox, then try logging in again.';
      } else if (message.toLowerCase().includes('invalid login') || message.toLowerCase().includes('invalid credentials')) {
        error = 'Invalid email or password. Please try again.';
      } else {
        error = message;
      }
    } finally {
      loading = false;
    }
  }
</script>

<section class="card">
  <h1 class="section-heading">Welcome back</h1>
  <p class="section-note">Login with your Supabase account to access the protected profile page.</p>

  <form onsubmit={handleLogin}>
    <div class="form-row">
      <label for="email">Email</label>
      <input type="email" id="email" bind:value={email} required />
    </div>

    <div class="form-row">
      <label for="password">Password</label>
      <input type="password" id="password" bind:value={password} required />
    </div>

    {#if error}
      <div class="message error">{error}</div>
    {/if}

    <button class="btn-primary" type="submit" disabled={loading}>
      {#if loading}Logging in...{:else}Login{/if}
    </button>
  </form>

  <p class="section-note">
    Don't have an account? <a class="inline-link" href="/register">Register</a>
  </p>
</section>