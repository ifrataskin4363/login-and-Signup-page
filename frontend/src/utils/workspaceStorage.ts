import { useCallback, useSyncExternalStore } from 'react';

/**
 * Per-user local workspace storage helpers for VYORA AI.
 * Keeps conversation metadata and saved responses scoped cleanly by user ID
 * without introducing any fake or hardcoded sample records.
 */

export interface WorkspaceConversation {
  id: string;
  title: string;
  preview: string;
  mode?: 'chat' | 'writing' | 'coding' | 'learning';
  updatedAt: string;
}

export interface SavedResponseItem {
  id: string;
  title: string;
  content: string;
  category: 'writing' | 'coding' | 'learning' | 'general';
  savedAt: string;
}

const CONVERSATIONS_KEY_PREFIX = 'vyora_workspace_conversations_v1_';
const SAVED_RESPONSES_KEY_PREFIX = 'vyora_workspace_saved_responses_v1_';

const EMPTY_CONVERSATIONS: WorkspaceConversation[] = [];
const EMPTY_SAVED_RESPONSES: SavedResponseItem[] = [];

const conversationCache = new Map<string, WorkspaceConversation[]>();
const savedResponseCache = new Map<string, SavedResponseItem[]>();
const listeners = new Set<() => void>();

function notifyWorkspaceListeners(): void {
  listeners.forEach((listener) => listener());
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (!event.key) {
      conversationCache.clear();
      savedResponseCache.clear();
      notifyWorkspaceListeners();
      return;
    }
    if (event.key.startsWith(CONVERSATIONS_KEY_PREFIX)) {
      conversationCache.delete(event.key.slice(CONVERSATIONS_KEY_PREFIX.length));
      notifyWorkspaceListeners();
    } else if (event.key.startsWith(SAVED_RESPONSES_KEY_PREFIX)) {
      savedResponseCache.delete(event.key.slice(SAVED_RESPONSES_KEY_PREFIX.length));
      notifyWorkspaceListeners();
    }
  });
}

function subscribeWorkspace(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function safeReadArray<T>(key: string): T[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function safeWriteArray<T>(key: string, items: T[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private browsing write failures cleanly.
  }
}

export function getUserConversations(userId?: string | null): WorkspaceConversation[] {
  if (!userId) {
    return EMPTY_CONVERSATIONS;
  }
  const cached = conversationCache.get(userId);
  if (cached) {
    return cached;
  }
  const items = safeReadArray<WorkspaceConversation>(`${CONVERSATIONS_KEY_PREFIX}${userId}`)
    .filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string')
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  conversationCache.set(userId, items);
  return items;
}

export function deleteUserConversation(
  userId: string | null | undefined,
  conversationId: string,
): WorkspaceConversation[] {
  if (!userId) {
    return EMPTY_CONVERSATIONS;
  }
  const next = getUserConversations(userId).filter((item) => item.id !== conversationId);
  conversationCache.set(userId, next);
  safeWriteArray(`${CONVERSATIONS_KEY_PREFIX}${userId}`, next);
  notifyWorkspaceListeners();
  return next;
}

export function getUserSavedResponses(userId?: string | null): SavedResponseItem[] {
  if (!userId) {
    return EMPTY_SAVED_RESPONSES;
  }
  const cached = savedResponseCache.get(userId);
  if (cached) {
    return cached;
  }
  const items = safeReadArray<SavedResponseItem>(`${SAVED_RESPONSES_KEY_PREFIX}${userId}`)
    .filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string')
    .sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime());
  savedResponseCache.set(userId, items);
  return items;
}

export function deleteUserSavedResponse(
  userId: string | null | undefined,
  responseId: string,
): SavedResponseItem[] {
  if (!userId) {
    return EMPTY_SAVED_RESPONSES;
  }
  const next = getUserSavedResponses(userId).filter((item) => item.id !== responseId);
  savedResponseCache.set(userId, next);
  safeWriteArray(`${SAVED_RESPONSES_KEY_PREFIX}${userId}`, next);
  notifyWorkspaceListeners();
  return next;
}

export function useUserConversations(userId?: string | null): WorkspaceConversation[] {
  const getSnapshot = useCallback(() => getUserConversations(userId), [userId]);
  return useSyncExternalStore(subscribeWorkspace, getSnapshot, () => EMPTY_CONVERSATIONS);
}

export function useUserSavedResponses(userId?: string | null): SavedResponseItem[] {
  const getSnapshot = useCallback(() => getUserSavedResponses(userId), [userId]);
  return useSyncExternalStore(subscribeWorkspace, getSnapshot, () => EMPTY_SAVED_RESPONSES);
}
