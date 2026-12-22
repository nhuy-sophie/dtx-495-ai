# Maya's Trip Post System

A small agent system that runs Maya's Part 8 first version: new trip notes go in, and a
checked packet (facts box, GroupMe message, email section) comes out, ready for the president.

## Who this system is for

- **Maya**, publicity chair of the hiking club, so she stops retyping the same details into
  four places.
- **The president**, so her check takes a minute instead of hours: she only checks the date,
  the meetup spot, and the cost, and the facts box puts those where she can see them.

This system only drafts. It builds the one path in Part 8. Updates when details change,
Instagram, and the Canva graphic are later, not here.

## The team

| Member | Kind | Job |
| --- | --- | --- |
| `post-writer` | agent | Writes the facts box, the GroupMe message, and the email section from the trip's inputs. The only agent that writes files. |
| `fact-checker` | agent | Checks the drafts against quality standards 1 to 4 and reports pass or fail per standard. Cannot edit anything. Reports, never fixes. |
| `trip-post-rules` | skill | Maya's handbook rules and Part 6 quality standards, in one file both agents follow. |
| Maya | person | Reads every draft for whether it sounds like our club before it goes to the president. Posts to GroupMe and pastes the email section herself. |
| The president | person | Approves every post before it goes out. Checks the facts box and says OK or sends fixes. Nothing posts without her OK. |

No agent approves, posts, sends, or judges club voice. Those are Part 7 human decisions.

## Folders

| Folder | What goes in it |
| --- | --- |
| `design/` | Maya's plan: `milestone-1-final.md` and `maya-workflow.png`. Read-only for every agent. |
| `sources/` | Inputs, pasted in by Maya: `trip-notes.md` (the trip chair's notes from the officer GroupMe) and `trip-info.md` (the cost from the treasurer, the signup form link). Agents read these. They never write here. |
| `drafts/` | Work in progress. The writer works here until every check passes. |
| `outputs/` | The finished packet, only after all checks pass. Still waiting on the president. |

## Rules every agent follows

Taken from Maya's Part 6 quality standards. Each rule names its standard.

1. **Standard 1 (facts match):** Every date, time, meetup spot, and cost matches the trip
   chair's notes in `sources/trip-notes.md`. Copy facts from the sources, never from memory.
   Add no fact that isn't in the sources.
2. **Standard 2 (handbook three):** Both posts carry the signup link, the cost, and the
   carpool time. All three, in both. A missing one is a fail, not a blank.
3. **Standard 3 (no alcohol):** No mention of alcohol in anything the system produces, even
   if the trip notes contain one. Checked by searching for beer, drinks, and bar.
4. **Standard 4 (facts box first):** The packet starts with the facts box, and it lists the
   date, the meetup spot, the carpool time, and the cost, each matching the notes.

And for everyone, agents included:

- **If a required fact is missing, or the notes disagree with themselves** (like a carpool
  time of 7:30 in one message and 7:45 in an edited copy), do not pick one. Stop, flag it,
  and leave the call to Maya. Her Part 3 says this is her biggest open question.
- **Nothing goes out.** Agents don't post, send, approve, or reach the network. Maya posts
  after the president's OK.
