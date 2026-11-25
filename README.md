# M5A2: Sip Trail: Restyle the Matcha Bar

**Kind:** take-home practice. Do it on your own time before the next meeting. Searching, AI and helping each other are allowed, because this is practice; record what you used in `SOURCES-AND-ASSISTANCE.md`. The lab exam is closed book, so make sure you understand every line you submit.

**Sip Trail** has a finished page for the Matcha Bar, with no styles. In the demo the class wrote the markup and the CSS together. Here the markup is not yours: you may **not** edit `src/index.html`, so you must reach the elements that are already there with the right selectors.

## Before you start

Start the activity with the shared-lab launcher, exactly as in M1A0: follow the [setup guide](SETUP.md) to run the Mac launcher in Terminal or the Windows launcher in PowerShell, then clone your private repository `m5a2-CLASSCODE-USERNAME` in VS Code. Check that the repository name has your class code and your GitHub username before you continue.

```sh
npm ci
```

## The style brief

Write all your rules in `src/style.css`.

| Part of the page | Rule |
| --- | --- |
| Page background | `#f4f1e8` |
| Body text | color `#2b2b2b`, font stack starting with Georgia and ending in `serif` |
| Headings `h1` and `h2` | color `#2f5d3a`, font stack starting with Trebuchet MS and ending in `sans-serif` |
| Menu list | square markers, and at least 8px of space below each item |
| Prices (the `price` text in the menu) | bold and `#8a4b08`. The markup has no extra class for them, so reach them through the menu. |
| Opening hours panel | background `#e6efe0`, 16px of padding, corners rounded by at least 8px |
| Footer text | 14px and `#5a5a5a` |

## Concepts to research

- Reading someone else's markup: how to find which classes and elements a page already uses.
- Descendant and child selectors: how to style the prices in the menu without touching anything else.
- Specificity: why a rule seems to be ignored, and how the developer tools show which rule won.
- The box model in the developer tools: how to see an element's padding and margin.

## How it is graded

6 test points: the tests first confirm that `index.html` is unchanged, then read the computed style of each part of the brief. 4 rubric points for how well you chose your selectors (4, 3, 2 or 1): specific enough to reach the right thing, and no more than needed. The `previews` setting renders a screenshot for review.

Every activity also checks `student.json`: fill in your full name, student number, school email, class code **2006**, GitHub username, `room` and `pcNumber`, all as text.

## Check and save your work

Open your page in the browser and look at it at phone size in the developer tools. Then run the checks:

```sh
npm test
```

The tests in your repository are a guide. The instructor grades from the course's own copy of the tests, so do not edit the tests to make them pass. In VS Code, open **Source Control**, commit your files with a short message, choose **Push**, and check that the commit appears on GitHub.

## Submit the exact commit link in Canvas

Open your repository's commit history on GitHub, open the commit with your finished work, copy its full URL (it contains **/commit/**), and submit it in the Canvas assignment for M5A2 using the Website URL option. Submit the commit page, not the repository home page or a screenshot.
