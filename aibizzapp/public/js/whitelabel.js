// Desk Whitelabel Script
frappe.provide("aibizzapp");

aibizzapp.replace_text = function (text) {
    if (!text) return text;
    if (typeof text !== "string") return text;
    return text.replace(/ERPNext/g, "AiBizzApp").replace(/Frappe/g, "AiBizzApp");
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
});
