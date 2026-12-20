<div align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="../../images/minimal-tv-logo-dark.svg">
<img src="../../images/minimal-tv-logo.svg" height="100" alt="BiliMinimal">
</picture>

</div>

[简体中文](../../README.md) · [English](README.en.md)

[Features](#features) · [Install](#install) · [Usage](#usage) · [Browser support](#browser-support) · [Compatibility](#compatibility) · [Transfer settings](#transfer-settings) · [Development](#development)

## Features

> **BiliMinimal is an independent fork maintained by sgwzq**, based on [festoney8’s bilibili-cleaner](https://github.com/festoney8/bilibili-cleaner).

Clean up the desktop navigation bar, player and comment section. Filter videos by duration, creator, title or BV ID, comments by author, keyword, type or level, and activity posts by creator or video title.

**What this fork adds**

- Hide all homepage recommendations and keep a search box for finding videos directly.
- Hide the Home link’s channel menu on search pages. Hide right-side header popups together or individually, including the signed-in avatar menu. A separate global setting suppresses login prompts.
- Use Chinese, English, Japanese or Korean in the settings panels. Page detection also recognizes the overseas `/en/` and `/zh-Hans/` paths.
- Transfer settings with a JSON file. To migrate, export settings from the original script, disable it, then [import the file in BiliMinimal](#transfer-settings).

![Overview of homepage search, header popup controls and JSON settings transfer](../../images/preview.svg)

## Install

### Allow userscripts to run

Firefox users can skip to [Choose a release](#choose-a-release). On Chrome or Edge:

1. Right-click the toolbar icon for your userscript manager (Tampermonkey, Violentmonkey, or ScriptCat).
2. Select **Manage extension**.
3. Turn on **Allow user scripts** if the option appears.
4. Enable **Developer mode** on the extensions page.
5. Restart the browser.

<details>
<summary>Show illustrated instructions for Chrome and Edge</summary>

![Chrome extension settings for running userscripts](../../images/how-to-install-on-chrome.svg)

![Edge extension settings for running userscripts](../../images/how-to-install-on-edge.svg)

</details>

### Choose a release

Check that your browser and userscript manager meet the [browser support requirements](#browser-support).

[Install BiliMinimal](https://github.com/sgwzq/biliminimal/releases/latest/download/biliminimal.user.js)

## Usage

Open your userscript manager on the Bilibili page you want to customize. Each page has its own menu and switches. Use the language selector in a dialog to change its language.

![Open the manager menu on Bilibili, select a panel and adjust its switches](../../images/usage-guide.svg)

| Panel | Where to use it |
| --- | --- |
| Page cleanup | Home, video, series, live, search, activity, popular and channel pages |
| Video filters | Home, video, search, popular, channel and creator pages |
| Comment filters | Video, series, activity and creator pages |
| Activity filters | Activity feed |

Enable the shortcut button to access controls from the corner of the page. The night mode command switches between light and dark themes. [Back up your settings](#transfer-settings) regularly if you use many rules or have a long blocklist. Always make a backup before switching computers or browsers.

### Page cleanup

BiliMinimal targets the current desktop version of Bilibili. Combine rules and adjust browser zoom to suit your display. If the creator support payment window fails with a NaN error, disable URL parameter cleanup and reload before retrying. On special-event livestreams, reload the page after changing settings. Bullet comment cleanup does not work on these streams.

### Video and comment filters

Video pages have independent switches but share title keyword lists. An allowlist match takes priority, so check the allowlist if a blocked item remains visible. With the corresponding filters enabled, right-click a creator to block them, a video title to block its BV ID, or a comment author to block that username.

Title keywords and comment blocklist keywords ignore case. For a regular expression, enclose the pattern in slashes, for example `/abc|\d+/`. The script supplies the `ius` flags. Short keywords and broad patterns can hide many results and trigger repeated loading. Keep allowlist patterns specific for the same reason. [See the collection of example title keywords (Chinese).](../../NOTE.md)

For duration filtering, start with 60–90 seconds to avoid losing shorter videos you enjoy. The script recognizes `/index.html` as the homepage, but enabling video filters there can trigger a notice directing you to the [root homepage](https://www.bilibili.com/). The popular, weekly and ranking pages are convenient places to update creator lists.

## Browser support

<details>
<summary>Chrome, Edge and other Chromium browsers</summary>

Chromium 105 or newer is required for selectors used by features such as navigation bar cleanup.

</details>

<details>
<summary>Firefox</summary>

In versions 103–120, visit <code>about:config</code>, accept the prompt, set <code>layout.css.has-selector.enabled</code> to true and reload. Version 121 and later support the selector by default.

</details>

<details>
<summary>Safari</summary>

Requires Safari 15.4 or newer. Functionality is untested.

</details>

The script targets desktop pages. Firefox or Edge with Tampermonkey is the suggested combination if trying it on mobile. Tampermonkey is the fully tested manager. Violentmonkey and ScriptCat have partial test coverage. Greasemonkey is untested and Stay cannot run the script.

## Compatibility

<details>
<summary><a href="https://github.com/the1812/Bilibili-Evolved">Bilibili-Evolved</a></summary>

BiliMinimal focuses on page cleanup, while Bilibili-Evolved offers a broader set of tools. Most features are distinct. For content cleanup, BiliMinimal alone covers the essentials.

</details>

<details>
<summary><a href="https://github.com/magicdawn/bilibili-gate">Bilibili-Gate</a></summary>

Compatible. Gate already includes creator and title filters for its homepage.

</details>

<details>
<summary><a href="https://github.com/MotooriKashin/Bilibili-Old">Bilibili Old Player</a></summary>

Disable BiliMinimal in the manager when using the old player. It takes over the page.

</details>

<details>
<summary><a href="https://github.com/xmcp/pakku.js">Pakku.js</a></summary>

Compatible and recommended for use alongside BiliMinimal.

</details>

<details>
<summary><a href="https://github.com/hakadao/BewlyBewly">BewlyBewly</a></summary>

Select the original Bilibili homepage in BewlyBewly for compatibility. Its redesigned homepage is unsupported.

</details>

## Transfer settings

1. On the source device, open the userscript manager on Bilibili, choose **Import or export settings**, then **Export JSON file**.
2. Copy the file to the destination device. Install BiliMinimal there, open the same menu and select **Browse for JSON file…**.
3. Choosing the file merges its settings and reloads the page. Matching keys take the imported values. Other settings are preserved.

Normal updates retain local settings. Repeat the transfer manually to copy later changes between devices.

![Export a JSON backup, transfer the file and import it on the destination device](../../images/transfer-guide.svg)

<details>
<summary>Backup and storage tools in the Tampermonkey dashboard</summary>

[Export a backup](../../images/how-to-export.svg) · [Restore a backup](../../images/how-to-import.svg) · [Cloud backup](../../images/how-to-backup-to-cloud-drive.svg)

[Enable advanced mode](../../images/how-to-edit-1.svg) → [Open the editor](../../images/how-to-edit-2.svg) → [View storage](../../images/how-to-edit-3.svg)

</details>

## Development

<details>
<summary>Branches</summary>

Submit pull requests to <code>dev</code>. The <code>main</code> branch is for test and stable releases.

</details>

<details>
<summary>Requirements</summary>

Use Node.js 24+, pnpm 12+, and a recent Chrome, Edge or Firefox installation with Tampermonkey or Violentmonkey.

</details>

<details>
<summary>Build and run</summary>

1. Clone the project and run `pnpm i`.
2. Run `pnpm dev` and install the development userscript in the browser opened by vite-plugin-monkey. Vue and SCSS changes update live. TypeScript changes trigger a page reload.
3. Run `pnpm build`. The compiled userscript is in `dist/`.

</details>

<details>
<summary>Directory guide</summary>

| Directory | Contents |
| --- | --- |
| `src/modules/` | Page cleanup rules and content filters |
| `src/components/`, `src/views/` | Reusable controls and the panels and menus that use them |
| `src/stores/`, `src/composables/` | Shared UI state and reusable reactive logic |
| `src/i18n/`, `src/types/` | Language selection, translations and shared types |
| `src/utils/` | Page detection, settings storage and migration helpers |
| `images/` | Interface assets and manual illustrations |
| `.github/workflows/`, `dist/` | CI workflows and compiled output, respectively |

</details>

## Acknowledgments

[vite-plugin-monkey](https://github.com/lisonge/vite-plugin-monkey) · [Vue](https://vuejs.org/) · [VueUse](https://github.com/vueuse/vueuse) · [Pinia](https://github.com/vuejs/pinia) · [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) · [Headless UI](https://github.com/tailwindlabs/headlessui)

## Publishing

1. Update the version in `package.json` and commit the change.
2. Tag that commit with the matching version (for example, `v1.2.3` for version `1.2.3`) and push the tag.
3. GitHub Actions checks the version, builds the project and attaches two files to the release. Install `biliminimal.user.js`. The userscript manager reads `biliminimal.meta.js` to check for updates.

![A version tag triggers a build and publishes the userscript and update metadata](../../images/release-flow.svg)

Local builds default to updates from `sgwzq/biliminimal`. Set `CLEANER_RELEASE_REPO=owner/repository` in the build environment to select a different GitHub release source.
