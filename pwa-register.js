/* DP MATH WORLD — service worker registration.
 * Include once, near the end of index.html (after existing scripts):
 *   <script src="register-snippet.js" defer></script>
 * Registers only on https (GitHub Pages) — never on http/file/localhost
 * previews, so development is never served a stale cache. Note: this
 * also means the PWA will not register on http://localhost; test with
 * an https preview or temporarily relax the check locally.
 */
(function () {
  'use strict';

  if (!('serviceWorker' in navigator)) return;
  if (window.location.protocol !== 'https:') return;

  var updateApplied = false;
  var waitingWorker = null;

  /* Page hook: call DPMathWorldPWA.applyUpdate() from an "Update
   * available — tap to refresh" banner, or listen for the
   * 'dp-pwa-update' event on window. Nothing reloads on its own, so a
   * student mid-test is never interrupted. */
  window.DPMathWorldPWA = {
    applyUpdate: function () {
      if (waitingWorker) {
        updateApplied = true;
        waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      }
    }
  };

  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!updateApplied) return; /* first install: no reload needed */
    updateApplied = false;
    window.location.reload();
  });

  function announceUpdate(worker) {
    waitingWorker = worker;
    window.dispatchEvent(new CustomEvent('dp-pwa-update'));
    if (window.console && console.info) {
      console.info(
        '[DP MATH WORLD] Update ready. Call DPMathWorldPWA.applyUpdate() to refresh.'
      );
    }
  }

  window.addEventListener('load', function () {
    navigator.serviceWorker
      .register('sw.js', { scope: './' })
      .then(function (registration) {
        /* An update may already be waiting from a previous visit. */
        if (registration.waiting && navigator.serviceWorker.controller) {
          announceUpdate(registration.waiting);
        }

        registration.addEventListener('updatefound', function () {
          var newWorker = registration.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', function () {
            if (
              newWorker.state === 'installed' &&
              navigator.serviceWorker.controller
            ) {
              /* New version installed alongside the running one. */
              announceUpdate(newWorker);
            }
          });
        });

        /* Check for a new sw.js when the tab regains focus (cheap:
         * browsers revalidate; bump VERSION in sw.js per release). */
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'visible') {
            registration.update().catch(function () {});
          }
        });
      })
      .catch(function (error) {
        if (window.console && console.warn) {
          console.warn('[DP MATH WORLD] Service worker registration failed:', error);
        }
      });
  });
})();
