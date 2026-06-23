// Desk Whitelabel Script
frappe.provide("aibizzapp");

aibizzapp.replace_text = function (text) {
    if (!text) return text;
    if (typeof text !== "string") return text;
    return text
        .replace(/Frappe Framework/g, "AiBizz Hub Framework")
        .replace(/ERPNext Framework/g, "AiBizzApp Framework")
        .replace(/ERPNext/g, "AiBizzApp")
        .replace(/Frappe/g, "AiBizzApp");
};

// Override title
frappe.router.on("change", () => {
    setTimeout(() => {
        if (document.title.includes("ERPNext") || document.title.includes("Frappe")) {
            document.title = aibizzapp.replace_text(document.title);
        }
    }, 100);
});

// Intercept routing logic
$(document).on("page-change", function () {
    setTimeout(() => {
        if (document.title.includes("ERPNext") || document.title.includes("Frappe")) {
            document.title = aibizzapp.replace_text(document.title);
        }
    }, 100);
});

// Setup Mutation Observer to catch React/Vue and hardcoded strings
aibizzapp.setup_observer = function () {
    const targetNode = document.body;
    const config = { childList: true, subtree: true, characterData: true };

    const callback = function (mutationsList, observer) {
        for (let mutation of mutationsList) {
            if (mutation.type === "childList") {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.TEXT_NODE) {
                        if (node.nodeValue && (node.nodeValue.includes("ERPNext") || node.nodeValue.includes("Frappe"))) {
                            node.nodeValue = aibizzapp.replace_text(node.nodeValue);
                        }
                    } else if (node.nodeType === Node.ELEMENT_NODE) {
                        aibizzapp.walk_and_replace(node);
                        
                        let $node = $(node);
                        
                        // Replace tooltip text (title attribute) that exposes underlying app names
                        if ($node.attr('title') && ($node.attr('title').toLowerCase().includes('frappe') || $node.attr('title').toLowerCase().includes('erpnext'))) {
                            let newTitle = $node.attr('title').replace(/frappe/gi, 'AiBizz Hub Framework').replace(/erpnext/gi, 'aibizzapp');
                            $node.attr('title', newTitle);
                        }
                        
                        // Also check children for title attributes
                        $node.find('[title]').each(function() {
                            let $el = $(this);
                            if ($el.attr('title') && ($el.attr('title').toLowerCase().includes('frappe') || $el.attr('title').toLowerCase().includes('erpnext'))) {
                                let newTitle = $el.attr('title').replace(/frappe/gi, 'AiBizz Hub Framework').replace(/erpnext/gi, 'aibizzapp');
                                $el.attr('title', newTitle);
                            }
                        });

                        // If the node itself is the modal, or is inside a modal, or we just check globally on added nodes
                        // Check for About dialog text and links
                        let textContent = $node.text() || "";
                        if (textContent.includes("Open Source Applications for the Web") || textContent.includes("https://frappe.io/")) {
                            // Hide the paragraph with the specific text
                            $node.find('p').addBack('p').filter(function() {
                                return $(this).text().includes("Open Source Applications for the Web") || $(this).text().includes("Website");
                            }).hide();
                            
                            // Hide paragraphs containing specific links
                            const selectors = [
                                'a[href*="frappe.io"]',
                                'a[href*="github.com/frappe"]',
                                'a[href*="discuss.frappe.io"]',
                                'a[href*="linkedin.com/company/frappe-tech"]',
                                'a[href*="x.com/frappetech"]',
                                'a[href*="youtube.com/@frappetech"]',
                                'a[href*="instagram.com/frappetech"]'
                            ];
                            $node.find(selectors.join(', ')).closest('p').hide();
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

aibizzapp.walk_and_replace = function (element) {
    // Skip scripts, styles, etc.
    if (["SCRIPT", "STYLE", "NOSCRIPT", "IFRAME", "OBJECT"].includes(element.tagName)) {
        return;
    }
    
    // Replace text nodes
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
        if (node.nodeValue && (node.nodeValue.includes("ERPNext") || node.nodeValue.includes("Frappe"))) {
            node.nodeValue = aibizzapp.replace_text(node.nodeValue);
        }
    }
    
    // Replace placeholders
    if (element.placeholder && (element.placeholder.includes("ERPNext") || element.placeholder.includes("Frappe"))) {
        element.placeholder = aibizzapp.replace_text(element.placeholder);
    }
    // Replace titles
    if (element.title && (element.title.includes("ERPNext") || element.title.includes("Frappe"))) {
        element.title = aibizzapp.replace_text(element.title);
    }
};

$(document).ready(function () {
    // Initial walk
    aibizzapp.walk_and_replace(document.body);
    // Start observing
    aibizzapp.setup_observer();
    // Override about dialog to hide Frappe links
    aibizzapp.override_about_dialog();
});

// Hide Frappe specific links in About dialog
aibizzapp.override_about_dialog = function() {
    if (window.frappe && frappe.ui && frappe.ui.misc && frappe.ui.misc.about) {
        if (frappe.ui.misc.about.is_overridden) return;
        
        const original_about = frappe.ui.misc.about;
        frappe.ui.misc.about = function() {
            original_about();
            
            const hide_links = function() {
                if (frappe.ui.misc.about_dialog && frappe.ui.misc.about_dialog.$wrapper) {
                    let $wrapper = frappe.ui.misc.about_dialog.$wrapper;
                    
                    // Hide the 'Open Source Applications for the Web' paragraph
                    $wrapper.find('p').filter(function() {
                        return $(this).text().includes("Open Source Applications for the Web") || $(this).text().includes("Website");
                    }).hide();
                    
                    // Hide paragraphs containing specific links
                    const selectors = [
                        'a[href*="frappe.io"]',
                        'a[href*="github.com/frappe"]',
                        'a[href*="discuss.frappe.io"]',
                        'a[href*="linkedin.com/company/frappe-tech"]',
                        'a[href*="x.com/frappetech"]',
                        'a[href*="youtube.com/@frappetech"]',
                        'a[href*="instagram.com/frappetech"]'
                    ];
                    $wrapper.find(selectors.join(', ')).closest('p').hide();
                }
            };

            // Run immediately and also after short delays
            hide_links();
            setTimeout(hide_links, 100);
            setTimeout(hide_links, 500);
        };
        frappe.ui.misc.about.is_overridden = true;
    } else {
        // Poll until frappe.ui.misc.about is available
        setTimeout(aibizzapp.override_about_dialog, 500);
    }
};

// Global CSS injection to guarantee About dialog links are hidden immediately via CSS pseudo-selectors
(function() {
    const style = document.createElement('style');
    style.type = 'text/css';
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
