---
permalink: /assets/js/google-analytics-setup.js
---
window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
// With the cookie banner on, this script runs only after the visitor accepted analytics cookies,
// on the first visit and on every later visit. cookie-consent-setup.js sets analytics_storage to
// "denied" by default, so grant it here before the first hit; otherwise returning visitors are
// sent as cookieless pings, which GA4 leaves out of its reports.
{% if site.enable_cookie_consent %}
  gtag("consent", "update", { analytics_storage: "granted" });
{% endif %}
gtag("js", new Date());
gtag("config", "{{ site.google_analytics }}");
