# Readient looping promo video (for the presentation)

A landscape (1920x1080) motion-graphics video that looks like a product launch film and walks through every main part of Readient. It's made to loop cleanly behind you while you present.

## What the video shows (about 60–75 s, seamless loop)
1. Opening: Readient logo and tagline animate in on the dark blue brand background.
2. The problem: short kinetic text about slow, manual resume screening and students not knowing if their resume is ATS-friendly.
3. Student side: real screens of sign-up, the resume upload, and the ATS / score result with matched and missing skills.
4. Recruiter side: real screens of creating a job, setting the six pillar weights (total 100), sharing the apply link, and the ranked candidate list with scores.
5. How it works: an animated flow (upload → AI scoring with Google Gemini → stored securely → recruiter dashboard) and tech stack badges.
6. Closing: logo and tagline again, ending on the same frame it opened with so the loop has no visible jump.

Style: dark theme, blue accent (#3B82F6), clean sans-serif type (no serif), smooth zooms and slides over the screenshots, soft glow transitions. No voice. Silent by default so it doesn't talk over you.

Only things the app really does are shown, with no extra claims, so you won't get questions it can't back up.

## Technical details
- Capture real screenshots with Playwright from the running preview at 1920x1080: landing, auth, student dashboard/upload, analysis result, recruiter job creation (weights), job detail/candidate ranking, public apply page. Screens behind sign-in use a test account or the demo data already in the app. If one can't be reached, it's rendered from the project's source and I'll tell you which.
- Save screenshots under /mnt/documents/media/readient-screens/. No app files change.
- Hand the screenshots, logo and brand colors to the animation agent; output MP4 to /mnt/documents/videos/readient_product_loop.mp4.
- Check frames at the start, the middle and the loop point before delivering.

## Optional ideas
- A soft background music track.
- A shorter 30 s version.
