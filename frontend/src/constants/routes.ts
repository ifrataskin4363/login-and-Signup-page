/**
 * Centralized route definitions for VYORA AI.
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  DASHBOARD: '/dashboard',
  CHAT: '/chat',
  WRITING_STUDIO: '/writing-studio',
  CODING_ASSISTANT: '/coding-assistant',
  LEARNING_SPACE: '/learning-space',
  HISTORY: '/history',
  SAVED_RESPONSES: '/saved-responses',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

export const AUTH_PUBLIC_ROUTES: readonly string[] = [
  ROUTES.HOME,
  ROUTES.LOGIN,
  ROUTES.SIGNUP,
  ROUTES.FORGOT_PASSWORD,
];
