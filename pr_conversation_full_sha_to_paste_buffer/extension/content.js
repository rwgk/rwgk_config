(() => {
  "use strict";

  const conversationPath = /^\/[^/]+\/[^/]+\/pull\/\d+\/?$/;
  const commitPathSuffix = /^\/(?:commits|changes)\/([a-f0-9]{40})\/?$/i;
  const commitLinkSelector = '.js-discussion .TimelineItem .text-right > code > a[href*="/pull/"]';
  const buttonClass = "js-pr-conversation-full-sha-copy";
  const buttonLabel = "SHA40";

  function commitSha(link) {
    if (!conversationPath.test(location.pathname)) {
      return null;
    }

    const url = new URL(link.getAttribute("href"), location.href);
    const prPath = location.pathname.replace(/\/$/, "");
    if (url.origin !== location.origin || !url.pathname.toLowerCase().startsWith(prPath.toLowerCase() + "/")) {
      return null;
    }

    return commitPathSuffix.exec(url.pathname.slice(prPath.length))?.[1] ?? null;
  }

  function addCopyButtons() {
    if (!conversationPath.test(location.pathname)) {
      return;
    }

    for (const link of document.querySelectorAll(commitLinkSelector)) {
      const code = link.parentElement;
      if (code.nextElementSibling?.classList.contains(buttonClass) || !commitSha(link)) {
        continue;
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = `btn btn-sm ml-2 ${buttonClass}`;
      button.setAttribute("data-turbo-temporary", "");
      button.setAttribute("aria-live", "polite");
      button.title = "Copy the full commit SHA";
      button.textContent = buttonLabel;

      let resetLabel;
      button.addEventListener("click", async () => {
        clearTimeout(resetLabel);
        try {
          const sha = commitSha(link);
          if (!sha) {
            button.textContent = "Copy failed";
          } else {
            await navigator.clipboard.writeText(sha);
            button.textContent = "Copied!";
          }
        } catch {
          button.textContent = "Copy failed";
        }
        resetLabel = setTimeout(() => {
          button.textContent = buttonLabel;
        }, 1600);
      });

      code.after(button);
    }
  }

  const observer = new MutationObserver(addCopyButtons);

  function refreshConversation() {
    observer.disconnect();
    if (conversationPath.test(location.pathname)) {
      addCopyButtons();
      observer.observe(document.body, {childList: true, subtree: true});
    }
  }

  // GitHub can render a PR inside the existing document when following a link.
  document.addEventListener("turbo:load", refreshConversation);
  document.addEventListener("turbo:frame-load", refreshConversation);
  document.addEventListener("turbo:before-cache", () => observer.disconnect());
  refreshConversation();
})();
