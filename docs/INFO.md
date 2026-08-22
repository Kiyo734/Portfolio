# Quick Edits (No Coding Needed)

## Change the background jingle
Replace the file at: assets\audio\jingle-intro.mp3
(keep the same filename, or update the path in
frontend\src\components\AudioToggle.jsx if you rename it)

## Change project screenshots
Add images to: assets\images\
Then edit: frontend\src\data\projects.json — update the "image" field
for each project to match your filename

## Add/update a work experience entry
Edit: frontend\src\data\experience.json — add a new object at the top of
the array (most recent first), or edit the existing Capgemini entry.
No code changes needed.

## Change your bio / headline text
Edit: frontend\src\components\About.jsx — plain text, no logic to touch

## Change colors
Edit: frontend\src\styles\theme.css — every color is a CSS variable at the top