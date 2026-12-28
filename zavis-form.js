/* =================================================================
   EDEN AESTHETICS - Zavis form (Wix Custom Element)
   Tag: <eden-zavis-form>
   Loads the Zavis embed script in the page itself (not in Wix's
   "Embed HTML" frame), so the page address, UTM values and Google Tag
   Manager events all reach Zavis and the site's dataLayer.
   Optional attribute: form-url = another https://forms.zavis.ai/f/... link
   ================================================================= */
(function () {
  var TAG = "eden-zavis-form";
  var EMBED_SRC = "https://forms.zavis.ai/embed.js";
  // stemcells-therapies.com /dr-ehsan-sotoudeh-webinar
  var DEFAULT_FORM = "https://forms.zavis.ai/f/03479f7229c5af695914bc7f85c3ef67";
  var count = 0;

  if (customElements.get(TAG)) return;

  class EdenZavisForm extends HTMLElement {
    connectedCallback() {
      if (this._instance) return;
      // Wix's editor and Preview run this in a locked sandbox (origin "null")
      // where the form cannot load. The live site never does.
      if (window.origin === "null") {
        this.style.display = "block";
        this.style.font = "16px/1.5 sans-serif";
        this.style.padding = "24px";
        this.style.border = "1px dashed #7c472d";
        this.textContent = "Zavis webinar form. It shows here on the published page, not in the Wix editor or Preview.";
        return;
      }
      var url = this.getAttribute("form-url") || DEFAULT_FORM;
      if (url.indexOf("https://forms.zavis.ai/f/") !== 0) url = DEFAULT_FORM;

      count += 1;
      this._instance = "eden-zavis-" + count;
      this.style.display = "block";
      this.style.width = "100%";

      var box = document.createElement("div");
      box.id = this._instance + "-box";
      box.className = "eden-zavis-box";

      // Phones: use the full screen width, the form has its own side padding.
      var css = document.createElement("style");
      css.textContent =
        ".eden-zavis-box{width:100%}" +
        "@media (max-width:750px){.eden-zavis-box{width:100vw;margin-left:calc(50% - 50vw)}}";

      var script = document.createElement("script");
      script.src = EMBED_SRC;
      script.async = true;
      script.setAttribute("data-zavis", "");
      script.setAttribute("data-base-url", url);
      script.setAttribute("data-mode", "inline");
      script.setAttribute("data-target", "#" + box.id);
      script.setAttribute("data-instance", this._instance);

      this.replaceChildren(css, box, script);
    }

    // Wix changes pages without a full reload, so clean up on the way out.
    disconnectedCallback() {
      var mounted = window.Zavis && window.Zavis.get && window.Zavis.get(this._instance);
      if (mounted) mounted.destroy();
      this.replaceChildren();
      this._instance = null;
    }
  }

  customElements.define(TAG, EdenZavisForm);
})();
