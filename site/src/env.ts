import { defineEnvVars } from '@sveltejs/kit/env';

// SvelteKit 3 declares server env vars explicitly. GITHUB_TOKEN is optional: the
// release lookup falls back to v0.1.0 when it is absent or the API fails.
export const variables = defineEnvVars({
	GITHUB_TOKEN: {
		public: false,
		schema: (value) => (value && value.trim() ? value.trim() : undefined),
		description: 'Optional GitHub token used for the build-time release lookup'
	}
});
