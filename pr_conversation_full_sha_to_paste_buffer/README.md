# GitHub PR Conversation SHA Copy

Copies a commit's full 40-character SHA from the PR's **Conversation** tab.
Click **SHA40** beside the abbreviated hash, then paste where you need it.
The button briefly shows **Copied!** after a successful clipboard write.

## Install in Chrome

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select
   `~/rwgk_config/pr_conversation_full_sha_to_paste_buffer/extension`.
3. Reload any PR tabs that were open before installation. On the
   [example PR](https://github.com/NVIDIA/cuda-python/pull/3738), both commit
   rows have a **SHA40** button.

Chrome loads the files directly from the `extension/` directory. To pick up
changes, reload the extension in `chrome://extensions` and reload the PR tabs.

The extension runs on GitHub.com so it can detect in-page navigation to PRs.
It adds buttons on PR Conversation pages and writes to the clipboard only
when clicked. It makes no network requests and requires no build step.
