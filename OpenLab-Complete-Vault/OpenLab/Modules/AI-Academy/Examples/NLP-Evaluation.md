# NLP evaluation, classification and entity metrics

**Lesson:** AI-05-L19. **Status:** Draft. **Prerequisites:** classification metrics, probability and basic data splits.

## Objectives
Calculate precision, recall, F1 and micro/macro averages; evaluate exact entity spans; identify leakage and task-specific failure modes.

## Theory
For a specified class, true positives TP are correctly predicted positives; FP are incorrect positives; FN are missed positives.

$$P=\frac{TP}{TP+FP},\qquad R=\frac{TP}{TP+FN},\qquad F_1=\frac{2TP}{2TP+FP+FN}.$$

If a denominator is zero, choose and report a policy (undefined or zero for aggregation). Micro F1 aggregates TP, FP and FN across classes before computing F1. Macro F1 averages per-class F1 values over a declared label set. In single-label exhaustive multiclass classification, micro F1 equals accuracy. This does not generally hold for multilabel tasks or excluded labels.

For NER, use exact match of `(document_id, start, end, entity_type)` under identical offset units and normalization. Token-level accuracy can be misleading when most tokens are outside entities. Partial boundary match is a separate metric, not exact entity F1.

## Worked example
Gold entity set: {(d,0,2,LOC),(d,4,5,PER),(d,7,8,ORG)}. Prediction: {(d,0,2,LOC),(d,4,5,PER),(d,7,9,ORG)}. Two match exactly, one extra prediction, one missed reference. TP=2, FP=1, FN=1. Precision, recall and F1 are all 2/3. The ORG boundary error counts as both FP and FN.

## Python reference
```python
from math import isclose

def metrics(tp,fp,fn):
    p=tp/(tp+fp) if tp+fp else None
    r=tp/(tp+fn) if tp+fn else None
    f=2*tp/(2*tp+fp+fn) if 2*tp+fp+fn else None
    return p,r,f

gold={('d',0,2,'LOC'),('d',4,5,'PER'),('d',7,8,'ORG')}
pred={('d',0,2,'LOC'),('d',4,5,'PER'),('d',7,9,'ORG')}
assert all(isclose(v,2/3) for v in metrics(len(gold&pred),len(pred-gold),len(gold-pred)))
assert metrics(0,0,0)==(None,None,None)
# Class A: 8 correct, 2 missed; class B: 1 correct, 2 false alarms.
a=metrics(8,0,2)[2]; b=metrics(1,2,0)[2]
macro=(a+b)/2
micro=metrics(9,2,2)[2]
assert isclose(macro,(16/18+2/4)/2)
assert isclose(micro,9/11)
print(macro,micro)
```
The set example assumes unique non-overlapping entities for the basic evaluation contract. Validate annotations before converting to sets, so duplicate invalid predictions are not silently hidden.

## Other task metrics
- Language models: perplexity uses exponentiated mean negative log likelihood, only comparable under matching tokenization and evaluation conditions.
- Retrieval: recall@k, MRR, nDCG; require relevance judgments.
- QA: exact match and token overlap F1, with stated normalization; answerability and evidence are separate concerns.
- Translation: BLEU or chrF plus human review; n-gram overlap is not semantic faithfulness.
- Generative systems: groundedness, factual correctness, task success and human judgments; don't reduce them to one automatic score.

## Evaluation protocol
Deduplicate documents before or during group-aware splitting. Keep related texts, translations or near-duplicate examples within a split when evaluating generalization. Fit tokenizers, vocabularies and transforms only on training where relevant. Choose hyperparameters on validation, not final test. Report language/domain breakdown and support counts, include qualitative errors, and avoid strong claims from tiny samples. For model comparisons use identical test examples and scoring rules.

## Lab design
Edit gold/predicted labels or spans. Display counts, confusion matrix, per-class table, aggregate metrics, span overlay and error taxonomy. Include exact boundary vs type mismatch distinction, undefined-denominator control and export of evaluator configuration. Add Bangla/English subgroup comparison only with adequate labeled support; display small-sample warning.

## Exercises and answers
1. TP=3, FP=1, FN=2: **Answer:** P=.75, R=.6, F1=6/9.
2. Why not rely on accuracy for sparse NER? **Answer:** outside tokens may dominate.
3. Why can macro F1 fall while micro F1 rises? **Answer:** large classes dominate micro while each class has equal macro weight.
4. Should the final test set guide threshold tuning? **Answer:** no; tune on validation data.

## References
- Speech and Language Processing: https://web.stanford.edu/~jurafsky/slp3/
- scikit-learn model evaluation: https://scikit-learn.org/stable/modules/model_evaluation.html (candidate).

Python assertions executed locally. Independent technical review and browser implementation pending.
