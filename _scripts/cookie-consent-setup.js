---
permalink: /assets/js/cookie-consent-setup.js
---
/**
 * Cookie Consent Configuration
 * Documentation: https://cookieconsent.orestbida.com/
 *
 * GDPR-Compliant Approach:
 * - Analytics scripts use type="text/plain" data-category="analytics"
 * - The library blocks all marked scripts until user consents
 * - Scripts NEVER run until explicit consent is given
 * - Google Consent Mode is used for Google Analytics privacy mode before consent
 * - Other analytics (Cronitor, Pirsch, OpenPanel) are blocked until consent given
 *
 * Supported Analytics Providers:
 * - Cronitor RUM
 * - Google Analytics (GA4)
 * - OpenPanel Analytics
 * - Pirsch Analytics
 */

// Initialize Google Consent Mode BEFORE any tracking
// This tells Google services to operate in privacy mode until user consents
window.dataLayer = window.dataLayer || [];

// Reuse existing global gtag if it was already defined (e.g. by other GA scripts)
// to avoid redefining it multiple times when consent is granted.
if (typeof window.gtag !== 'function') {
  window.gtag = function() {
    window.dataLayer.push(arguments);
  };
}

// Local alias for convenience in this file
var gtag = window.gtag;
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'analytics_storage': 'denied',
  'functionality_storage': 'denied',
  'personalization_storage': 'denied'
});

// Wait for the library to be available
var cookieConsentRetryCount = 0;
var COOKIE_CONSENT_MAX_RETRIES = 50; // 5 seconds max wait time

function initializeCookieConsent() {
  // Check if CookieConsent is available
  if (!window.CookieConsent) {
    if (cookieConsentRetryCount++ < COOKIE_CONSENT_MAX_RETRIES) {
      // Library not yet loaded, try again after a short delay
      setTimeout(initializeCookieConsent, 100);
    } else {
      console.error('CookieConsent library failed to load');
    }
    return;
  }

  window.CookieConsent.run({
    categories: {
      necessary: {
        enabled: true,
        readOnly: true
      },
      analytics: {}
    },

    // The Chinese page (<html lang="zh-CN">) gets the Chinese text.
    language: {
      default: (document.documentElement.lang || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en',
      translations: {
        en: {
          consentModal: {
            title: 'Cookies',
            description: 'This site uses Google Analytics to count visits. Analytics cookies are set only if you accept.',
            acceptAllBtn: 'Accept',
            acceptNecessaryBtn: 'Reject',
            showPreferencesBtn: 'Manage preferences'
          },
          preferencesModal: {
            title: 'Cookie preferences',
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Reject all',
            savePreferencesBtn: 'Save selection',
            closeIconLabel: 'Close',
            sections: [
              {
                title: 'Necessary cookies',
                description: 'One cookie stores your choice on this banner. It cannot be turned off.',
                linkedCategory: 'necessary'
              },
              {
                title: 'Analytics cookies',
                description: 'Google Analytics uses these cookies to count visits and see where visitors come from.',
                linkedCategory: 'analytics'
              }
            ]
          }
        },
        zh: {
          consentModal: {
            title: 'Cookie',
            description: '本站使用 Google Analytics 统计访问量，只有在你同意后才会设置统计用的 Cookie。',
            acceptAllBtn: '同意',
            acceptNecessaryBtn: '拒绝',
            showPreferencesBtn: '管理设置'
          },
          preferencesModal: {
            title: 'Cookie 设置',
            acceptAllBtn: '全部同意',
            acceptNecessaryBtn: '全部拒绝',
            savePreferencesBtn: '保存当前选择',
            closeIconLabel: '关闭',
            sections: [
              {
                title: '必要的 Cookie',
                description: '一个 Cookie 用来记住你在这里做的选择，无法关闭。',
                linkedCategory: 'necessary'
              },
              {
                title: '统计用的 Cookie',
                description: 'Google Analytics 用这些 Cookie 统计访问量和访问来源。',
                linkedCategory: 'analytics'
              }
            ]
          }
        }
      }
    },

    // Runs on the first choice and on every later page load with a stored choice.
    onConsent: updateConsentMode,

    // Runs when the visitor changes the choice.
    onChange: updateConsentMode
  });

  /**
   * Passes the visitor's choice to Google Consent Mode. The callbacks of cookieconsent v3 receive
   * {cookie}, not a map of categories, so read the choice through acceptedCategory().
   */
  function updateConsentMode() {
    gtag('consent', 'update', {
      'analytics_storage': window.CookieConsent.acceptedCategory('analytics') ? 'granted' : 'denied',
      'ad_storage': 'denied',
      'functionality_storage': 'denied',
      'personalization_storage': 'denied'
    });
  }
}

// Initialize when the library is available
initializeCookieConsent();

