# FixTxt

[![Netlify Status](https://api.netlify.com/api/v1/badges/cb0145ea-6dfa-4400-b8d8-e3e00f4cc98f/deploy-status)](https://app.netlify.com/sites/fixtxt/deploys)

FixTxt is a web tool that helps you fix your Right-to-Left (RTL) text when you mix it with Left-to-Right (LTR) characters, or vice-versa.

Clear formatting removes all asterisks (`*`) and Unicode bidirectional control characters. RTL, LTR, Auto-detect and Auto-fix on paste use the same cleanup before applying text direction; when lines are selected, direction fixes affect only those lines. Blank lines are left unwrapped, and existing line endings are preserved.

Copy reports success only after the clipboard write succeeds, with a notification when there is nothing to copy or clipboard access fails.

https://fixtxt.netlify.app/
