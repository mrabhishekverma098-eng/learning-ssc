import type { SeedLesson } from "../types.ts";

// Original study notes written for this portal. Markdown + KaTeX.

export const paper1Lessons: SeedLesson[] = [
  {
    topic: "gir-coding-decoding",
    slug: "coding-decoding-letter-shifts",
    title: "Coding-Decoding: Letter Positions & Shift Patterns",
    summary: "Learn the letter-position tricks (EJOTY, opposite pairs) and a 3-step method to crack any letter-shift code in under a minute.",
    difficulty: "beginner",
    minutes: 20,
    shortNotes: String.raw`
- Memorise positions with **EJOTY**: E = 5, J = 10, O = 15, T = 20, Y = 25.
- **Opposite letters** add to 27: A↔Z, B↔Y, C↔X, … M↔N.
- Reverse position of a letter = 27 − forward position.
- Common rules: fixed shift (+1, +2…), progressive shift (+1, +2, +3…), opposite-letter coding, reversal of the word, number = sum/product of positions.
- Always compare the **first letter** of the word with the **first letter** of the code, then check the rule on the next two letters before answering.
`,
    body: String.raw`
## Why coding-decoding is a scoring area
Coding-decoding questions appear in almost every SSC reasoning section. They are mechanical, so once you know the letter positions you can solve them in 30–45 seconds.

## Step 1: Know the alphabet as numbers
| Letter | A | E | J | O | T | Y | Z |
|---|---|---|---|---|---|---|---|
| Position | 1 | 5 | 10 | 15 | 20 | 25 | 26 |

Use **EJOTY** as anchors. For example, R is O + 3 = 18, and W is T + 3 = 23.

**Opposite pairs:** a letter and its opposite always add up to 27. Some pairs are worth memorising: **A–Z, B–Y, C–X, D–W, E–V, F–U, G–T, H–S, I–R, J–Q, K–P, L–O, M–N**.

## Step 2: Identify the type of code
1. **Fixed shift**: every letter moves the same number of places (CAT → DBU is +1).
2. **Progressive shift**: shifts grow, e.g. +1, +2, +3 …
3. **Opposite-letter code**: each letter is replaced by its opposite (GOD → TLW).
4. **Reverse + shift**: the word is reversed and then shifted.
5. **Number coding**: the word becomes the sum of positions, the number of letters × something, or the positions of individual letters.
6. **Substitution**: "sky is called sea, sea is called water…". Read carefully and answer with the *substituted* word.

## Step 3: Verify on at least two letters
Most wrong answers come from checking only the first letter. Confirm the rule on the second and the last letter before marking.
`,
    examples: String.raw`
**Example 1.** If MANGO is written as NBOHP, how is APPLE written?

*Solution:* M→N, A→B, N→O, G→H, O→P, so each letter shifts +1. APPLE → **BQQMF**.

**Example 2.** If GOLD is coded as TLOW, how is SILVER coded?

*Solution:* G(7)→T(20): 7 + 20 = 27, so this is an opposite-letter code. S→H, I→R, L→O, V→E, E→V, R→I, so SILVER → **HROEVI**.

**Example 3.** If CAT = 24, what is DOG?

*Solution:* C + A + T = 3 + 1 + 20 = 24, so the code is the sum of positions. DOG = 4 + 15 + 7 = **26**.
`,
    mistakes: String.raw`
- Counting positions from Z instead of A (or the reverse) without noticing it.
- Assuming a fixed shift when the shift is actually progressive (+1, +2, +3).
- In substitution questions, answering with the real word instead of the coded word.
- Forgetting that the alphabet wraps around (Z + 1 = A) in cyclic codes.
`,
    checklist: [
      "I can recall the position of any letter in under 3 seconds",
      "I know all 13 opposite-letter pairs",
      "I check the rule on at least two letters before answering",
      "I can solve a sum-of-positions number code",
      "I practised 20 mixed coding-decoding questions",
    ],
  },
  {
    topic: "ga-polity",
    slug: "fundamental-rights-dpsp-duties",
    title: "Fundamental Rights, DPSP & Fundamental Duties",
    summary: "The high-yield articles of Parts III, IV and IV-A of the Constitution, with the amendments SSC asks about most often.",
    difficulty: "beginner",
    minutes: 25,
    shortNotes: String.raw`
- **Part III (Art. 12–35): Fundamental Rights.** These are justiciable, and Art. 32 lets you approach the Supreme Court directly.
- **Part IV (Art. 36–51): DPSP.** These are non-justiciable but fundamental in governance (Art. 37).
- **Part IV-A (Art. 51A): Fundamental Duties.** Added by the **42nd Amendment (1976)** on the Swaran Singh Committee's recommendation. There are now **11** duties; the 11th was added by the **86th Amendment (2002)**.
- **Art. 21A** (free and compulsory education for ages 6–14) was also added by the **86th Amendment (2002)**.
- The **44th Amendment (1978)** removed the Right to Property from Part III. It is now a legal right under **Art. 300A**.
- Dr B.R. Ambedkar called **Art. 32** the "heart and soul" of the Constitution.
`,
    body: String.raw`
## The six Fundamental Rights
| Right | Articles | Key points |
|---|---|---|
| Right to Equality | 14–18 | Equality before law (14), no discrimination (15), equal opportunity in public employment (16), abolition of untouchability (17), abolition of titles (18) |
| Right to Freedom | 19–22 | Six freedoms under Art. 19; protection in respect of conviction (20); life and personal liberty (21); education (21A); protection against arrest and detention (22) |
| Right against Exploitation | 23–24 | No human trafficking or forced labour (23); no child labour below 14 in hazardous work (24) |
| Freedom of Religion | 25–28 | Conscience, practice and propagation (25) |
| Cultural & Educational Rights | 29–30 | Protection of minorities' interests (29); minorities may establish educational institutions (30) |
| Right to Constitutional Remedies | 32 | Writs: habeas corpus, mandamus, prohibition, certiorari, quo warranto |

> Articles 20 and 21 **cannot be suspended** even during a national emergency (44th Amendment).

## The five writs
- **Habeas corpus**: "to have the body". Protects against illegal detention.
- **Mandamus**: "we command". Directs a public official to perform a public duty.
- **Prohibition**: a higher court stops a lower court from exceeding its jurisdiction while a case is pending.
- **Certiorari**: quashes an order a lower court has already passed.
- **Quo warranto**: "by what authority". Challenges an illegal claim to a public office.

## Directive Principles (DPSP)
These are borrowed from the **Irish Constitution**. Some examples: equal pay for equal work (39(d)), organisation of village panchayats (40), uniform civil code (44), protection of the environment (48A), and separation of the judiciary from the executive (50).

## Fundamental Duties
These are inspired by the constitution of the former **USSR**. Examples include respecting the Constitution, the national flag and the anthem; protecting the natural environment; developing scientific temper; and the duty of a parent to provide education to children aged 6–14 (the 11th duty).
`,
    examples: String.raw`
**Q.** Which amendment added Fundamental Duties to the Constitution?

*Answer:* The 42nd Amendment Act, 1976.

**Q.** The Right to Property is now a:

*Answer:* A constitutional (legal) right under Art. 300A, not a Fundamental Right.

**Q.** Which writ is issued to quash an order already passed by a lower court?

*Answer:* Certiorari.
`,
    mistakes: String.raw`
- Mixing up **prohibition** (case pending) with **certiorari** (order already passed).
- Saying there are 10 Fundamental Duties. There are **11** since 2002.
- Saying Fundamental Duties came from the Irish Constitution. That source is for DPSP; the duties come from the USSR.
- Thinking Right to Property was removed by the 42nd Amendment. It was removed by the **44th**.
`,
    checklist: [
      "I can map each Fundamental Right to its article range",
      "I can explain all five writs with an example",
      "I know which amendments added 51A, 21A and removed Right to Property",
      "I know the sources of FR, DPSP and Fundamental Duties",
    ],
  },
];
