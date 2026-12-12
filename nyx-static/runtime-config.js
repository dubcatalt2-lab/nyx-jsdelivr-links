globalThis.english_RUNTIME_CONFIG=Object.freeze({"wispUrl":"wss://vps-a556737a.vps.ovh.us/resources/live/","wispUrls":["wss://vps-a556737a.vps.ovh.us/resources/live/"],"presenceUrl":"https://nyxlearning.org/api/presence","publicOrigin":""});
// Older packaged clients resolve presence relative to this directory.
(() => {
  const packaged = new URL('api/presence', document.currentScript.src).href;
  const original = window.fetch.bind(window);
  window.fetch = function(input, init) {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
    if (url.href !== packaged || init?.method !== 'POST') return original(input, init);
    const {sessionId} = JSON.parse(init.body);
    return original('https://nyxlearning.org/api/presence', {
      method: 'POST', headers: {'Content-Type': 'text/plain'},
      credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
      body: JSON.stringify({sessionId}), signal: init.signal
    });
  };
})();
