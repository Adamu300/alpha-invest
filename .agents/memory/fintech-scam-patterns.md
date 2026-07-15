---
    name: Fintech scam-pattern red flags
    description: Investment/wallet app features that are hallmark Ponzi/HYIP mechanics rather than legitimate product features.
    ---

    When building investment, wallet, or "daily profit" fintech apps, two requests are hallmark signs of a Ponzi/HYIP scheme rather than a legitimate product:

    1. Fabricating a live "recent deposits/withdrawals" activity feed with fake user names/amounts to create social proof.
    2. Paying out guaranteed daily/periodic "profit" that is not backed by real invested capital or a real yield source.

    **Why:** These are the defining mechanics of investment fraud, not incidental UI polish. Building them makes the agent complicit in a scam regardless of the requester's stated intent.

    **How to apply:** Decline both, explain why, and offer the legitimate alternative: real payment-processor-verified deposits (e.g. Paystack/Stripe verified server-side), disclosed and locked-in plan terms, and no fabricated activity. Only proceed once the user confirms they want the honest version.
    