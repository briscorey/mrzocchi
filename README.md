# mrzocchi
## Translation shards (after changing page text)

Pages load a small core dictionary plus their own shard, then the full dictionary in the background.
After adding or changing visible text, rebuild the shards:

```
hugo -d /tmp/site --quiet && python3 _build/i18n/shard.py /tmp/site
```

New translations go in an append-only script like `_build/courses/i18n_phase_d.py`.

## Offline and teacher tools

- `layouts/index.sw.js` builds `/sw.js` (offline support, "Save this course for offline").
- `/teacher/` reads progress codes students make on `/me/`; nothing is uploaded. `/mission/` links are made there.

## Each August

- In `hugo.toml`, set `classYear` (e.g. "2027–28"). Set `showClassPages = false` to hide the grade class pages from the homepage; the self-study courses stay.
