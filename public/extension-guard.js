(function () {
  if (typeof window === 'undefined') return;

  // Prevent browser extensions from throwing when attempting to assign to a getter-only window.fetch
  try {
    var desc = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (desc && desc.configurable && typeof desc.get === 'function' && !desc.set) {
      Object.defineProperty(window, 'fetch', {
        configurable: true,
        enumerable: desc.enumerable,
        get: desc.get,
        set: function () {
          // Preserve native getter-only fetch without throwing TypeError in extension content scripts
        },
      });
    }
  } catch (_) {
    // Property may be non-configurable; capture-phase listener below handles the thrown error
  }

  // Filter uncaught errors originating exclusively from injected browser extensions
  window.addEventListener(
    'error',
    function (event) {
      var filename = event && event.filename ? String(event.filename) : '';
      var stack =
        event && event.error && event.error.stack
          ? String(event.error.stack)
          : '';
      if (
        filename.indexOf('chrome-extension://') === 0 ||
        filename.indexOf('moz-extension://') === 0 ||
        stack.indexOf('chrome-extension://') !== -1 ||
        stack.indexOf('moz-extension://') !== -1
      ) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    },
    true
  );

  window.addEventListener(
    'unhandledrejection',
    function (event) {
      var stack =
        event && event.reason && event.reason.stack
          ? String(event.reason.stack)
          : '';
      if (
        stack.indexOf('chrome-extension://') !== -1 ||
        stack.indexOf('moz-extension://') !== -1
      ) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    },
    true
  );
})();
