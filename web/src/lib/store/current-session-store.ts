import { writable } from 'svelte/store';

export const currentSession = writable<string | null>(null);
