'use strict';
(() => {
 const status = document.getElementById('status');
 const params = new URLSearchParams(window.location.search);
 const codes = params.getAll('code'), states = params.getAll('state');
 const denied = params.has('error');
 history.replaceState(null, '', window.location.pathname);
 if (denied) { status.textContent = 'Authorization was declined. Return to PlutoOps to try again.'; return; }
 if (codes.length !== 1 || states.length !== 1 || codes[0].length < 1 || codes[0].length > 4096 || !/^[A-Za-z0-9_-]{43}$/.test(states[0])) {
   status.textContent = 'No valid authorization response. Start sign-in from the PlutoOps desktop app.'; return;
 }
 const local = new URL('http://127.0.0.1:8766/frontier/callback');
 local.searchParams.set('code', codes[0]);
 local.searchParams.set('state', states[0]);
 status.textContent = 'Returning to PlutoOps on this computer. Keep the desktop app open.';
 window.location.replace(local.href);
})();