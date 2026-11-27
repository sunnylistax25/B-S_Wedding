# Pearl curtain wedding invitation

## Preview on your computer

Extract the whole ZIP into one folder and double-click index.html. Keep the artwork folders beside it. The website uses plain HTML, CSS and JavaScript and needs no installation or build step.

## Personalize the invitation

| What you want to change | Where to edit |
| --- | --- |
| Guest names | In index.html, search for Anna and Tom. Update the guest plaque, its accessible button label, the weekend dedication and the reply card. |
| Couple's names, story, schedule, address and menu | Edit index.html. Update the page title, visible text, map links and reply form meal choices. |
| Wedding date and time | Edit the displayed dates in index.html, targetDate in invitation.js and DTSTART and DTEND in wedding.ics. The countdown uses the local event time and its UTC offset. Calendar times ending in Z are UTC. |
| Calendar event name and venue | Edit SUMMARY and LOCATION in wedding.ics. |
| Colours, fonts, spacing and curtain animation | Edit style.css. |
| Music, opening interaction and reply behaviour | Edit invitation.js. |
| Photographs and garden art | Replace the corresponding files in art/, curtains/, decor/ or vignettes/. Keep their names and proportions, or update the paths in the code. |

The reply card stores one reply in the guest's browser. To collect real RSVPs, connect the form to a response service or replace the reply buttons with a link to your RSVP form.

## Publish on GitHub Pages

1. Create a GitHub repository. A public repository works with GitHub Free.
2. In the repository, choose Add file → Upload files. Upload the extracted files and folders together, with index.html at the top level. Commit the files to main.
3. Open Settings → Pages. Under Build and deployment, select Deploy from a branch, choose main and /(root), then save.
4. After deployment completes, open the website link shown under Settings → Pages.
5. To publish later edits, commit the updated files to the same branch.

GitHub's guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
