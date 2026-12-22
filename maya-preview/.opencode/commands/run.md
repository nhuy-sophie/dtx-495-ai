---
description: Run Maya's one path - notes in, checked packet out, stopping before the president's approval. Pass a trip name, like: /run this Saturday's Kickapoo hike
---

Run Maya's trip post system for this trip: $ARGUMENTS

Follow this path exactly, in this order. Only use the files in this folder. Do not search
the web or look anything up.

1. **Read the inputs.** Read `sources/trip-notes.md` and `sources/trip-info.md` to see
   which trip is being run and to have the facts. If the sources contain several trips and
   it is unclear which one $ARGUMENTS names, ask Maya which one before going on.

2. **Run the writer.** Use the post-writer subagent to write the packet for this trip into
   `drafts/`: `facts-box.md`, `groupme.md`, and `email-section.md`, following the
   `trip-post-rules` skill.

3. **Run the checker.** Use the fact-checker subagent to check the drafts against quality
   standards 1 to 4. Do not let it edit anything. Get its per-standard PASS/FAIL report.

4. **If anything fails, send fixes back once.** Pass the checker's exact findings to the
   post-writer subagent and have it fix the drafts in place. Then run the fact-checker
   again. This is the one retry. If anything still fails, stop: leave the drafts and the
   checker's report in `drafts/`, tell Maya exactly what fails and why, and go no further.

5. **If all four standards pass, save the packet.** Have the post-writer assemble the
   finished packet - facts box first, then the GroupMe message, then the email section -
   into one file in `outputs/` named for the trip.

6. **Stop before the president.** Do not approve anything or say the packet is good to
   post. Hand it to Maya with this reminder, in her words: she reads it for whether it
   sounds like our club, then the president checks the facts box and says OK or sends
   fixes, and then Maya posts the GroupMe message and pastes the email section into the
   Wednesday email.

Also stop and tell Maya, instead of retrying, if the writer or checker flags a conflict in
the sources (like two carpool times). That call is hers, not the agents'.
