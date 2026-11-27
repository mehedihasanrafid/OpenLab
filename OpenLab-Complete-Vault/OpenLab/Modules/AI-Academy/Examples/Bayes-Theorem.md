---
id: AI-01-L11
trackId: AI-01
slug: bayes-theorem
version: '0.1'
reviewState: draft
prerequisites: [AI-01-L10]
related: [AI-01-L12, AI-01-L15]
labIds: [AI-01-LAB-11]
sourceIds: [MML]
---
# Bayes' Theorem — Updating Beliefs with Evidence

## 1. Learning objectives
Distinguish prior, likelihood, evidence and posterior; derive Bayes' rule; compute a posterior from a probability tree; explain base-rate effects; connect Bayesian inference to classification without confusing likelihood and posterior.

## 2. Definition and derivation
For events H (hypothesis) and E (evidence), conditional probability is $P(H\mid E)=P(H\cap E)/P(E)$ when $P(E)>0$. Also $P(H\cap E)=P(E\mid H)P(H)$ if $P(H)>0$. Combining gives
$$P(H\mid E)=\frac{P(E\mid H)P(H)}{P(E)}.$$
For an exhaustive partition of mutually exclusive hypotheses $H_i$, $P(E)=\sum_i P(E\mid H_i)P(H_i)$, with zero-prior terms contributing zero. If the evidence has zero probability, the elementary conditional formula is undefined. In continuous models the analogous update uses densities, not probabilities of exact points.

## 3. Terms
Prior $P(H)$: probability before observing E. Likelihood $P(E\mid H)$: how probable the evidence is under the hypothesis. Evidence $P(E)$: normalizing marginal probability. Posterior $P(H\mid E)$: updated probability. The likelihood is not generally a normalized distribution over hypotheses.

## 4. Worked example (hypothetical screening test)
Assume a hypothetical condition prevalence of 1%, a test with 90% sensitivity, and a 5% false-positive rate. This is a mathematics example, not a clinical recommendation.
- $P(H)=0.01$, $P(\neg H)=0.99$.
- $P(+\mid H)=0.90$, $P(+\mid\neg H)=0.05$.
- True-positive joint probability = 0.009.
- False-positive joint probability = 0.0495.
- Evidence probability = 0.0585.
- Posterior = $0.009/0.0585=2/13\approx0.153846$.

A frequency interpretation for 10,000 hypothetical people: 100 have the condition, 90 test positive; 9,900 do not, 495 test positive. Among the 585 positives, 90 have the condition. The positive predictive value is therefore about 15.38% under these assumptions, even though sensitivity is 90%.

## 5. Interactive experiment
Create a probability tree with H and not-H branches, then positive/negative outcomes. Each path shows conditional and joint probability; the positive posterior bar divides the two positive joint probabilities. Controls: prevalence, sensitivity, false-positive rate, each 0–1 with numerical input. Show expected frequencies for a configurable hypothetical population; noninteger expected counts are not actual people. If evidence probability is zero, display undefined. A seed-based simulation mode may generate random observations and must be distinct from exact probabilities. Lab planned.

## 6. Python implementation
For K mutually exclusive hypotheses, normalization uses O(K) time and O(K) output. Two-hypothesis example below is constant time. Production probabilistic models with very small likelihoods often require log-space normalization.

```python
import math

def posterior_positive(prior, sensitivity, false_positive):
    if not all(math.isfinite(x) and 0 <= x <= 1
               for x in (prior, sensitivity, false_positive)):
        raise ValueError('probabilities must be finite and in [0,1]')
    a = prior*sensitivity
    b = (1-prior)*false_positive
    if a+b == 0:
        raise ValueError('evidence has zero probability')
    return a/(a+b)

p = posterior_positive(0.01, 0.90, 0.05)
assert math.isclose(p, 2/13)
assert math.isclose(posterior_positive(0.10, 0.90, 0.05), 2/3)
print(round(p, 6))
```
Expected `0.153846`; executed using Python standard library.

## 7. Application to AI
Naive Bayes classifiers compare class scores $P(C)\prod_j P(x_j\mid C)$ under a conditional-independence assumption for features given class. Normalizing scores yields a model posterior when the model assumptions hold. The assumption may be unrealistic; useful classification does not guarantee well-calibrated probabilities. In log-space, products become sums and log-sum-exp provides stable normalization. Other Bayesian models place distributions over parameters and use exact or approximate inference depending on model structure.

## 8. Common mistakes
Do not confuse sensitivity with predictive value, ignore prevalence, assume independent repeated evidence without justification, or interpret a likelihood as posterior. Model probabilities depend on assumptions and may shift with deployment population. A deterministic score is not automatically a calibrated probability.

## 9. Exercises
1. Recompute the posterior for prevalence 10%: numerator .09, denominator .09+.045=.135; posterior 2/3.
2. If sensitivity is 1 and false-positive rate 0, what is posterior after a positive result? 1 if prior is positive; undefined if positive evidence is impossible.
3. Explain why doubling prevalence need not double posterior: the denominator changes too.
4. Coding: normalize three class scores [0.1,0.2,0.3] to [1/6,1/3,1/2]; reject all-zero input.

## 10. Revision summary and flashcards
- Bayes is an identity of conditional probability under its assumptions, not a specific ML architecture.
- Q: What is the evidence term? A: Marginal probability of observation, used to normalize posterior.
- Q: Why does base rate matter? A: It weights competing hypotheses before evidence.
- Q: When is the elementary update undefined? A: When the conditioning evidence has probability zero.

## 11. Reference and review
- Deisenroth, Faisal, Ong, *Mathematics for Machine Learning*, probability and distributions chapter, https://doi.org/10.1017/9781108679930. Original worked example and derivation.
- 2026-11-27: draft; Python fixture checked; independent technical review and implemented visualization pending.
