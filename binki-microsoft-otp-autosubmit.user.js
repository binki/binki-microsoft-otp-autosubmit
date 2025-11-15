// ==UserScript==
// @name binki-microsoft-otp-autosubmit
// @homepageURL https://github.com/binki/binki-microsoft-otp-autosubmit
// @version 1.0.0
// @match https://login.microsoftonline.com/*
// @require https://github.com/binki/binki-userscript-when-element-query-selector-async/raw/0a9c204bdc304a9e82f1c31d090fdfdf7b554930/binki-userscript-when-element-query-selector-async.js
// @require https://github.com/binki/binki-userscript-when-event-dispatched-async/raw/73f7ac014fef5e8d940dea4b37cb111146f79a17/binki-userscript-when-event-dispatched-async.js
// ==/UserScript==

(async () => {
  const otpInput = await whenElementQuerySelectorAsync(document.body, 'input[name=otc][type=tel][maxlength]');
  const expectedLength = otpInput.maxLength;
  if (expectedLength < 1) return;
  while (otpInput.value.length < expectedLength || !otpInput.validity.valid) {
    await whenEventDispatchedAsync(otpInput, 'input');
  }
  otpInput.closest('form').querySelector('input[type=submit], button:not([type]), button[type=submit]').click();
})();
