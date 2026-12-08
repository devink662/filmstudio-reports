# Content diagnostics playbook

A symptom → cause → fix checklist for reading video performance and suggesting
changes. Source: the "Idiot proof content strategy" Instagram reel
(instagram.com/reel/DgXRxOeIRk6), adapted to the YouTube Analytics metrics
this tool reads.

It is a creator's rule of thumb, not a proven model: use it to frame
suggestions, and check each one against the video's actual numbers.

## The framework

| # | Symptom | Likely cause | Fix |
|---|---------|--------------|-----|
| 1 | No views | Weak hook | Open with a clear promise of what the viewer gets |
| 2 | No comments | No tension | Make a bold claim or take a side people can argue with |
| 3 | No likes | Not relevant | Say something the audience already knows and agrees with |
| 4 | No saves | No value | Teach something worth coming back to |
| 5 | No shares | Not relatable | Make the viewer feel seen ("this is so me") |
| 6 | No followers | Nothing unique | Show more personality and point of view |
| 7 | No buyers | No trust | Show past client results and proof of work |

## Mapping to YouTube Analytics

| Symptom | Metrics to check (YouTube Analytics API names) | Flag when |
|---------|-----------------------------------------------|-----------|
| No views | `views`; impressions click-through rate; `averageViewPercentage` and the first 30 seconds of the retention curve | CTR or early retention sits below the channel median. Low CTR points at the title and thumbnail (the packaged "promise"); a steep early drop points at the spoken or visual hook in the opening seconds |
| No comments | `comments` per 1,000 views | Below the channel median |
| No likes | `likes` per 1,000 views; `likes` ÷ (`likes` + `dislikes`) | Below the channel median |
| No saves | `videosAddedToPlaylists` per 1,000 views (YouTube's closest stand-in for saves) | Below the channel median |
| No shares | `shares` per 1,000 views | Below the channel median |
| No followers | `subscribersGained` per 1,000 views; net (`subscribersGained` − `subscribersLost`) | Below the channel median, or net is negative |
| No buyers | Not in YouTube Analytics. Use outside data where there is some (link clicks, enquiries, bookings) | Only when the operator supplies conversion data |

Compare each video with the channel's own median over the same period, not
with absolute numbers, so that channels of different sizes are judged fairly.

## Using it in a report

For each video under review:

1. Work out the per-1,000-view rates above and compare them with the channel medians.
2. Flag the weakest one or two symptoms and leave the rest out, so the report stays focused.
3. For each flag, give the cause and a concrete adjustment tied to that video.
   Don't write "improve the hook". Write something like "the first 5 seconds
   describe the setup. Open with the finished shot and say what the viewer
   will learn".
4. Work down the funnel in order: fix views (hook) before engagement, and
   engagement before followers and buyers. A video nobody clicks can't earn
   comments.
5. When a video does well on a metric, note which of the fixes it already uses,
   so that the pattern can be repeated.
