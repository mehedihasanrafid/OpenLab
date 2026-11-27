# Multinomial Naive Bayes for text classification

**Lesson:** AI-05-L09. **Status:** Draft. **Prerequisites:** Bayes' theorem, text counts, logarithms.

## Objectives
Fit class priors and smoothed word likelihoods; calculate log scores; evaluate held-out predictions; explain independence limitations.

## Derivation
For class $c$ and document count vector $x$, the multinomial model treats tokens as conditionally independent draws given $c$. Ignoring the class-independent multinomial coefficient, the score is

$$s_c=\ln P(c)+\sum_{t\in V} x_t\ln P(t|c).$$

With additive smoothing $\alpha>0$,

$$P(t|c)=\frac{n_{ct}+\alpha}{\sum_{u\in V}n_{cu}+\alpha |V|}.$$

Predict the class with maximum score. Normalizing exponentials of scores gives model posteriors; subtract the max score first for numerical stability. These probabilities are not necessarily calibrated. The bag-of-words representation ignores ordering and conditional independence is an approximation.

## Worked example
Training docs: positive `good good`, negative `bad bad`. Priors equal, vocabulary {good,bad}, alpha=1. Each class has two total training tokens. Positive class likelihood for good is 3/4, negative is 1/4. For one-token document `good`, joint scores before log are 0.375 and 0.125; normalized posterior is (0.75,0.25). For `good bad`, both scores tie. A deterministic tie rule must be declared rather than choosing randomly.

## Python reference
```python
from collections import Counter
from math import log, exp, isclose
train = [('positive','good good'),('negative','bad bad')]
classes = sorted(set(c for c,_ in train))
vocab = set(' '.join(s for _,s in train).split())
counts = {c:Counter() for c in classes}
priors = Counter(c for c,_ in train)
for c,s in train:
    counts[c].update(s.split())
def classify(s, alpha=1):
    q = Counter(s.split()); scores = {}
    for c in classes:
        den = sum(counts[c].values())+alpha*len(vocab)
        scores[c] = log(priors[c]/len(train))+sum(n*log((counts[c][t]+alpha)/den) for t,n in q.items() if t in vocab)
    m = max(scores.values())
    total = sum(exp(v-m) for v in scores.values())
    return {c:exp(v-m)/total for c,v in scores.items()}
p = classify('good')
assert isclose(p['positive'],.75)
assert isclose(classify('good bad')['positive'],.5)
assert isclose(classify('unseen')['negative'],.5)
print(p)
```
Unknown words are ignored under this explicit toy policy. An empty in-vocabulary document returns the priors. A production implementation may use an unknown token, provided training and inference agree. Do not use this synthetic two-document fixture to claim classification accuracy.

## Lab design
Edit labeled training/test collections independently. Inspect class priors, count tables, smoothed likelihoods, log-score contributions and posterior bars. Highlight which tokens support each class; show ties and unknown words. Provide held-out confusion matrix, split configuration and model snapshot. Add class imbalance experiments with labelled limitations.

## Debugging and applications
If all classes have identical scores, check vocabulary overlap and priors. If a probability is zero, inspect smoothing and unseen events. If validation accuracy is unusually high, check for duplicated train/test documents, label text in features and vocabulary leakage. Bag-of-words may miss sarcasm, negation and code-mixed meanings. Do not use sentiment as a reliable measure of an individual's mental state or character.

## Exercises
1. Why use log scores? **Answer:** avoid underflow and turn products into sums.
2. If alpha increases greatly, what happens to word likelihoods? **Answer:** approach uniform over the vocabulary.
3. Does posterior 0.9 imply 90% empirical correctness? **Answer:** not necessarily; calibration must be evaluated.

## References
- Speech and Language Processing: https://web.stanford.edu/~jurafsky/slp3/
- scikit-learn Naive Bayes: https://scikit-learn.org/stable/modules/naive_bayes.html (candidate).

Python assertions executed locally. Independent review pending.
