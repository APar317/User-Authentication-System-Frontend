<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { AuthService } from '$lib/auth';
  import { user, isAuthenticated } from '$lib/stores/auth';
  import type { User } from '$lib/auth';

  let profile: User | null = $state(null);
  let loading = $state(true);
  let error = $state('');

  onMount(async () => {
    if (!$isAuthenticated) {
      goto('/login');
      return;
    }

    try {
      profile = await AuthService.getProfile();
    } catch (err) {
      error = 'Failed to load profile';
    } finally {
      loading = false;
    }
  });
</script>

<section class="card">
  <h1 class="section-heading">Your profile</h1>
  <p class="section-note">This page is protected and can only be viewed after login.</p>

  {#if loading}
    <p>Loading profile…</p>
  {:else if error}
    <div class="message error">{error}</div>
  {:else if profile}
    <div class="form-row">
      <div>
        <p class="field-label">Email</p>
        <p>{profile.email}</p>
      </div>
      <div>
        <p class="field-label">User ID</p>
        <p>{profile.id}</p>
      </div>
    </div>
  {:else}
    <p>No profile data</p>
  {/if}

  <a class="btn-primary" href="/">Back to Home</a>
</section>