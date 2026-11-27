# AI Lesson Authoring Template

Use one file per lesson. Replace all placeholders; do not publish a template as content. All fields are examples of the schema, not mandatory fictional data.

```yaml
id: AI-01-L16
trackId: AI-01
slug: gradient-descent
level: beginner
version: '0.1'
reviewState: draft
objectives: []
prerequisites: []
related: []
tags: []
labIds: []
resourceIds: []
```

## 1. Learning objectives
State 3–5 observable abilities, such as compute, explain, implement or diagnose.

## 2. Prerequisites and glossary
Link canonical lesson IDs, define notation and tensor dimensions. Identify optional advanced prerequisites.

## 3. Definition and intuition
One precise definition; one intuitive example; explain where the analogy stops being valid.

## 4. Mathematical foundations
State assumptions and variables, derive the key equations in Markdown/LaTeX, explain each transformation. State whether the result is general or only valid under stated assumptions.

## 5. Worked numerical example
Use a small deterministic example, show all intermediate steps, units/shapes and final output. Verify by independent calculation. Include at least one edge case.

## 6. Visual explanation
Supply a static diagram or a precise diagram specification with alt text. Explain colors, arrows, axes and values in words. Add animation only if it improves understanding.

## 7. Interactive laboratory contract
- ID and link; objectives and supported model scope.
- Default example, editable inputs, limits, units, seed and validation.
- Real computation and event trace (or explicit illustrative label).
- Step/play/reset/scrub controls where relevant, accessible table fallback.
- Known-answer fixtures, tolerance, cancellation and failure states.

## 8. Algorithm and complexity
Pseudocode and invariant or explanation; best/typical/worst complexity only where justified. State dimensions and model assumptions.

## 9. Implementation from scratch
Provide concise Python/NumPy or TypeScript source, exact sample input/output, environment and actual test status. Prefer clear code to cleverness.

## 10. Library implementation
Use a maintained framework only where it adds value. Specify version at implementation, expected behavior and differences from the reference algorithm. State whether the example runs in browser or external environment.

## 11. Applications, comparison and trade-offs
Explain where the method is useful, alternatives, failure modes, data requirements, ethical implications where relevant, and when not to use it.

## 12. Common mistakes and debugging
List likely errors with observable symptoms and corrective actions. Distinguish numerical instability, conceptual misuse and software defects.

## 13. Practice and interview questions
Include conceptual questions, a small numerical exercise and a coding exercise. Separate answer key; avoid treating quiz completion as mastery.

## 14. Revision summary and flashcards
Concise takeaways, equations, definitions, contrasts and flashcard Q/A.

## 15. Videos and supplementary resources
Record verified title, creator, original URL, level, why relevant, optional verified segment and date checked. Use official embeds only, click-to-load. A link alone is sufficient if embedding is unavailable. Do not download or republish videos/transcripts.

## 16. References and provenance
List source links with title/author, claim supported, source version/date if available, access date and reuse conditions. Distinguish own derivations from sourced facts.

## 17. Review gate
- [ ] Objectives, prerequisite links and glossary reviewed.
- [ ] Math and numerical fixtures independently checked.
- [ ] Code output verified or explicitly labelled untested.
- [ ] Original explanations and permitted assets; citations checked.
- [ ] Visualization semantics and accessible alternative reviewed.
- [ ] Limitations and common mistakes documented.
- [ ] Draft/published status accurately reflects evidence.

## 18. Revision history
Record date, changes, reviewer and unresolved issues. Personal annotations belong to local user storage, not the public canonical lesson.
