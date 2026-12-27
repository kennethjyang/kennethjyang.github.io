# Design

## Context

The catalog currently has three placeholder photoshoots. The local portfolio contains 71 non-empty top-level shoots, with JPG/HEIF originals paired to compressed AVIF/MP4 files by relative path. Pixieset has 69 galleries across three pages, and GitHub Releases are the proposed public asset host. See `proposal.md` for motivation and `specs/photography/spec.md` for the behavior contract.

## Goals / Non-Goals

**Goals:**

- Define a deterministic catalog generation and release-upload process, including a reviewable Pixieset match table.
- Preserve source photo dimensions for the later lightgallery integration.

**Non-Goals:**

- Add lightgallery, manually assign tags, add purchase links, or change navigation/filter/theme behavior.
- Commit media to the repository or add runtime validation.

## Decisions

1. **One catalog entry per local top-level folder.** Subfolders become collections named after the subfolder, including Drew Belisle and Lucy Spencer within `Portrait Slam 2025`; flat folders get one `Default` collection. Collection descriptions are empty and purchase links are omitted. Media and collections use deterministic natural filename ordering, and that order is stored in the JSON.
2. **Use Pixieset names verbatim when matched.** Use an exact folder-name gallery first. Fuzzy matches are proposals requiring review. If multiple galleries match one folder and none exactly matches the folder name, retain the folder name and use the earliest source capture date rather than splitting media arbitrarily. A missing Pixieset date uses the earliest `DateTimeOriginal`; original file mtime is only the final fallback when no capture date exists.
3. **Reviewable match table** (proposed; review before generation):

