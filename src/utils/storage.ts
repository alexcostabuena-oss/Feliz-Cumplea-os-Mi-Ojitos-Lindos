import type { MelodyOption } from '../data/birthdayContent';

export interface BirthdayProgress {
  envelopeOpened: boolean;
  unlockedNotes: string[];
  discoveredStars: string[];
  candlesBlown: boolean;
  savedWish: string;
  herReply: string;
  customGreeting: string;
  customBody: string;
  customSender: string;
  preferredMelody: MelodyOption['id'];
  visitCount: number;
  lastVisit: string;
  firstVisit: string;
  poppedBalloons: number;
  wishTimestamp: string | null;
  replyTimestamp: string | null;
}

const STORAGE_KEY = 'ojitos_lindos_birthday_progress_v2';

export function getDefaultProgress(nowIso = new Date().toISOString()): BirthdayProgress {
  return {
    envelopeOpened: false,
    unlockedNotes: [],
    discoveredStars: [],
    candlesBlown: false,
    savedWish: '',
    herReply: '',
    customGreeting: '',
    customBody: '',
    customSender: '',
    preferredMelody: 'birthday',
    visitCount: 1,
    lastVisit: nowIso,
    firstVisit: nowIso,
    poppedBalloons: 0,
    wishTimestamp: null,
    replyTimestamp: null,
  };
}

export function loadProgress(): BirthdayProgress {
  const nowIso = new Date().toISOString();
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem('ojitos_lindos_birthday_progress_v1');
    if (!raw) {
      const initial = getDefaultProgress(nowIso);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<BirthdayProgress>;
    const hydrated: BirthdayProgress = {
      ...getDefaultProgress(nowIso),
      ...parsed,
      unlockedNotes: Array.isArray(parsed.unlockedNotes) ? parsed.unlockedNotes : [],
      discoveredStars: Array.isArray(parsed.discoveredStars) ? parsed.discoveredStars : [],
      visitCount:
        typeof parsed.visitCount === 'number' && parsed.visitCount >= 1
          ? parsed.visitCount + 1
          : 1,
      lastVisit: nowIso,
      firstVisit: typeof parsed.firstVisit === 'string' ? parsed.firstVisit : nowIso,
      poppedBalloons: typeof parsed.poppedBalloons === 'number' ? parsed.poppedBalloons : 0,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(hydrated));
    return hydrated;
  } catch {
    return getDefaultProgress(nowIso);
  }
}

export function saveProgress(progress: BirthdayProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function clearProgress(): BirthdayProgress {
  const fresh = getDefaultProgress(new Date().toISOString());
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  } catch {
    // Ignore storage failures
  }
  return fresh;
}

export function formatSpanishDate(iso: string | null): string {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function calculateProgressCount(
  progress: BirthdayProgress,
  totalNotes: number,
  totalStars: number
): {
  completed: number;
  total: number;
  percent: number;
} {
  const total = 1 + totalNotes + totalStars + 1 + 1;
  const completed =
    (progress.envelopeOpened ? 1 : 0) +
    progress.unlockedNotes.length +
    progress.discoveredStars.length +
    (progress.candlesBlown ? 1 : 0) +
    (progress.herReply.trim().length > 0 ? 1 : 0);
  const percent = Math.round((completed / total) * 100);
  return { completed, total, percent };
}
