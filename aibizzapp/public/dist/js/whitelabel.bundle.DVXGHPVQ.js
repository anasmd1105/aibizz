(() => {
  // ../aibizzapp/aibizzapp/public/js/whitelabel.bundle.js
  frappe.provide("aibizzapp");
  aibizzapp.replace_text = function(text) {
    if (!text)
      return text;
    if (typeof text !== "string")
      return text;
    return text.replace(/Frappe Framework/g, "AiBizz Hub Framework").replace(/ERPNext Framework/g, "AiBizzApp Framework").replace(/ERPNext/g, "AiBizzApp").replace(/Frappe/g, "AiBizzApp");
  };
  frappe.router.on("change", () => {
    setTimeout(() => {
      if (document.title.includes("ERPNext") || document.title.includes("Frappe")) {
        document.title = aibizzapp.replace_text(document.title);
      }
    }, 100);
  });
  $(document).on("page-change", function() {
    setTimeout(() => {
      if (document.title.includes("ERPNext") || document.title.includes("Frappe")) {
        document.title = aibizzapp.replace_text(document.title);
      }
    }, 100);
  });
  aibizzapp.setup_observer = function() {
    const targetNode = document.body;
    const config = { childList: true, subtree: true, characterData: true };
    const callback = function(mutationsList, observer2) {
      for (let mutation of mutationsList) {
        if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE) {
              if (node.nodeValue && (node.nodeValue.includes("ERPNext") || node.nodeValue.includes("Frappe"))) {
                node.nodeValue = aibizzapp.replace_text(node.nodeValue);
              }
            } else if (node.nodeType === Node.ELEMENT_NODE) {
              aibizzapp.walk_and_replace(node);
              let $node = $(node);
              if ($node.attr("title") && ($node.attr("title").toLowerCase().includes("frappe") || $node.attr("title").toLowerCase().includes("erpnext"))) {
                let newTitle = $node.attr("title").replace(/frappe/gi, "AiBizz Hub Framework").replace(/erpnext/gi, "aibizzapp");
                $node.attr("title", newTitle);
              }
              $node.find("[title]").each(function() {
                let $el = $(this);
                if ($el.attr("title") && ($el.attr("title").toLowerCase().includes("frappe") || $el.attr("title").toLowerCase().includes("erpnext"))) {
                  let newTitle = $el.attr("title").replace(/frappe/gi, "AiBizz Hub Framework").replace(/erpnext/gi, "aibizzapp");
                  $el.attr("title", newTitle);
                }
              });
              let textContent = $node.text() || "";
              if (textContent.includes("Open Source Applications for the Web") || textContent.includes("https://frappe.io/")) {
                $node.find("p").addBack("p").filter(function() {
                  return $(this).text().includes("Open Source Applications for the Web") || $(this).text().includes("Website");
                }).hide();
                const selectors = [
                  'a[href*="frappe.io"]',
                  'a[href*="github.com/frappe"]',
                  'a[href*="discuss.frappe.io"]',
                  'a[href*="linkedin.com/company/frappe-tech"]',
                  'a[href*="x.com/frappetech"]',
                  'a[href*="youtube.com/@frappetech"]',
                  'a[href*="instagram.com/frappetech"]'
                ];
                $node.find(selectors.join(", ")).closest("p").hide();
              }
            }
          });
        } else if (mutation.type === "characterData") {
          if (mutation.target.nodeValue && (mutation.target.nodeValue.includes("ERPNext") || mutation.target.nodeValue.includes("Frappe"))) {
            mutation.target.nodeValue = aibizzapp.replace_text(mutation.target.nodeValue);
          }
        }
      }
    };
    const observer = new MutationObserver(callback);
    observer.observe(targetNode, config);
  };
  aibizzapp.walk_and_replace = function(element) {
    if (["SCRIPT", "STYLE", "NOSCRIPT", "IFRAME", "OBJECT"].includes(element.tagName)) {
      return;
    }
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walker.nextNode()) {
      if (node.nodeValue && (node.nodeValue.includes("ERPNext") || node.nodeValue.includes("Frappe"))) {
        node.nodeValue = aibizzapp.replace_text(node.nodeValue);
      }
    }
    if (element.placeholder && (element.placeholder.includes("ERPNext") || element.placeholder.includes("Frappe"))) {
      element.placeholder = aibizzapp.replace_text(element.placeholder);
    }
    if (element.title && (element.title.includes("ERPNext") || element.title.includes("Frappe"))) {
      element.title = aibizzapp.replace_text(element.title);
    }
  };
  $(document).ready(function() {
    aibizzapp.walk_and_replace(document.body);
    aibizzapp.setup_observer();
    aibizzapp.override_about_dialog();
  });
  aibizzapp.override_about_dialog = function() {
    if (window.frappe && frappe.ui && frappe.ui.misc && frappe.ui.misc.about) {
      if (frappe.ui.misc.about.is_overridden)
        return;
      const original_about = frappe.ui.misc.about;
      frappe.ui.misc.about = function() {
        original_about();
        const hide_links = function() {
          if (frappe.ui.misc.about_dialog && frappe.ui.misc.about_dialog.$wrapper) {
            let $wrapper = frappe.ui.misc.about_dialog.$wrapper;
            $wrapper.find("p").filter(function() {
              return $(this).text().includes("Open Source Applications for the Web") || $(this).text().includes("Website");
            }).hide();
            const selectors = [
              'a[href*="frappe.io"]',
              'a[href*="github.com/frappe"]',
              'a[href*="discuss.frappe.io"]',
              'a[href*="linkedin.com/company/frappe-tech"]',
              'a[href*="x.com/frappetech"]',
              'a[href*="youtube.com/@frappetech"]',
              'a[href*="instagram.com/frappetech"]'
            ];
            $wrapper.find(selectors.join(", ")).closest("p").hide();
          }
        };
        hide_links();
        setTimeout(hide_links, 100);
        setTimeout(hide_links, 500);
      };
      frappe.ui.misc.about.is_overridden = true;
    } else {
      setTimeout(aibizzapp.override_about_dialog, 500);
    }
  };
  (function() {
    const style = document.createElement("style");
    style.type = "text/css";
    style.innerHTML = `
        /* Hide specific links in any modal */
        .modal-body p:has(a[href*="frappe.io"]),
        .modal-body p:has(a[href*="github.com/frappe"]),
        .modal-body p:has(a[href*="discuss.frappe.io"]),
        .modal-body p:has(a[href*="linkedin.com/company/frappe-tech"]),
        .modal-body p:has(a[href*="x.com/frappetech"]),
        .modal-body p:has(a[href*="youtube.com/@frappetech"]),
        .modal-body p:has(a[href*="instagram.com/frappetech"]) {
            display: none !important;
        }
    `;
    document.head.appendChild(style);
  })();
})();
//# sourceMappingURL=whitelabel.bundle.DVXGHPVQ.js.map
