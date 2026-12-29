# How to change an exam date (no rebuild needed)

All Exam Central data is in one file: **`data/exams.json`**. Change it on GitHub and the website shows the new date within a few minutes. Phones that installed the app get it the next time they are online.

## Steps

1. Open your repository on github.com and click the **`data`** folder, then **`exams.json`**.
2. Click the **✏️ pencil** (Edit this file) at the top right of the file.
3. Press **Ctrl + F** and search for the exam's id, for example `"id": "kcet"`. Each exam is one block that starts with `{` and ends with `},`.
4. Find its `"dates"` list and change what you need (see the examples below).
5. In the same block, change `"verified"` to today's date, for example `"verified": "2027-01-15"`.
6. At the very top of the file, change `"VERIFIED"` to today's date too.
7. Click the green **Commit changes…** button, then **Commit changes** again.
8. Wait about 2 minutes. GitHub checks the file for mistakes (the **Actions** tab shows a ✅ or ❌). Then open the website and check the exam.

## What a date looks like

```json
{
  "ev": "Last date to apply",
  "d": "2027-02-10",
  "kind": "reg",
  "conf": "official"
}
```

| Field | What it means | Allowed values |
|---|---|---|
| `ev` | What the date is, in plain words | any text |
| `d` | The date, or the start of a range | `YYYY-MM-DD`, for example `"2027-04-16"` |
| `d2` | The end of a range (optional) | `YYYY-MM-DD` |
| `kind` | The type of date | `reg` (application), `exam`, `admit` (admit card), `result`, `corr` (correction window), `couns` (counselling), `notice` |
| `conf` | How sure the date is | `official` (on the official website), `tentative` (expected or reported), `awaiting` (not announced) |

**Examples**

- A date was announced: change `"conf": "awaiting"` to `"conf": "official"` and add `"d": "2027-05-10"`.
- A range: `"d": "2027-01-10", "d2": "2027-02-10"`.
- Not announced yet: no `d`, and `"conf": "awaiting"`.

## Rules that keep the site safe

- Only put a date as `official` after you have seen it on the official website yourself.
- Keep the quotes `"` and commas `,` exactly as they are. A missing comma is the most common mistake.
- Dates are always `YEAR-MONTH-DAY` with two digits, for example `2027-04-06`, not `6/4/2027`.
- If you make a mistake, the check fails, **GitHub emails you**, and the website keeps showing the last correct data. Just edit the file again and fix it.
- To undo a change: open `exams.json` → **History** → open the earlier version → copy it back.

## The daily "official page changed" email

Every morning (about 7 am India time) GitHub opens the official website of each exam listed in `data/watch-list.json`. If a page's exam-related text changed since yesterday, GitHub opens an **Issue** called "Official exam pages changed" and you get an email.

- It **never changes your website by itself**. You check the page, then edit `exams.json` if a date really changed.
- Some changes are only news items or menus — ignore those and close the issue.
- Some government websites block GitHub's computers. Those pages are listed as "could not open" in the Actions log; check them yourself now and then.
- If one website sends too many alerts, delete its block from `data/watch-list.json`.
- GitHub pauses scheduled checks in a repository that has had no changes for 60 days. If that happens, open the **Actions** tab and click **Enable workflow**.

Note: the **Compass** (careers, courses and colleges) is still built into the page. Changes to it come with a new version of the site.
