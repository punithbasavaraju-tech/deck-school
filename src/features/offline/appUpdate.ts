import { useSyncExternalStore } from 'react';

let waiting: ServiceWorker | undefined;
let listeners: readonly (() => void)[] = [];

export function offerUpdate(worker: ServiceWorker) {
  waiting = worker;
  listeners.forEach((listener) => {
    listener();
  });
}

function subscribe(listener: () => void) {
  listeners = [...listeners, listener];
  return () => {
    listeners = listeners.filter((other) => other !== listener);
  };
}

/** True when a newer version of the app is downloaded and waits for the learner. */
export const useUpdateReady = (): boolean =>
  useSyncExternalStore(subscribe, () => waiting !== undefined);

export function applyUpdate() {
  navigator.serviceWorker.addEventListener(
    'controllerchange',
    () => {
      window.location.reload();
    },
    { once: true },
  );
  waiting?.postMessage('update');
}

/** Lets the app open without internet. The app works the same when a browser refuses. */
export async function startOffline() {
  if (!('serviceWorker' in navigator)) return;
  try {
    const registration = await navigator.serviceWorker.register('./sw.js');
    const watch = (worker: ServiceWorker | null) => {
      worker?.addEventListener('statechange', () => {
        // Without a controller this is the first visit, and nothing is being replaced.
        if (worker.state === 'installed' && navigator.serviceWorker.controller) offerUpdate(worker);
      });
    };
    if (registration.waiting && navigator.serviceWorker.controller)
      offerUpdate(registration.waiting);
    watch(registration.installing);
    registration.addEventListener('updatefound', () => {
      watch(registration.installing);
    });
  } catch (error) {
    console.info('DECK SCHOOL will need internet to open.', error);
  }
}