| Local folder                         | Proposed Pixieset gallery                     | Event date                   | Status                                       |
| ------------------------------------ | --------------------------------------------- | ---------------------------- | -------------------------------------------- |
| 2026 Oregon Invitational             | 2026 Oregon Invitational                      | 2026-01-25                   | exact                                        |
| Alisa, Vivek, and Jon's Grad Photos  | Alisa, Vivek, and Jon's Grad Photos           | 2026-06-13                   | exact                                        |
| Andrea Botez at Vice                 | Andrea Botez at Vice                          | 2026-05-23                   | exact                                        |
| Andrew's Grad Photos                 | Andrew's Grad Photos                          | 2026-06-23                   | exact                                        |
| Angelica in Cannes                   | Angelica in Cannes                            | 2026-08-22                   | exact                                        |
| Anika Orca and Blue Whale            | The Orca and The Blue Whale                   | 2026-07-25                   | fuzzy review                                 |
| Annoying Stuff AI Gets Wrong         | Annoying Stuff AI Gets Wrong                  | 2026-02-26                   | exact                                        |
| Arc Flash Band Photos                | Arc Flash Band Photos                         | 2025-10-18                   | exact                                        |
| Asana2cee                            | Asanatou Ceesay AFWS submission and portraits | 2026-05-07                   | fuzzy review                                 |
| Ascend Fashion Show 2025             | Ascend Fashion Show 2025                      | 2025-07-26                   | exact                                        |
| Bass Canyon 2025                     | Bass Canyon 2025                              | 2025-08-14                   | exact                                        |
| Bonoan's grad photos                 | Bonoan's Grad Photos                          | 2026-07-13                   | fuzzy review                                 |
| Bryan's Grad Photos                  | Bryan's Grad Photos                           | 2026-06-08                   | exact                                        |
| Carter's Grad Photos                 | Carter's Grad Photos                          | 2026-06-08                   | exact                                        |
| CDL Seattle Session 3                | CDL Seattle Session 3                         | 2026-02-26                   | exact                                        |
| Cuffing Season at VICE Seattle       | Cuffing Season at VICE Seattle                | 2026-02-07                   | exact                                        |
| Damian Brooks at Q Nightclub         | Damian Brookz at Q Nightclub                  | 2026-02-21                   | fuzzy review                                 |
| Damian Brookz at HNTR                | Damian Brookz at Q (HNTR)                     | 2026-06-06                   | fuzzy review                                 |
| Damian Brookz at VICE                | Damian Brookz at VICE                         | 2026-01-02                   | exact; renamed from Matt Sassari at VICE     |
| Dawgs Invitational 2026              | Dawgs Invitational 2026                       | 2026-02-21                   | exact                                        |
| Emili Professional Profile Photos    | Emili's Profile Photos                        | 2025-12-30                   | fuzzy review                                 |
| Emily at Roam                        | Emily at Roam                                 | 2026-02-05                   | exact                                        |
| Evelyn's Grad Photos                 | Evelyn's Grad Photos                          | 2026-06-07                   | exact                                        |
| Flur EP                              | Flür EP Show                                  | 2025-09-25                   | fuzzy review                                 |
| Franklin Ghost Town TFP              | Franklin Ghost Town TFP                       | 2026-06-13                   | exact                                        |
| Frida K at Vice                      | Frida K at Vice                               | 2026-05-22                   | exact                                        |
| GFX Experience                       | —                                             | earliest source capture date | fallback                                     |
| Glazer Wedding and Portrait Workshop | —                                             | earliest source capture date | fallback                                     |
| Grad Photos 2025                     | Grad photos 2025                              | earliest source capture date | name match; date fallback                    |
| Haunt Slam                           | Haunt Slam 2025                               | 2025-10-04                   | fuzzy review                                 |
| Hetakuso BYC                         | Hetakuso at BYC                               | 2025-11-23                   | fuzzy review                                 |
| High Club 20-09-2026                 | High Club 20-09-2026                          | 2026-09-20                   | exact                                        |
| Husky Invitational 2023              | —                                             | earliest source capture date | fallback                                     |
| Jen's Grad Photos                    | Jen's Grad Photos                             | 2026-06-05                   | exact                                        |
| Josh Byron at Vice                   | Josh Byron at Vice                            | 2026-04-17                   | exact                                        |
| Judah Grad Photos                    | —                                             | earliest source capture date | fallback                                     |
| Julia's Grad Photos                  | Julia's Grad Photos                           | 2026-06-11                   | exact                                        |
| Kali's Grad Photos                   | Kali's Grad Photos                            | 2026-06-09                   | exact                                        |
| Kathya's Grad Photos                 | Kathya's Grad Photos                          | 2026-06-11                   | exact                                        |
| Liuba at Cielo                       | Liuba at Cielo                                | 2026-01-18                   | exact                                        |
| Liya's Grad Photos                   | Liya's Grad Photos                            | 2026-06-14                   | exact                                        |
| Maria and Dylan Wedding              | Maria & Dylan's Wedding                       | 2025-11-08                   | fuzzy review                                 |
| MGI Kultura 2025                     | —                                             | earliest source capture date | fallback                                     |
| Midnight Sailing                     | Midnight Sailing                              | 2025-09-28                   | exact                                        |
| Neumos                               | —                                             | earliest source capture date | fallback; multiple galleries                 |
| Niah Experience                      | Niah Aldrich Portrait Experience with Sony    | 2025-10-04                   | fuzzy review                                 |
| NYE 2026                             | NYE 2026                                      | 2025-12-31                   | exact; KiD CALViN gallery ignored for naming |
| Oregon Invitational 2024             | —                                             | earliest source capture date | fallback                                     |
| Pachange at Monkey Loft              | Pachanga at Monkey Loft                       | 2026-01-02                   | fuzzy review                                 |
| Pike Place with Ed                   | —                                             | earliest source capture date | fallback                                     |
| Pool TFP                             | Pool TFP                                      | 2026-01-04                   | exact                                        |
| Portrait Slam 2025                   | —                                             | earliest source capture date | fallback                                     |
| Praveer et al. Grad Photos           | Praveer et al.'s Grad Photos                  | 2026-06-23                   | fuzzy review                                 |
| Reyberd's Baptism                    | Reybert's Baptism                             | 2026-06-14                   | fuzzy review                                 |
| Riio x La Paisa                      | —                                             | earliest source capture date | fallback                                     |
| Shai Foxx Hidden Hall 2025           | —                                             | earliest source capture date | fallback                                     |
| Ship Wrek at Q Nightclub             | —                                             | earliest source capture date | fallback                                     |
| Shirley and Tuong Vy's Grad Photos   | Shirley and Tuong Vy's Grad Photos            | 2026-06-03                   | exact                                        |
| Sofia's Grad Photos                  | Sofia Grad Photos                             | 2026-06-02                   | fuzzy review                                 |
| Srushti's Grad Photos                | —                                             | earliest source capture date | fallback                                     |
| Taiko Kai Sp26                       | Taiko Kai Sp26                                | 2026-05-03                   | exact                                        |
| TCD Showcase 2025 Photos             | —                                             | earliest source capture date | fallback                                     |
| Tech Noir at Q Nightclub             | Tech Noir at Q Nightclub                      | 2026-02-21                   | exact                                        |
| Teejay Hughes 2025                   | Teejay Hughes & Canon 2025                    | 2025-09-10                   | fuzzy review                                 |
| Thalestriss at Vice                  | Thalestriss at Vice                           | 2026-05-22                   | exact                                        |
| Timothy Turner                       | —                                             | earliest source capture date | fallback                                     |
| Tinna's Grad Photos                  | Tinna's Grad Photos                           | 2026-06-11                   | exact                                        |
| TLC                                  | —                                             | earliest source capture date | fallback                                     |
| Will's Grad Photos                   | Will's Grad Photos                            | 2026-06-10                   | exact                                        |
| Wishb1 at VICE                       | Wishb1 at VICE                                | 2026-06-11                   | exact                                        |
| XR Capstone Demo Day 2026            | XR Capstone Demo Day 2026                     | 2026-03-16                   | exact                                        |

