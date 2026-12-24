// Evidence Rundown Newsletter Archive
// This file is the single source of truth for newsletter links on the website.
// The pipeline updates the `updates` array after each newsletter is sent.
// Schema: { date, label, tags?, htmlPath?, links: [{ title, driveId, audioId?, audioBytes?, audioSeconds?, spotifyEpisodeId?, htmlPath? }] }
//   date:    "2 Oct 2026" (day, short month, year)
//   label:   descriptive name, e.g. "EM Evidence Rundown — Issue 32" (shown in the Latest banner)
//   audioId: Drive ID of the audio summary for that issue (not a separate link); audio.js plays it on the page
//   audioBytes, audioSeconds: the MP3's size and length; with these the audio is also a podcast episode (scripts/build-podcast.js)
//   spotifyEpisodeId: the issue's podcast episode on Spotify (the 22 characters after /episode/ in
//            its link). When set, the page uses Spotify's player, with the Drive audio as a fallback.
//   htmlPath: the issue's page on this site, e.g. "/newsletters/em/issue-32.html" (made by
//            scripts/build-issue-pages.py). On the entry when it has one PDF; on each link when
//            an entry holds several issues.
// driveId: Google Drive file ID — must be set to "Anyone with the link can view"
// `node scripts/validate-updates.js` checks this file; Netlify runs it before every deploy.

const docIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.5rem;flex-shrink:0;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`;

// ============================================================
// NEWSLETTER DATA — newest entries at TOP
// ============================================================
const updates = [
  {
    date: "24 Dec 2026",
    label: "Extrication Evidence Rundown — Issue 1 (December 2026)",
    htmlPath: "/newsletters/extrication/issue-1.html",
    tags: ["fire and rescue", "pre-hospital"],
    links: [
      { title: "Extrication Evidence Rundown — Issue 1 (December 2026)", driveId: "1eeula5-eoNekObTYgt6T9ZK-Og54jvhM", audioId: "15y3qmkCXM_8NM0IXnO3oKtwM1NOIJWZh", audioBytes: 8268183, audioSeconds: 1033 }
    ]
  },
  {
    date: "24 Dec 2026",
    label: "EM Evidence Rundown — Issue 44",
    htmlPath: "/newsletters/em/issue-44.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 44", driveId: "1B7nEYSPmLHBazjYCpvS_SOqxD87hCoOm", audioId: "1WhTLZMS8ZNyfTHyWn5KHNX8PzYvAr3sC", audioBytes: 8357997, audioSeconds: 1045 }
    ]
  },
  {
    date: "23 Dec 2026",
    label: "Major Trauma Evidence Rundown — Issue 9 (December 2026)",
    htmlPath: "/newsletters/trauma/issue-9.html",
    tags: [],
    links: [
      { title: "Major Trauma Evidence Rundown — Issue 9 (December 2026)", driveId: "1A_lpI-sZRJ63e_hOfgr3i3V6xTSt93iZ", audioId: "1Si1-mK_vFXJPOxdUC_20wiSFVRLkcyJq", audioBytes: 9227415, audioSeconds: 1153 }
    ]
  },
  {
    date: "17 Dec 2026",
    label: "EM Evidence Rundown — Issue 43",
    htmlPath: "/newsletters/em/issue-43.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 43", driveId: "1rK75b0FQ2m8HoXdPvZwEyy82hucylH7Y", audioId: "1US6CKmJiRJWSWrVmaX8kHSA071xl95yA", audioBytes: 8743959, audioSeconds: 1092 }
    ]
  },
  {
    date: "10 Dec 2026",
    label: "EM Evidence Rundown — Issue 42",
    htmlPath: "/newsletters/em/issue-42.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 42", driveId: "1x1nhKl67Zn7KM1EynGFX7-r7dRWJxNf7", audioId: "1kApWHYI9Ni53CTjXTZH-YVqksMpsKz0M", audioBytes: 7922199, audioSeconds: 990 }
    ]
  },
  {
    date: "4 Dec 2026",
    label: "Anaesthetics & ICU Evidence Rundown — Issue 11 (December 2026)",
    htmlPath: "/newsletters/anaes/issue-11.html",
    tags: [],
    links: [
      { title: "Anaesthetics & ICU Evidence Rundown — Issue 11 (December 2026)", driveId: "1bkkF6uamn_0s924xlFAnjxLAi9LwP5SY", audioId: "1i0NkJwB1Khr8Gvlk2q22icf_nxzW1Bi6", audioBytes: 9324951, audioSeconds: 1165 }
    ]
  },
  {
    date: "3 Dec 2026",
    label: "EM Evidence Rundown — Issue 41",
    htmlPath: "/newsletters/em/issue-41.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 41", driveId: "1M6l2Y9vp30bZr5dmXFEUYaQ_TiYGyyIi", audioId: "1p1Rq2pawXKKlMt2f0DF6eFmqFCbcDsLP", audioBytes: 9612375, audioSeconds: 1201 }
    ]
  },
  {
    date: "2 Dec 2026",
    label: "PHEM Evidence Rundown — Issue 11 (December 2026)",
    htmlPath: "/newsletters/phem/issue-11.html",
    tags: [],
    links: [
      { title: "PHEM Evidence Rundown — Issue 11 (December 2026)", driveId: "1vpdfoxrpFsiG5pluNaAv8vViGPoQVD7R", audioId: "15CnHb_xdxQ9kcAlcf26RkuWQI1jW6kpI", audioBytes: 9066477, audioSeconds: 1133 }
    ]
  },
  {
    date: "26 Nov 2026",
    label: "EM Evidence Rundown — Issue 40",
    htmlPath: "/newsletters/em/issue-40.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 40", driveId: "1ZfRoAgA6sP0jY81UxYCrTDArKzpXF_dv", audioId: "1NR4RvM8sXrYPr2niPi_D21J2gR5-NgkX", audioBytes: 8509335, audioSeconds: 1063 }
    ]
  },
  {
    date: "19 Nov 2026",
    label: "EM Evidence Rundown — Issue 39",
    htmlPath: "/newsletters/em/issue-39.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 39", driveId: "1wp_Mnnhw-c5jcasf0SDzicZIk_JviXT8", audioId: "1WBketNp1ki8OUtuGnmKbsuILagTEMSpV", audioBytes: 9897495, audioSeconds: 1236, spotifyEpisodeId: "33HQWmZHUhbud6i7ShSWsY" }
    ]
  },
  {
    date: "18 Nov 2026",
    label: "Extrication Evidence Rundown — Special Edition in Spanish and French",
    tags: ["special edition", "fire and rescue", "translation"],
    links: [
      { title: "Extrication Evidence Rundown — Special Edition, Spanish (Extricación de víctimas: resumen de la evidencia)", driveId: "17gISHAuV588IY5B0sLv64qs9yWMXIkTU" },
      { title: "Extrication Evidence Rundown — Special Edition, French (Extraction des victimes : synthèse des données probantes)", driveId: "1D31r3SJMaGZ57wPhHjE6qZefJvbGgO83" }
    ]
  },
  {
    date: "15 Nov 2026",
    label: "Extrication Evidence Rundown — Special Edition (November 2026)",
    htmlPath: "/newsletters/extrication/2026-11-15.html",
    tags: ["special edition", "fire and rescue", "pre-hospital"],
    links: [
      { title: "Extrication Evidence Rundown — Special Edition (November 2026)", driveId: "1A7FZNauaa949atILlhbTQuKt1WaLOuoy", audioId: "1NpP3T2fuj7aY54X_-l8jyWAnYkgi985Z", audioBytes: 9191853, audioSeconds: 1149, spotifyEpisodeId: "6wCOJZ2hBk0ViRnPzws0Gh" }
    ]
  },
  {
    date: "12 Nov 2026",
    label: "EM Evidence Rundown — Issue 38",
    htmlPath: "/newsletters/em/issue-38.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 38", driveId: "11MhlVVXJsLG8-xwRUO9VycUtbrJnNRh6", audioId: "1gs1jK_qNJjcc0hlCnS8b1xenGhFqyMc2", audioBytes: 9335661, audioSeconds: 1167, spotifyEpisodeId: "4YqA30QbOOge6fdu8WjvKL" }
    ]
  },
  {
    date: "5 Nov 2026",
    label: "EM Evidence Rundown — Issue 37",
    htmlPath: "/newsletters/em/issue-37.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 37", driveId: "1ficT1znMgDOEjEX5Zx9LSN8xCe47PEue", audioId: "1B6IADHNasr2lyqLlSXlOrbK6hUq0UK9J", audioBytes: 9654615, audioSeconds: 1206, spotifyEpisodeId: "4b9iypQktLLseZbQt7QXuX" }
    ]
  },
  {
    date: "5 Nov 2026",
    label: "Major Trauma Evidence Rundown — Issue 8 (November 2026)",
    htmlPath: "/newsletters/trauma/issue-8.html",
    tags: [],
    links: [
      { title: "Major Trauma Evidence Rundown — Issue 8 (November 2026)", driveId: "1FbtnMXXZGUWckARtC9-ZUGdjG3r3vlXH", audioId: "1LcS1BChg1ELJOpAAlQ0QY9V9vq-yZECz", audioBytes: 9838935, audioSeconds: 1229, spotifyEpisodeId: "3TPnddNybTdeS8yWTlTXe7" }
    ]
  },
  {
    date: "3 Nov 2026",
    label: "Anaesthetics & ICU Evidence Rundown — Issue 10 (November 2026)",
    htmlPath: "/newsletters/anaes/issue-10.html",
    tags: [],
    links: [
      { title: "Anaesthetics & ICU Evidence Rundown — Issue 10 (November 2026)", driveId: "1oKPKzk6iomKwBEpLibDT5Pc5nByk0hrp", audioId: "1X8B60gu8IOMYp4D5a_t5Zdx7bzpqtQgM", audioBytes: 8847255, audioSeconds: 1105, spotifyEpisodeId: "6nbXHmn7p5iGrS5lblXy55" }
    ]
  },
  {
    date: "2 Nov 2026",
    label: "PHEM Evidence Rundown — Issue 10 (November 2026)",
    htmlPath: "/newsletters/phem/issue-10.html",
    tags: [],
    links: [
      { title: "PHEM Evidence Rundown — Issue 10 (November 2026)", driveId: "1xt8QNe-7tbcb25CPi9Pn8UbtB3Oh0k6I", audioId: "1GLLMyO0N2o044CcY4u0qGAeqMIqA5_eA", audioBytes: 9133335, audioSeconds: 1141, spotifyEpisodeId: "2XhApf2FiwVGCwxMhDHlnL" }
    ]
  },
  {
    date: "29 Oct 2026",
    label: "EM Evidence Rundown — Issue 36",
    htmlPath: "/newsletters/em/issue-36.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 36", driveId: "1G51QnptupOfexJ4ovs9tBiH7ED7NEtly", audioId: "1R-9f52rnsnqkXUnQUZGFj_17NOzQKwmX", audioBytes: 9855639, audioSeconds: 1231, spotifyEpisodeId: "1Mpu5c2xwFg6BnAuB6A2TK" }
    ]
  },
  {
    date: "23 Oct 2026",
    label: "EM Evidence Rundown — Issue 35",
    htmlPath: "/newsletters/em/issue-35.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 35", driveId: "1gL8t7EnlKBxEZaEwVvE-ddGijM1L6E_D", audioId: "1--9FBsyPIi_LDSwmvvcIZVyoJePxcLIn", audioBytes: 9813399, audioSeconds: 1226, spotifyEpisodeId: "76V2WbtDQFj9luzyZT0OGu" }
    ]
  },
  {
    date: "15 Oct 2026",
    label: "EM Evidence Rundown — Issue 34",
    htmlPath: "/newsletters/em/issue-34.html",
    tags: [],
    links: [
      { title: "EM Evidence Rundown — Issue 34", driveId: "1uQYB6VZBv3Vw5zO8hqXGvhTliOAYbXcC", audioId: "1PadEN1qdwBlD4-fW1wSat3M4vamVv_n9", audioBytes: 3582807, audioSeconds: 447 }
    ]
  },
  {
    date: "9 Oct 2026",
    label: "Issue 33 \u2014 EM Evidence Rundown",
    htmlPath: "/newsletters/em/issue-33.html",
    links: [
      { title: "EM Evidence Rundown \u2014 Issue 33", driveId: "1NBNPlsQuQtMYuY4tpDgpjGTOV8YDpQgf" }
    ]
  },
  {
    date: "3 Oct 2026",
    label: "Major Trauma Evidence Rundown — Issue 7 (October 2026)",
    htmlPath: "/newsletters/trauma/issue-7.html",
    links: [
      { title: "Major Trauma Evidence Rundown — Issue 7 (October 2026)", driveId: "16JecnQS-vJ1EB6AHVbgJkyMWYppJyn21" }
    ]
  },
  {
    date: "2 Oct 2026",
    label: "Anaesthetics & ICU Evidence Rundown — Issue 9 (October 2026)",
    htmlPath: "/newsletters/anaes/issue-9.html",
    links: [
      { title: "Anaesthetics & ICU Evidence Rundown — October 2026", driveId: "1HmBc6BIS8Q_qT8esQ_jfl1PlP2Xq3-DZ" }
    ]
  },
  {
    date: "2 Oct 2026",
    label: "Issue 32 — EM Evidence Rundown",
    htmlPath: "/newsletters/em/issue-32.html",
    links: [
      { title: "EM Evidence Rundown — Issue 32", driveId: "1HIUFjEWwXmyLDgGNDaGjs749dnuDRBhL" }
    ]
  },
  {
    date: "2 Oct 2026",
    label: "PHEM Evidence Rundown — Issue 9 (October 2026)",
    htmlPath: "/newsletters/phem/issue-9.html",
    links: [
      { title: "PHEM Evidence Rundown — October 2026", driveId: "1stPFnrMGxTVqskTOxGsH3EqNUKN24bVB" }
    ]
  },
  {
    date: "1 Oct 2026",
    label: "Q3 2026 — Anaesthetics State of the Science",
    htmlPath: "/newsletters/quarterly/2026-q3-anaes.html",
    tags: ["quarterly", "ebook"],
    links: [
      { title: "Anaesthetics & ICU Evidence — Q3 2026 State of the Science", driveId: "1Q6Y1QVhwcLamOCZRwuBS_Cgb_od1T5ZT" }
    ]
  },
  {
    date: "1 Oct 2026",
    label: "Q3 2026 — PHEM State of the Science",
    htmlPath: "/newsletters/quarterly/2026-q3-phem.html",
    tags: ["quarterly", "ebook"],
    links: [
      { title: "PHEM Evidence — Q3 2026 State of the Science", driveId: "1yrYjm10aUVXD8LNzH13GMjfyCAHmgCt6" }
    ]
  },
  {
    date: "29 Sep 2026",
    label: "Q3 2026 — EM State of the Science (corrected edition, 23 Dec)",
    htmlPath: "/newsletters/quarterly/2026-q3-em.html",
    tags: ["quarterly", "ebook"],
    links: [
      { title: "EM Evidence — Q3 2026 State of the Science", driveId: "19ERzlQBRsiHJlaYqfkrlz5_vpoX0b416" }
    ]
  },
  {
    date: "25 Sep 2026",
    label: "Issue 31 — EM Evidence Rundown",
    htmlPath: "/newsletters/em/issue-31.html",
    links: [
      { title: "EM Evidence Rundown — Issue 31", driveId: "1OBaIh8z75huuujArd-NIDuwVI8xASWjc" }
    ]
  },
  {
    date: "18 Sep 2026",
    label: "Issue 30 — EM Evidence Rundown",
    htmlPath: "/newsletters/em/issue-30.html",
    links: [
      { title: "EM Evidence Rundown — Issue 30", driveId: "1ELpwIBnDgmOY0O5UvJXxGsT8NBTGLBe0" }
    ]
  },
  {
    date: "11 Sep 2026",
    label: "Issue 29 — EM Evidence Rundown",
    htmlPath: "/newsletters/em/issue-29.html",
    links: [
      { title: "EM Evidence Rundown — Issue 29", driveId: "1C0FISxrJXN8d6aZTD_Sfu0IuO2Ir8tN7" }
    ]
  },
  {
    date: "4 Sep 2026",
    label: "EM Evidence Rundown — Issue 28 (4 September 2026)",
    htmlPath: "/newsletters/em/issue-28.html",
    links: [
      { title: "EM Evidence Rundown — Issue 28", driveId: "1AU_8MJOqBBj2bybwBB9DQp1mWZqL0hqp" }
    ]
  },
  {
    date: "3 Sep 2026",
    label: "Major Trauma Evidence Rundown — Issue 6 (September 2026)",
    htmlPath: "/newsletters/trauma/issue-6.html",
    links: [
      { title: "Major Trauma Evidence Rundown — Issue 6 (September 2026)", driveId: "1f76wBux8d7uyS5A7-IlJ60T4tzUGArK8" }
    ]
  },
  {
    date: "2 Sep 2026",
    label: "Anaesthetics & ICU Evidence Rundown — Issue 8 (September 2026)",
    htmlPath: "/newsletters/anaes/issue-8.html",
    links: [
      { title: "Anaesthetics & ICU Evidence Rundown — September 2026", driveId: "1qHBMqAwAvcCw_ASgx0fpIr8qtBJkd0ci" }
    ]
  },
  {
    date: "1 Sep 2026",
    label: "PHEM Evidence Rundown — Issue 8 (September 2026)",
    htmlPath: "/newsletters/phem/issue-8.html",
    links: [
      { title: "PHEM Evidence Rundown — September 2026", driveId: "1U7jo6g8KecvA5rebMLPgELCl9cSCq_xh" }
    ]
  },
  {
    date: "28 Aug 2026",
    label: "EM Evidence Rundown — Issue 27 (28 Aug 2026)",
    htmlPath: "/newsletters/em/issue-27.html",
    links: [
      { title: "EM Evidence Rundown — Issue 27", driveId: "1C_q-ta-HuxoWsO8nthw9nCmW2k3IGMKX" }
    ]
  },
  {
    date: "21 Aug 2026",
    label: "EM Evidence Rundown — Issue 26 (21 Aug 2026)",
    htmlPath: "/newsletters/em/issue-26.html",
    links: [
      { title: "EM Evidence Rundown — Issue 26", driveId: "1UHIkouvSKgZ5FjXB4O0sDxzQwjZZPghl" }
    ]
  },
  {
    date: "14 Aug 2026",
    label: "EM Evidence Rundown — Issue 25 (14 Aug 2026)",
    htmlPath: "/newsletters/em/issue-25.html",
    links: [
      { title: "EM Evidence Rundown — Issue 25", driveId: "1vRHsfxOx_KIXGn1jN3-_NMk6ab2MpfGK" }
    ]
  },
  {
    date: "7 Aug 2026",
    label: "EM Evidence Rundown — Issue 24 (7 Aug 2026)",
    htmlPath: "/newsletters/em/issue-24.html",
    links: [
      { title: "EM Evidence Rundown — Issue 24", driveId: "15LR07nWiZ1-NPdOatn3r9lrzfNFFpNQJ" }
    ]
  },
  {
    date: "3 Aug 2026",
    label: "Major Trauma Evidence Rundown — August 2026 (Issue 2)",
    htmlPath: "/newsletters/trauma/issue-2.html",
    links: [
      { title: "Major Trauma Evidence Rundown — Issue 2 (August 2026)", driveId: "14YxbursTYgdawicSEhbXT1AZqWnh8Osa" }
    ]
  },
  {
    date: "2 Aug 2026",
    label: "Anaesthetics & ICU Evidence Rundown — August 2026 (Issue 7)",
    htmlPath: "/newsletters/anaes/issue-7.html",
    links: [
      { title: "Anaesthetics & ICU Evidence Rundown — August 2026", driveId: "11cOfjd1M0mcbCXbmqAEtV99oghrsO6yq" }
    ]
  },
  {
    date: "1 Aug 2026",
    label: "PHEM Evidence Rundown — August 2026 (Issue 7)",
    htmlPath: "/newsletters/phem/issue-7.html",
    links: [
      { title: "PHEM Evidence Rundown — August 2026", driveId: "15wYLNWmWjylh57sfZut_p83geee5jJOS" }
    ]
  },
  {
    date: "31 Jul 2026",
    label: "EM Evidence Rundown — Issue 23 (31 Jul 2026)",
    htmlPath: "/newsletters/em/issue-23.html",
    links: [
      { title: "EM Evidence Rundown — Issue 23", driveId: "12XuLbE8T7adCGyxXmwQpnsSH75SAkOZR" }
    ]
  },
  {
    date: "24 Jul 2026",
    label: "EM Evidence Rundown — Issue 22 (24 Jul 2026)",
    htmlPath: "/newsletters/em/issue-22.html",
    links: [
      { title: "EM Evidence Rundown — Issue 22", driveId: "1688lp4zRE36hKXe-Ilk76Fcsqiyh1GG_" }
    ]
  },
  {
    date: "17 Jul 2026",
    label: "EM Evidence Rundown — Issue 21",
    htmlPath: "/newsletters/em/issue-21.html",
    links: [
      { title: "EM Evidence Rundown — Issue 21", driveId: "11UfgcOaUxxMWVrmjk-Y9wwivacmKSQie" }
    ]
  },
  {
    date: "10 Jul 2026",
    label: "EM Evidence Rundown — Issue 20",
    htmlPath: "/newsletters/em/issue-20.html",
    links: [
      { title: "EM Evidence Rundown — Issue 20", driveId: "144BXKwjFxB0zo6bfbhagzb1c-Q7xFNEl" }
    ]
  },
  {
    date: "2 Jul 2026",
    label: "Major Trauma Evidence Rundown — Issue 1 (July 2026)",
    htmlPath: "/newsletters/trauma/issue-1.html",
    links: [
      { title: "Major Trauma Evidence Rundown — Issue 1 (July 2026)", driveId: "18bg9jD3d-KiqsSpPOs1D8WlI9zxuptWl" }
    ]
  },
  {
    date: "2 Jul 2026",
    label: "Anaesthetics & ICU Evidence Rundown — July 2026",
    htmlPath: "/newsletters/anaes/2026-07-02.html",
    links: [
      { title: "Anaesthetics & ICU Evidence Rundown — July 2026", driveId: "1d8zsIeG7TC2IrvmrYlkqeLpe5WJfOGRR" }
    ]
  },
  {
    date: "2 Jul 2026",
    label: "PHEM Evidence Rundown — Issue 6 (July 2026)",
    htmlPath: "/newsletters/phem/issue-6.html",
    links: [
      { title: "PHEM Evidence Rundown — Issue 6 (July 2026)", driveId: "1TCkY5vUHY1PzQ1tad-pC7Ar46r5HKEMX" }
    ]
  },
  {
    date: "2 Jul 2026",
    label: "EM Evidence Rundown — Issue 19",
    htmlPath: "/newsletters/em/issue-19.html",
    links: [
      { title: "EM Evidence Rundown — Issue 19", driveId: "1O6Pg8DDQO4XaYbVN82yRu1JSSs0iAumY" }
    ]
  },
  {
    date: "30 Jun 2026",
    label: "Q2 2026 — Anaesthetics State of the Science",
    htmlPath: "/newsletters/quarterly/2026-q2-anaes.html",
    tags: ["quarterly", "ebook", "anaesthetics"],
    links: [
      { title: "Anaesthetics & ICU Evidence — Q2 2026 State of the Science", driveId: "1cvRSi0m_ilBzV9EtNol9ZgsTvobQZbyJ" }
    ]
  },
  {
    date: "29 Jun 2026",
    label: "Q2 2026 — PHEM State of the Science",
    htmlPath: "/newsletters/quarterly/2026-q2-phem.html",
    tags: ["quarterly", "ebook", "phem"],
    links: [
      { title: "PHEM Evidence — Q2 2026 State of the Science", driveId: "1VGI3L6aBDmPcYKQ5GF7Q8Lp6raFzvkDM" }
    ]
  },
  {
    date: "29 Jun 2026",
    label: "Major Trauma Evidence Rundown — Issue 1 (earlier version, 29 June)",
    htmlPath: "/newsletters/trauma/issue-1-2026-06-29.html",
    links: [
      { title: "Major Trauma Evidence Rundown — Issue 1 (earlier version, 29 June)", driveId: "1Fpm_6HfP2KuBWWXsyFihiGu81YUXyg84" }
    ]
  },
  {
    date: "28 Jun 2026",
    label: "Q2 2026 — EM State of the Science",
    htmlPath: "/newsletters/quarterly/2026-q2-em.html",
    tags: ["quarterly", "ebook"],
    links: [
      { title: "EM Evidence — Q2 2026 State of the Science", driveId: "1aKyhuHXbtkCaTBKgdAFU7sOL7-n4b07i" }
    ]
  },
  {
    date: "25 Jun 2026",
    label: "EM Evidence Rundown — Issue 18",
    htmlPath: "/newsletters/em/issue-18.html",
    links: [
      { title: "EM Evidence Rundown — Issue 18", driveId: "1WbouI9fsOxVHo_qhtMRSoUmT5RJ53W2H" }
    ]
  },
  {
    date: "18 Jun 2026",
    label: "EM Evidence Rundown — Issue 17",
    htmlPath: "/newsletters/em/issue-17.html",
    links: [
      { title: "EM Evidence Rundown — Issue 17", driveId: "151vveytbh_wUbl8liLP22RwL794Xy_J8" }
    ]
  },
  {
    date: "11 Jun 2026",
    label: "EM Evidence Rundown — Issue 16",
    htmlPath: "/newsletters/em/issue-16.html",
    tags: ["sepsis", "stroke", "paeds", "safety", "measles", "defibrillation"],
    links: [
      { title: "EM Evidence Rundown — Issue 16", driveId: "1_kj7oYt4v14O54BA3rG_xaWMKopb4Vyd" }
    ]
  },
  {
    date: "4 Jun 2026",
    label: "EM Evidence Rundown — Issue 15",
    htmlPath: "/newsletters/em/issue-15.html",
    links: [
      { title: "EM Evidence Rundown — Issue 15", driveId: "19EukRNPOkQ1a_YEkXUyXFWNw5W0V66PI" }
    ]
  },
  {
    date: "2 Jun 2026",
    label: "Anaesthetics & ICU Evidence Rundown — June 2026",
    htmlPath: "/newsletters/anaes/2026-06-02.html",
    tags: ["anaesthetics", "icu", "airway", "safety", "resus", "obstetric", "periop"],
    links: [
      { title: "Anaesthetics & ICU Evidence Rundown — June 2026", driveId: "1EQ2zhyC7nOurdp8euaRnRlKGWKhGps6x" }
    ]
  },
  {
    date: "1 Jun 2026",
    label: "PHEM Evidence Rundown — June 2026",
    htmlPath: "/newsletters/phem/2026-06-01.html",
    tags: ["trauma", "resus", "airway", "phem", "blood", "safety"],
    links: [
      { title: "PHEM Evidence Rundown — June 2026", driveId: "1-IaoS0JBzVg3iOXMcPmdwSX1ILLMMd4w" }
    ]
  },
  {
    date: "28 May 2026",
    label: "EM Evidence Rundown — Issue 14",
    htmlPath: "/newsletters/em/issue-14.html",
    tags: ["sepsis", "stroke", "paeds", "anaphylaxis", "resus", "safety"],
    links: [
      { title: "EM Evidence Rundown — Issue 14", driveId: "1svNpExaP7LQZQK6bb-xkMYaGgKt-clbg" }
    ]
  },
  {
    date: "21 May 2026",
    label: "EM Evidence Rundown — Issue 13",
    htmlPath: "/newsletters/em/issue-13.html",
    tags: ["trauma", "resus", "sepsis", "paeds", "airway", "cardiac"],
    links: [
      { title: "EM Evidence Rundown — Issue 13", driveId: "1CONdPGX0_fLnR5O6FS3hz0wfVfIyUbQt", audioId: "1jYIborqVfxbZhPvcGnyzadw3b--DBph0" }
    ]
  },
  {
    date: "14 May 2026",
    label: "EM Evidence Rundown — Issue 12",
    htmlPath: "/newsletters/em/issue-12.html",
    links: [
      { title: "EM Evidence Rundown — Issue 12", driveId: "1AnrZgedE4PRxl3Ebfj2oV02mVXiK5bEG", audioId: "1d4vOvcv9OpaOi08BO2epMR8HjLT1lyJd" }
    ]
  },
  {
    date: "7 May 2026",
    label: "EM Evidence Rundown — Issue 11",
    htmlPath: "/newsletters/em/issue-11.html",
    tags: ["resus", "stroke", "sepsis", "paeds", "airway", "cardiac"],
    links: [
      { title: "EM Evidence Rundown — Issue 11", driveId: "1W5u1q4MQ_6xuPqdCAEnUMW-4PqgppbbU", audioId: "1aBLNMe-dwaTsSnN7SurLuyGjLAnWIppg" }
    ]
  },
  {
    date: "30 Apr 2026",
    label: "EM Evidence Rundown — Issue 10 + Anaesthetics & ICU Evidence Rundown — May 2026 + PHEM Evidence Rundown — May 2026",
    tags: ["sepsis", "airway", "resus", "cardiac", "trauma", "paeds", "safety"],
    links: [
      { title: "EM Evidence Rundown — Issue 10", driveId: "1rH82sJmngV6qVosYVJ6CeTVWe0OYw0RF", htmlPath: "/newsletters/em/issue-10.html" },
      { title: "Anaesthetics & ICU Evidence Rundown — May 2026", driveId: "1IIfC6NbsyUpFKrh0Og4Kzcjv6co1WJFO", htmlPath: "/newsletters/anaes/2026-04-30.html" },
      { title: "PHEM Evidence Rundown — May 2026", driveId: "10L-KCrjHLdpePs0OgkoTxq698d4QpUDy", htmlPath: "/newsletters/phem/2026-04-30.html" }
    ]
  },
  {
    date: "23 Apr 2026",
    label: "EM Evidence Rundown — Issue 9",
    htmlPath: "/newsletters/em/issue-9.html",
    tags: ["cardiac", "stroke", "sepsis", "resus", "paeds", "airway"],
    links: [
      { title: "EM Evidence Rundown — Issue 9", driveId: "13U0WNszudqXVOUiwyHzL6xG8sxxezkVR" }
    ]
  },
  {
    date: "16 Apr 2026",
    label: "EM Evidence Rundown — Issue 7 (Final)",
    htmlPath: "/newsletters/em/issue-7.html",
    tags: ["resus", "airway", "stroke", "sepsis", "paeds", "safety"],
    links: [
      { title: "EM Evidence Rundown — Issue 7 (Final)", driveId: "1JYbAuyVX_i4X--aSPew83yhhVho912cy" }
    ]
  },
  {
    date: "9 Apr 2026",
    label: "EM Evidence Rundown — Issue 5",
    htmlPath: "/newsletters/em/issue-5.html",
    tags: ["resus", "sepsis", "stroke", "paeds"],
    links: [
      { title: "EM Evidence Rundown — Issue 5", driveId: "1__9-VSlzUVur9-CbZqQpI1pCO5J9hEe-" }
    ]
  },
  {
    date: "3 Apr 2026",
    label: "April 2026",
    tags: ["airway", "sepsis", "trauma", "cardiac", "resus", "paeds"],
    links: [
      { title: "EM Evidence Rundown — Issue 4", driveId: "1kbjocLoOfZzU7g7hnbTdlGcu-MR4nkhN", htmlPath: "/newsletters/em/issue-4.html" },
      { title: "Anaesthetics & ICU Evidence Rundown — April 2026", driveId: "1bFP0T7J829m386cf6f2lK7RXFBXBZxVg", htmlPath: "/newsletters/anaes/2026-04-03.html" },
      { title: "PHEM Evidence Rundown — April 2026", driveId: "1OYpPE4mY2AEAimJsjQJBo6HCofc-ekz1", htmlPath: "/newsletters/phem/2026-04-03.html" }
    ]
  },
  {
    date: "2 Apr 2026",
    label: "Early April 2026",
    tags: ["airway", "resus", "trauma"],
    links: [
      { title: "Anaesthetics & ICU Evidence Rundown", driveId: "1wLP_sv8rcpJo2rROiFm66CVevN04kbRM", htmlPath: "/newsletters/anaes/2026-04-02.html" },
      { title: "PHEM Evidence Rundown", driveId: "1eMPha3GrJk_RC31p-VGTXNFcsjCOvznV", htmlPath: "/newsletters/phem/2026-04-02.html" }
    ]
  },
  {
    date: "16 Mar 2026",
    label: "Mid March 2026",
    htmlPath: "/newsletters/quarterly/2026-q1-phem.html",
    tags: ["resus", "trauma", "airway"],
    links: [
      { title: "PHEM Q1 2026 Quarterly", driveId: "1eVlEqxECiDFy4F-aFT5XC4d9FaO5Pyrh" }
    ]
  },
  {
    date: "15 Mar 2026",
    label: "EM Evidence Rundown (v3) + Anaesthetics & ICU Evidence Rundown (v3)",
    tags: ["airway", "sepsis", "cardiac"],
    links: [
      { title: "EM Evidence Rundown (v3)", driveId: "1K5n8VvhZxb9N3EkkoZgOBvDck-7uaBQF", htmlPath: "/newsletters/em/2026-03-15.html" },
      { title: "Anaesthetics & ICU Evidence Rundown (v3)", driveId: "1e26KWCDHAm5PJ6XL9EEzG94_bykEAumy", htmlPath: "/newsletters/anaes/2026-03-15.html" }
    ]
  },
  {
    date: "14 Mar 2026",
    label: "EM Evidence Rundown + Anaesthetics & ICU Evidence Rundown",
    tags: ["airway", "sepsis"],
    links: [
      { title: "EM Evidence Rundown", driveId: "1AMQr_qyWtUqGC06oc6OlZh7xJZr0eYha", htmlPath: "/newsletters/em/2026-03-14.html" },
      { title: "Anaesthetics & ICU Evidence Rundown", driveId: "1t8Cb4oLLIomrR2Uk6sZ0jhiVsiuOpocu", htmlPath: "/newsletters/anaes/2026-03-14.html" }
    ]
  },
  {
    date: "5 Mar 2026",
    label: "EM Evidence Rundown",
    htmlPath: "/newsletters/em/2026-03-05.html",
    tags: ["resus", "sepsis", "stroke"],
    links: [
      { title: "EM Evidence Rundown", driveId: "1l_gmMRVScIZh1vnSujOulQc6foDqH2Ek" }
    ]
  }
];

// RENDER — builds the sidebar timeline from the data above
// Supports a tag filter (select#archiveTagFilter, optional).
// ============================================================
function collectAllTags() {
    const set = new Set();
    updates.forEach(w => (w.tags || []).forEach(t => set.add(t)));
    return Array.from(set).sort();
}

function buildTagFilter() {
    // Populate both desktop and mobile filter selects
    const tags = collectAllTags();
    const options = `<option value="">All topics</option>` +
        tags.map(t => `<option value="${escapeText(t)}">${escapeText(t)}</option>`).join("");

    const sel = document.getElementById("archiveTagFilter");
    if (sel) {
        sel.innerHTML = options;
        sel.addEventListener("change", () => renderUpdates(sel.value));
    }

    const selMobile = document.getElementById("mobileArchiveTagFilter");
    if (selMobile) {
        selMobile.innerHTML = options;
        selMobile.addEventListener("change", () => renderUpdates(selMobile.value));
    }
}

// Show every date as "2 Oct 2026", whatever format the entry was written in
const SHORT_MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function displayDate(s) {
    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (iso) return `${+iso[3]} ${SHORT_MONTHS[+iso[2] - 1]} ${iso[1]}`;
    const long = /^(\d{1,2}) ([A-Za-z]{3})[A-Za-z]* (\d{4})$/.exec(s);
    if (long) return `${long[1]} ${long[2][0].toUpperCase()}${long[2].slice(1, 3).toLowerCase()} ${long[3]}`;
    return s;
}

const displayTitle = t => t.replace(/\.pdf$/i, "");

// Titles come from the newsletter pipeline, so escape them before they go into innerHTML
const escapeText = v => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Which series an entry belongs to, worked out from its label (the pipeline doesn't record it)
// Order here is the display order; the tests run most-specific first (see seriesOf)
const SERIES = [
    { key: "em", name: "EM Evidence Rundown", test: /.*/ },
    { key: "phem", name: "PHEM Evidence Rundown", test: /\bphem\b|pre-?hospital/i },
    { key: "anaes", name: "Anaesthetics & ICU Evidence Rundown", test: /anaesth|\bicu\b|\bicm\b/i },
    { key: "trauma", name: "Major Trauma Evidence Rundown", test: /major trauma/i },
    { key: "quarterly", name: "Quarterly State of the Science", test: /state of the science|\bq[1-4]\b|quarterly|ebook/i },
    // Monthly for fire and rescue services from Dec 2026 (the Nov 2026 special edition belongs here too)
    { key: "extrication", name: "Extrication Evidence Rundown", test: /extrication/i }
];
const SERIES_MATCH_ORDER = ["extrication", "quarterly", "phem", "anaes", "trauma", "em"];
function seriesOf(entry) {
    const text = [entry.label, ...(entry.links || []).map(l => l.title), ...(entry.tags || [])].join(" ");
    const key = SERIES_MATCH_ORDER.find(k => SERIES.find(s => s.key === k).test.test(text));
    return SERIES.find(s => s.key === key);
}

// Year of an entry, from either date format; null if unreadable
function entryYear(entry) {
    const m = /(\d{4})/.exec(entry.date || "");
    return m ? +m[1] : null;
}

function buildTimelineHTML(filtered) {
    if (filtered.length === 0) {
        return `<p class="empty-update">No updates available yet.</p>`;
    }
    return filtered.map(week => `
        <div class="update-week">
            <div class="update-date">${displayDate(week.date)}</div>
            <div class="update-links">
                ${week.links.map(link => `
                    <a href="https://drive.google.com/file/d/${link.driveId}/view?usp=sharing"
                       target="_blank" rel="noopener" class="sidebar-link">
                        ${docIcon}
                        ${escapeText(displayTitle(link.title))}
                    </a>
                    ${audioButtonHTML(link, displayTitle(link.title))}
                    ${link.htmlPath ? `<a href="${escapeText(link.htmlPath)}" class="sidebar-link sidebar-link-html">Read on site<span class="visually-hidden">: ${escapeText(displayTitle(link.title))}</span> →</a>` : ""}
                `).join("")}
                ${week.htmlPath ? `<a href="${escapeText(week.htmlPath)}" class="sidebar-link sidebar-link-html">Read on site →</a>` : ""}
                ${(week.tags && week.tags.length) ? `<div class="update-tags">${week.tags.map(t => `<span class="update-tag">${escapeText(t)}</span>`).join("")}</div>` : ""}
            </div>
        </div>
    `).join("");
}

function renderUpdates(filterTag) {
    const filtered = filterTag
        ? updates.filter(w => (w.tags || []).includes(filterTag))
        : updates;

    const html = buildTimelineHTML(filtered);

    // Render into desktop sidebar
    const container = document.getElementById("updatesTimeline");
    if (container) container.innerHTML = html;

    // Render into mobile inline archive
    const mobileContainer = document.getElementById("mobileUpdatesTimeline");
    if (mobileContainer) mobileContainer.innerHTML = html;

    // Sync both filter selects to the current value
    const selMobile = document.getElementById("mobileArchiveTagFilter");
    if (selMobile && filterTag !== undefined) selMobile.value = filterTag || "";
    const sel = document.getElementById("archiveTagFilter");
    if (sel && filterTag !== undefined) sel.value = filterTag || "";
}

function initArchive() {
    if (!document.getElementById("updatesTimeline") && !document.getElementById("mobileUpdatesTimeline")) return;
    buildTagFilter();
    renderUpdates();
}

// Auto-render on DOM ready
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initArchive);
} else {
    initArchive();
}
