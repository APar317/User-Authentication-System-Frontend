<script lang="ts">
  import { goto } from '$app/navigation';
  import { AuthService } from '$lib/auth';
  import { login } from '$lib/stores/auth';

  let email = $state('');
  let password = $state('');
  let error = $state('');
  let message = $state('');
  let loading = $state(false);
  let cooldownSeconds = $state(0);
  let cooldownTimer: ReturnType<typeof setInterval> | null = null;

  function startCooldown() {
    cooldownSeconds = 60;
    if (cooldownTimer) clearInterval(cooldownTimer);
    cooldownTimer = setInterval(() => {
      cooldownSeconds--;
      if (cooldownSeconds <= 0) {
        if (cooldownTimer) clearInterval(cooldownTimer);
        cooldownTimer = null;
      }
    }, 1000);
  }

  async function handleRegister(event: Event) {
    event.preventDefault();

    if (!email || !password) {
      error = 'Please fill all fields';
      message = '';
      return;
    }

    if (cooldownSeconds > 0) {
      error = `Please wait ${cooldownSeconds} seconds before trying again`;
      return;
    }

    loading = true;
    error = '';
    message = '';

    try {
      const response = await AuthService.register({ email, password });
      if (response.user) {
        login(response.user);
        goto('/');
      } else {
        message = 'Registration successful. Please check your email and confirm your account before logging in.';
        startCooldown();
      }
    } catch (err) {
      if (err instanceof Error && err.message.toLowerCase().includes('rate limit')) {
        error = 'Too many registration attempts. Wait 60 seconds before trying again, or use a different email address.';
        startCooldown();
      } else {
        error = err instanceof Error ? err.message : 'Registration failed';
      }
      message = '';
    } finally {
      loading = false;
    }
  }
</script>

<section class="card">
  <h1 class="section-heading">Create your account</h1>
  <p class="section-note">Sign up with your email and password to create a Supabase-authenticated user.</p>

  <form onsubmit={handleRegister}>
    <div class="form-row">
      <label for="email">Email</label>
      <input type="email" id="email" bind:value={email} required />
    </div>

    <div class="form-row">
      <label for="password">Password</label>
      <input type="password" id="password" bind:value={password} required minlength="6" />
    </div>

    {#if error}
      <div class="message error">{error}</div>
    {/if}
    {#if message}
      <div class="message success">{message}</div>
    {/if}

    <button class="btn-primary" type="submit" disabled={loading || cooldownSeconds > 0}>
      {#if loading}
        Registering...
      {:else if cooldownSeconds > 0}
        Wait {cooldownSeconds}s
      {:else}
        Register
      {/if}
    </button>
  </form>

  <p class="section-note">
    Already have an account? <a class="inline-link" href="/login">Login</a>
  </p>
</section>