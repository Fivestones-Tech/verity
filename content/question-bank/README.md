# Starter question bank (JAMB/UTME)

Original multiple-choice questions written against the JAMB UTME syllabus topics for all 11 Verity subjects. They are **not** copied from any JAMB or WAEC past paper, and every row is tagged `source = original` with no `year_reference` (see docs/18 and decision D32).

| Subject | File | Questions | Topics (main) | Easy / moderate / difficult |
|---|---|---|---|---|
| Use of English | `jamb/use-of-english.csv` | 153 | 3 | 14 / 95 / 44 |
| Mathematics | `jamb/mathematics.csv` | 107 | 5 | 25 / 55 / 27 |
| Physics | `jamb/physics.csv` | 100 | 11 | 22 / 57 / 21 |
| Chemistry | `jamb/chemistry.csv` | 100 | 13 | 17 / 64 / 19 |
| Biology | `jamb/biology.csv` | 100 | 5 | 14 / 71 / 15 |
| Economics | `jamb/economics.csv` | 100 | 16 | 16 / 65 / 19 |
| Government | `jamb/government.csv` | 101 | 8 | 9 / 76 / 16 |
| Commerce | `jamb/commerce.csv` | 100 | 7 | 12 / 77 / 11 |
| Principles of Accounts | `jamb/principles-of-accounts.csv` | 100 | 13 | 9 / 68 / 23 |
| Literature in English | `jamb/literature-in-english.csv` | 100 | 5 | 8 / 68 / 24 |
| Christian Religious Studies | `jamb/christian-religious-studies.csv` | 100 | 2 | 9 / 79 / 12 |
| **Total** | | **1,161** | | |

Each file uses the standard import template (`public/templates/verity-question-template.csv`) and passes the same validator the import screen uses (`tests/unit/question-bank-content.test.ts`). Correct answers are spread evenly across A–D.

## How to import (per centre)

1. Sign in as a centre teacher or admin whose centre does JAMB.
2. Go to **Questions → Import** and upload one subject file at a time.
3. Check the preview: every row should be valid. Tick the box to accept the new topics (they are created as this centre's own topics, marked pending syllabus verification, D20).
4. Confirm. The questions land in **review**, not live.
5. A second teacher (not the importer) reads each question, checks the answer by solving it, and approves it. Only then can students see it (D18).

## Before students see them

- These questions were drafted by an AI assistant. docs/18 requires a subject specialist to review every AI-drafted question before it is published, using the checklist in docs/18.
- Topic and subtopic names follow the JAMB syllabus headings as we know them; a specialist should check them against the current official syllabus.
- Literature in English covers literary terms, genres, poetry, drama and African literature. It has **no questions on the current JAMB set texts**; those need to be added once the set-text list for 2027 is confirmed.
- Use of English has no comprehension passages yet (the import format is one question per row).
