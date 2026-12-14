---
title: CAG
importance: 4
field: Multi-agent communication
paper: Controlled Semantic Candidate Generation under Public Feedback
authors: Yuming Gao, Zhanwen Wei
description: A clue that helps a teammate today can leave fewer choices tomorrow. I co-developed a method for generating alternative clues as public feedback accumulates. In our primary comparison, CAG won 19 of 256 paired games, compared with 3 for the baseline.
question: Can two equally good clues today leave a team with different options tomorrow?
alt: The CAG framework shows private keywords, matched clue alternatives, selection from an eight-slot budget, and feedback after each round.
caption: We combined four standard slots with four slots for matched alternatives, kept the selection rule fixed, and updated the public history after each round.
width: 2000
height: 1020
---
In the word game Decrypto, teammates share secret keywords. One player gives clues to convey a code. The other team hears every clue and learns the correct code after each round. A good clue can help both teams understand the next one.

## Changing the choice of clues

With Zhanwen Wei, I co-developed **Controlled Asymmetric Semantic Exposure (CASE)**. We generated pairs of clues with similar connections to a teammate’s private keyword but different associations with clues already in public view. I helped show that even clues with identical current decoding scores can leave different sets of usable words after feedback.

Our **CASE-Augmented Greedy (CAG)** method mixes these alternatives with standard candidates. We held the greedy selection rule and the eight candidate slots fixed so we could study what changed when the speaker had different options.

## What changed in play

In our primary comparison, we ran 256 paired games against the Jev opponent with restricted history. CAG won **19 games**, compared with **3 for Standard8**, and increased the mean duration from 4.64 to 5.32 rounds. Against opponents with full history, games also lasted longer in the completed comparisons, but the differences in wins were inconclusive.
