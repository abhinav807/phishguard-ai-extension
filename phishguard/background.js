chrome.runtime.onInstalled.addListener(() => {
    registerPhishGuardRules();
});

chrome.runtime.onStartup.addListener(() => {
    registerPhishGuardRules();
});

function registerPhishGuardRules() {
    const redirectUrl = chrome.runtime.getURL("block.html");

    const rules = [
        // RULE 1: EXPLICIT ALLOW RULE (Priority 2 - Higher)
        // If the user is on a major search engine, completely bypass blocking.
        {
            "id": 1,
            "priority": 2, 
            "action": { "type": "allow" },
            "condition": {
                "urlFilter": "*://*.google.com/*",
                "resourceTypes": ["main_frame"]
            }
        },
        {
            "id": 2,
            "priority": 2,
            "action": { "type": "allow" },
            "condition": {
                "urlFilter": "*://*.bing.com/*",
                "resourceTypes": ["main_frame"]
            }
        },
        {
            "id": 3,
            "priority": 2,
            "action": { "type": "allow" },
            "condition": {
                "urlFilter": "*://*.yahoo.com/*",
                "resourceTypes": ["main_frame"]
            }
        },

        // RULE 2: STANDARD BLOCK RULES (Priority 1 - Lower)
        // These only trigger if the URL didn't match the higher-priority allow rules above.
        {
            "id": 10,
            "priority": 1,
            "action": { "type": "redirect", "redirect": { "url": redirectUrl } },
            "condition": { "urlFilter": "*login*", "resourceTypes": ["main_frame"] }
        },
        {
            "id": 11,
            "priority": 1,
            "action": { "type": "redirect", "redirect": { "url": redirectUrl } },
            "condition": { "urlFilter": "*verify*", "resourceTypes": ["main_frame"] }
        },
        {
            "id": 12,
            "priority": 1,
            "action": { "type": "redirect", "redirect": { "url": redirectUrl } },
            "condition": { "urlFilter": "*bank*", "resourceTypes": ["main_frame"] }
        },
        {
            "id": 13,
            "priority": 1,
            "action": { "type": "redirect", "redirect": { "url": redirectUrl } },
            "condition": { "urlFilter": "*phish*", "resourceTypes": ["main_frame"] }
        }
    ];

    chrome.declarativeNetRequest.getDynamicRules((oldRules) => {
        const oldRuleIds = oldRules.map(rule => rule.id);
        
        chrome.declarativeNetRequest.updateDynamicRules({
            removeRuleIds: oldRuleIds,
            addRules: rules
        }, () => {
            if (chrome.runtime.lastError) {
                console.error("Rule injection blocked:", chrome.runtime.lastError.message);
            } else {
                console.log("PhishGuard Priority-Based Firewall Rules Injected Successfully.");
            }
        });
    });
}