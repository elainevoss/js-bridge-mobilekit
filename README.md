js-bridge-mobilekit
===================

Promise bridge for MobileKit hybrid apps (2017).
The webview side of the bridge: turns the native
callback protocol into Promises with a timeout.

Files
-----
    bridge.js   the bridge
    wrap.js     per-method wrappers
Protocol
--------
    JS -> native:  MobileKitNative.call(json)
       json = {id, method, args}
    native -> JS:  MobileKit._reply(id, json)
