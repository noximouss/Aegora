# Aegora Shield filter lists

Aegora Shield bundles compiled snapshots of EasyList and EasyPrivacy so filtering works offline on first launch. It checks the upstream lists on startup (after a short delay), automatically refreshes at most once per day, and keeps the last working copy when a download fails. You can also request an update in Settings → Privacy.

Sources:

- EasyList: <https://easylist.to/easylist/easylist.txt>
- EasyPrivacy: <https://easylist.to/easylist/easyprivacy.txt>
- List project and authors: <https://easylist.to/>
- List licensing and attribution: <https://easylist.to/pages/licence.html>

The EasyList and EasyPrivacy authors retain their rights. The lists are distributed under the license options described by the EasyList project; attribution is provided here as “The EasyList authors.” The compiled snapshots in `build/shield-engine*.bin` are generated from those lists and are not a replacement for the upstream sources.

The filtering engine is `@ghostery/adblocker-electron` (Mozilla Public License 2.0). Its license is included with the installed package under `node_modules/@ghostery/adblocker-electron/LICENSE`.

Filter rules can block third-party requests and cosmetic page elements. They do not guarantee removal of ads served from the same origin as video content, including some YouTube ad delivery. Site-specific exceptions may improve compatibility but reduce filtering on that site.
