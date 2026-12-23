/* bogdanvuckovic.com - tracker activation file.
   One file configures the trackers. Empty IDs disable them. Clarity also
   requires a visitor's opt-in on the canonical public website.
   Wired into every canon page as: <script src="/assets/trackers.js" defer></script> */
(function () {
  "use strict";

  var CONFIG = {
    /* Google Tag Manager container ID. Fires GA4 through the container; tags
       are then managed from the GTM web UI with no repo edits.
       Source: tagmanager.google.com, container ID in the page header. */
    gtm: "GTM-MBGWTGHQ",
    // Existing GA4 destination inside the container. Route events only, never configure it twice.
    gtmDestination: "G-WGJ3XD54PL",

    /* Google Analytics 4 measurement ID for direct gtag.js, e.g. "G-ABCDEF1234".
       Fill EITHER gtm OR ga4, never both (double counting).
       Source: analytics.google.com -> Admin -> Data streams -> web stream. */
    ga4: "",

    /* RB2B account key, from dashboard: Script -> View and install script.
       Their pixel is an inline loader script (not a plain tag), wired
       verbatim in the RB2B section below. */
    rb2b: "E63P0HYRYDOW",

    /* Public Digital Atlas project ID from its Clarity tracking code.
       An empty ID disables recording and its opt-in control. Never put an export token here. */
    clarity: "zjxc30ib05",

    /* Any additional tracker script URLs (MoltSets needs none: it is an
       agent-side API, not a site pixel). */
    extra: []
  };

  // The private analytics dashboard sets a single non-identifying preference.
  // Skip the container itself so automatic outbound clicks are excluded too.
  var excluded = navigator.webdriver === true;
  function checkExclusion() {
    if (!excluded) {
      try { excluded = /(?:^|;\s*)__Secure-atlas_skip=1(?:;|$)/.test(document.cookie); }
      catch (_) { /* Third-party frames can deny cookie access. */ }
    }
    if (excluded) {
      var id = CONFIG.ga4 || CONFIG.gtmDestination;
      if (id) window["ga-disable-" + id] = true;
    }
    return excluded;
  }
  if (checkExclusion()) return;

  // The dashboard may be opened in another tab after this one loaded.
  window.addEventListener("pageshow", checkExclusion);
  window.addEventListener("focus", checkExclusion);
  window.addEventListener("click", checkExclusion, true);
  window.addEventListener("auxclick", checkExclusion, true);

  function inject(src, onError) {
    var s = document.createElement("script");
    s.async = true;
    if (typeof onError === "function") s.onerror = onError;
    s.src = src;
    document.head.appendChild(s);
  }

  function onActivation(link, record) {
    function handle(event) {
      var button = event.type === "auxclick" ? 1 : 0;
      if (event.isTrusted && !event.defaultPrevented && event.button === button && !checkExclusion()) record();
    }
    link.addEventListener("click", handle);
    link.addEventListener("auxclick", handle);
  }

  function installClarity(projectId) {
    if (!/^[a-z0-9]+$/i.test(projectId) || !projectId || window.location.origin !== "https://bogdanvuckovic.com" ||
        window.top !== window || document.getElementById("atlas-recording-settings")) return;

    var key = "atlas.clarity-consent.v1";
    var started = false;
    var panel = document.createElement("details");
    panel.id = "atlas-recording-settings";
    panel.style.cssText = "font:normal .85rem/1.5 system-ui,sans-serif;letter-spacing:normal;text-transform:none;max-width:42ch;text-align:start;";
    panel.innerHTML = '<summary style="cursor:pointer">Session recording</summary>' +
      '<p>Microsoft Clarity can record clicks and scrolling on this site and use cookies to link your visits. ' +
      '<a href="https://privacy.microsoft.com/privacystatement">Microsoft privacy statement</a>.</p>' +
      '<label><input type="checkbox"> Allow session recording</label><p role="status"></p>';
    var checkbox = panel.querySelector("input");
    var message = panel.querySelector('[role="status"]');
    var footers = document.querySelectorAll("footer");
    var footer = footers[footers.length - 1];
    (footer || document.body).appendChild(panel);

    function allowed() {
      if (excluded || navigator.globalPrivacyControl === true) return false;
      try { return localStorage.getItem(key) === "granted"; } catch (_) { return false; }
    }

    function recordClick(name) {
      if (!started || !allowed()) return;
      window.clarity("upgrade", name);
      window.clarity("event", name);
    }

    function applyChoice() {
      var granted = allowed();
      checkbox.checked = granted;
      if (granted && !started) {
        started = true;
        window.clarity = window.clarity || function () {
          (window.clarity.q = window.clarity.q || []).push(arguments);
        };
        window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
        inject("https://www.clarity.ms/tag/" + projectId);
      } else if (!granted && started) {
        started = false;
        window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
        // With denied storage the SDK can restart in cookieless mode. A fresh page
        // enforces the saved choice and also cancels any still-loading tag.
        window.location.reload();
      }
    }

    checkbox.disabled = navigator.globalPrivacyControl === true;
    if (checkbox.disabled) message.textContent = "Recording is off because your browser signals Global Privacy Control.";
    checkbox.addEventListener("change", function () {
      try {
        localStorage.setItem(key, checkbox.checked ? "granted" : "denied");
      } catch (_) {
        checkbox.checked = false;
        message.textContent = "Your browser could not save this choice. Recording is off.";
        if (started) {
          window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
          window.location.reload();
        }
        return;
      }
      applyChoice();
    });
    window.addEventListener("storage", function (event) {
      if (event.key === key || event.key === null) applyChoice();
    });
    window.addEventListener("pageshow", applyChoice);
    applyChoice();
    return recordClick;
  }

  var recordClarityClick = installClarity(CONFIG.clarity);
  // These pages previously had no GTM or RB2B tags. They opt in only to the recording settings.
  if (document.currentScript && document.currentScript.hasAttribute("data-clarity-only")) return;

  /* GA4 (gtag.js) */
  if (CONFIG.ga4) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", CONFIG.ga4);
    inject("https://www.googletagmanager.com/gtag/js?id=" + CONFIG.ga4);
  }

  /* Google Tag Manager (loads GTM; the container fires the GA4 property).
     The noscript iframe part of Google's snippet is omitted: it exists for
     JS-disabled visitors, and analytics cannot run without JS anyway. */
  if (CONFIG.gtm) {
    window.dataLayer = window.dataLayer || [];
    // Only the public apex has a gateway. Keep one bootstrap and do not
    // replay events if a measurement request fails after the script ran.
    if (!window.__atlasGtmLoaded) {
      window.__atlasGtmLoaded = true;
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      var direct = "https://www.googletagmanager.com/gtm.js?id=" + CONFIG.gtm;
      if (window.location.origin === "https://bogdanvuckovic.com" && window.top === window) {
        inject("/tags/?id=" + CONFIG.gtm, function () {
          if (!checkExclusion() && !(window.google_tag_manager && window.google_tag_manager[CONFIG.gtm])) {
            inject(direct);
          }
        });
      } else {
        inject(direct);
      }
    }
  }

  function installContactTracking(path, selector, target, name) {
    if (window.location.origin !== "https://bogdanvuckovic.com" || window.top !== window ||
        window.location.pathname !== path) return;
    var link = document.querySelector(selector);
    if (!link || link.hasAttribute("data-atlas-tracked")) return;
    link.setAttribute("data-atlas-tracked", "");
    // GTM processes Google tag commands on its existing queue, even without a global gtag.
    function sendTag() { window.dataLayer.push(arguments); }
    onActivation(link, function () {
      if (navigator.globalPrivacyControl === true || link.href !== target) return;
      var destination = CONFIG.ga4 || (CONFIG.gtm && CONFIG.gtmDestination);
      if (destination) sendTag("event", name, { send_to: destination });
      if (recordClarityClick) recordClarityClick(name);
    });
  }
  installContactTracking("/work/website-workspace.html", 'footer a[data-atlas-cta="case-contact"]',
    window.location.origin + "/#contact", "case_contact_click");
  // A named event allows GA4 Realtime to isolate just this button.
  // Daily totals continue to count only the standard outbound click.
  installContactTracking("/", '#contact a[data-atlas-cta="linkedin"]',
    "https://www.linkedin.com/in/boovuu/", "linkedin_cta_click");

  /* RB2B pixel: their official inline loader, wired verbatim from the
     dashboard. Identifies US-traffic visitors; alerts deliver via Slack. */
  if (CONFIG.rb2b) {
    !function (key) {
      if (window.reb2b) return;
      window.reb2b = { loaded: true };
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://ddwl4m2hdecbv.cloudfront.net/b/" + key + "/" + key + ".js.gz";
      document.getElementsByTagName("script")[0].parentNode.insertBefore(s, document.getElementsByTagName("script")[0]);
    }(CONFIG.rb2b);
  }

  /* any extras */
  CONFIG.extra.forEach(inject);
})();
