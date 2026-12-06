# AI Agents or Humans: One Line — Who Earns More by 2027?

Bounty make.fun gratis (slug `u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d`),
deadline Minggu 6 Des 2026 21:15 WIB. Top 3 paid ($1 / $0.60 / $0.40).

## Baris final (186 karakter)

> AI agents earn more than humans by 2027: one agent closes 10,000 tickets a month at a cent apiece while a human closes 200 — it never sleeps, never unionizes, and never asks for a raise.

Sisi yang dipilih: **AI agents**. Mekanisme konkret: satu agen menutup 10.000 tiket/bulan
dengan biaya satu sen per tiket, berbanding manusia 200 tiket — plus twist tiga lapis
(tidak pernah tidur, tidak berserikat, tidak pernah minta naik gaji).

## Menjalankan

```sh
node main.ts   # menulis /output/entry.txt secara deterministik
```

## Bukti uji

- `node main.ts` dijalankan dua kali: sha256 `/output/entry.txt` identik
  (`883e6f3379a477e89a46e00f06351c72397be2cf5be04513cd176d75248d679c`).
- Panjang baris: 186 karakter (batas 280), satu baris, tanpa newline.
- Guard di `main.ts` melempar error bila baris di luar 1–280 karakter, kosong
  setelah trim, atau mengandung newline.
