/**
 * Per-method wrappers (2017).
 *
 * Timeout: a bridge call that the native side never
 * answers (activity torn down mid-call) would hang
 * the Promise forever. We race against a timer.
 */
(function (global) {
  "use strict";

  var core = global.MobileKit;
  if (!core) throw new Error("MobileKit core not loaded");

  function callWithTimeout(method, args, ms) {
    var t = ms || 10000;
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () {
        reject(new Error("bridge timeout: " + method));
      }, t);
      core.call(method, args).then(
        function (r) { clearTimeout(timer); resolve(r); },
        function (e) { clearTimeout(timer); reject(e); }
      );
    });
  }

  global.MobileKitMethods = {
    getDevice: function () {
      return callWithTimeout("getDevice", {});
    },
    openExternal: function (url) {
      return callWithTimeout("openExternal",
                             { url: url });
    },
    vibrate: function (ms) {
      return callWithTimeout("vibrate",
                             { ms: ms || 300 });
    }
  };
})(window);
