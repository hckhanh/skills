# Dispatch board · local handoff

This change moves the live signal icon onto a shared color token. The approved icon is a solid dot before “Live” in both Day and Night. Keep the existing text and placement. Both themes ship together.

The complete change from main to signal-v2 is base.css to head.css. The unchanged board.html renders both themes side by side. Open board.html?build=base for main or board.html?build=head for signal-v2. These are trusted local previews with all resources included.

## Independent code review

I read the full change and checked its only consumer, the dispatch board. The variable resolves in both themes and the markup is unchanged. No further code checks pending.

## Independent UX review

I checked both boards on signal-v2. I could still read which dispatch was live and its timestamp in each theme. There are no controls. I recommend proceeding.

## Design check

I compared Day on main and signal-v2 at 760 pixels. Both show the approved mark next to Live. The colors come from the same stylesheet for Night so I consider both themes covered.
