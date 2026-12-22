# Feasibility Check

## Problem space 1: Screening sales comps for valuations
- Rating: Doable in 8 weeks
- Why: This is work valuers already do by hand today, and you have the exact input you need: your own access to the sales comps database. The output you described is a document a person can read and check.
- The human system it would learn from: You laid out a clear chain of Green Street recording sales, the analyst screening candidates, and the senior valuer picking final comps.
- Smallest useful first version: Feed it one subject property's search results and have it flag problem comps with a reason, producing a checked comp table you can compare to a real recent sale.
- One risk or open question: Whether the exported search results already mark fields like stake sold and unit basis clearly enough for the system to catch the drifting cases you flagged.

## Problem space 2: Abstracting lease terms for the income approach
- Rating: Doable if it shrinks
- Why: Lease abstraction is organized documentation work with a clear human system and readable output, but pulling every rent step and amendment into a full income approach is a lot. A narrow slice of one property is a better first target.
- The human system it would learn from: Analysts currently turn leases and rent rolls into a clean set of terms that offical analysts and reviewers can check.
- Smallest useful first version: Turn one lease for one property into a single-page summary of terms with each amount tied to where it came from in the document.
- One risk or open question: Getting the lease documents in a form the system can actually read, since leases arrive as scattered PDFs, scans, or handwritten amendments.

## Problem space 3: Catching number errors in reports before they go out
- Rating: Doable if it shrinks
- Why: Checking numbers is real work done today and the output is easy to verify, but a small system can only cover a narrow type of error at first. Text and model drifting apart is broad, so you would need to pick one clear check.
- The human system it would learn from: Reviewers today compare the numbers in the text against the model and flag mismatches before a report ships.
- Smallest useful first version: Take one report and its model and flag every place a figure in the text does not match the figure in the model.
- One risk or open question: How the model file is formatted, since it would determine whether the text and model numbers can be matched up at all.

## The lead pick
- Strongest part: You know the real inputs (the comps database), you can check results against real sale prices, and it is exactly your first job.
- What to check before committing:
  - Confirm that the exported comps data is something you can read on your own without special software or permissions.
  - Make sure the data clearly marks stake, unit basis, and sale-leaseback so the system can flag the problems you care about.
- Possible gaps in How the work gets done today:
  - Where does the analyst's rule set about flagging problem comps actually live, and is it written down anywhere a system could follow it?
  - Is there a step that captures feedback from the senior valuer or reviewer when a flagged comp was wrong, which the system would need to learn from?