Pixieset galleries without a corresponding local folder are skipped: Col de la Bonette, Yarrow Bay Marina, Photofest 2026, Glazer's 90th, KiD CALViN at NYE 2026, Newport Coast 2025, Jenniveve's Birthday Party, Snohomish Aquatic Masters Meet, Arc Flash at Substation, NBIO Retreat 2025, Ginang Filipinas Americas 2025, DoV BTS at Neumos, and LADEY-J at Neumos.

4. **Release assets are independent of release layout.** Asset names use the slugified local relative directory, slugified filename stem, and preserved extension, for example `grad-photos-2025-andrew-grad-photos-job-0654.avif`. Upload at most 950 assets per release in deterministic path order, tagged `v0.0.1-1`, `v0.0.1-2`, and so on; approximately 11 releases are expected. Public URLs use `https://github.com/kennethjyang/kennethjyang.github.io/releases/download/<tag>/<asset-name>`.
5. **Extract metadata from originals.** Use `exiv2` for JPG and Hasselblad HEIF EXIF/XMP, and `ffprobe` for original/compressed video and compressed AVIF dimensions. Use EXIF pixel dimensions when present, with image decoding as fallback. Populate capture datetime, camera body, lens, focal length, ISO, aperture, and shutter when available; omit unavailable optional fields. Convert capture datetimes to ISO 8601 using EXIF offset information when present, otherwise UTC.
6. **Keep display dimensions in `width`/`height`.** Add optional `originalWidth`/`originalHeight` metadata to the media schema while keeping `width` and `height` required. Existing gallery/card rendering continues to use `width` and `height`; no lightgallery consumer changes are included. Allow an empty tag array while keeping tag strings non-empty when present.
7. **Match thumbnails against Pixieset covers.** Fetch the public cover, decode local compressed candidates, use perceptual hashes to shortlist candidates, and visually review the cover against the shortlist. Use the first media item when no confident match exists. Use centered focus (`50%`, `50%`) unless visual review identifies a clear offset.

## Risks / Trade-offs

- Fuzzy Pixieset names → review the table before generating JSON or uploading assets.
- Multiple Pixieset galleries for one flat folder → keep one catalog entry and use the exact-name/fallback rule instead of arbitrary media splitting.
- Partial release uploads → resume by existing release and asset names, then verify asset counts and public URLs.
- Missing or inconsistent EXIF → omit optional metadata and use the documented date fallback only when no capture date exists.
- Release limits → cap chunks below 1,000 assets and keep every asset below 2 GiB.

## Migration Plan

Generate and review the catalog in the sandbox, upload releases, then run formatting, type checking, production build, and a preview smoke test. Rollback reverts the schema/content changes; any release deletion requires an explicit user request.
