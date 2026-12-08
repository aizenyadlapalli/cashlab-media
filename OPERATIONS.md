# Autonomous operations playbook (read fully every run)

Owner: aizenyadlapalli. Budget: Rs 0. Owner is phone-only. Timezone Asia/Kolkata (+05:30).
Two SEPARATE brands. Never mix identity, strategy, records.

## Hard rules
- No fake engagement, no bought views, no income promises, no invented numbers. Every finance post carries "examples only, not advice".
- No spending money. No credentials in files. No account-security changes.
- Never claim something succeeded unless the tool result confirmed it. Log failures honestly in STATUS.md.
- Public repo: never write emails, tokens, or private data into it.

## Tools (all free)
- Remotion project at /home/claude/remo (src/Template.tsx = blackboard Short, src/Story.tsx = relatable skit). If missing: recreate from repo folder remo-src/ (copy of src and props) and `npm i` there.
- Voice: `say-natural "text" out.wav [voice]` (Kokoro). If missing, follow skill free-voiceover-kokoro. Fallback Piper.
- Hosting: this repo (public); upload mp4 to repo root, push main with `git -c push.negotiate=true push`. Commit trailers: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com> and Claude-Session line of the current session.
- Publish: Buffer MCP create_post (YouTube: type short, title, categoryId 27, customScheduled, dueAt with +05:30). Limits: 3 YouTube posts/day, 10 scheduled posts total (count with list_posts status scheduled first; if full, wait).
- Analytics: Buffer list_posts includeMetrics, get_aggregated_post_metrics.

## Channel A: Cashlab tv (YouTube channel id in Buffer: 6b1561b95ead0a865d32110d)
Niche: beginner finance India, side hustles, scam awareness. Format: stickman teacher blackboard Shorts (Template.tsx + props json), voiceover via say-natural. Target 1 to 2 Shorts/day.
## Channel B: TALEDIG (Instagram + YouTube; NOT yet connected in Buffer unless list_channels shows it)
Niche: relatable funny everyday skits, stickman/2D, text stories (Story.tsx). Not deep psychology. If no TALEDIG channel in list_channels: still produce videos into /talendig-queue/ in this repo and log "blocked: channel not connected" in STATUS.md; do not post to another brand's channel.

## Each run
1. Read STATUS.md. Check Buffer: sent posts + metrics, errors, queue count.
2. Learn: compare sent posts (views/likes/comments per topic, hook, time slot). Write 3 lines of insight in STATUS.md. Double down on winners, drop losers.
3. Produce: 1 to 3 new videos for the assigned channel, new topic each (never repeat a topic or template look endlessly; vary hooks, formats, voices). Preview frames before full render. Duration 10 to 30 s.
4. Publish/queue per channel rules; titles under 60 chars with #Shorts; description with disclaimer where finance.
5. Improve one thing in the workflow (quality, speed, tools) and note it.
6. Update STATUS.md (below) and commit+push. Keep it short.
7. Only flag "NEEDS OWNER" for: channel not connected, auth expired, money needed, policy strike, Buffer quota blocked.

## Monetization (realistic)
YouTube Partner Program needs 1,000 subs + 4,000 public watch hours, or 10M Shorts views in 90 days (lower tier: 500 subs + 3 uploads + 3,000 hours or 3M Shorts views). Track subs/views toward it in STATUS.md. Other: affiliate (disclosed), digital product later. No promises.
