# Classification Metrics — threshold, ranking and calibration

**Lesson:** AI-03-L18 · **Status:** Original draft; numerical examples executed, independent review pending.

## Objectives
Calculate confusion matrix metrics, explain threshold effects, distinguish ROC from precision-recall and evaluate probability quality. Define the positive label before computing any metric.

## Equations
TP is a predicted positive that is actually positive; FP is predicted positive but actually negative; FN is missed positive; TN is correctly rejected negative.

$$\mathrm{precision}=\frac{TP}{TP+FP},\quad \mathrm{recall}=\frac{TP}{TP+FN},\quad F_1=\frac{2TP}{2TP+FP+FN}.$$

Accuracy = (TP+TN)/N; specificity = TN/(TN+FP). Zero denominators must be marked undefined or handled by a clearly documented convention. ROC plots TPR against FPR over thresholds; PR plots precision against recall. ROC-AUC equals probability that a randomly chosen positive ranks above a negative, with half credit for tied scores. Average precision is a weighted sum of precision over recall increments, not necessarily trapezoidal PR-AUC.

## Worked example
Truth [1,0,1,0,1,0], scores [.9,.8,.7,.4,.3,.1]. At threshold .5 (inclusive), predictions [1,1,1,0,0,0]. TP=2, FP=1, FN=1, TN=2; accuracy, precision, recall and F1 each equal 2/3. At threshold .8: TP=1, FP=1, FN=2, TN=2, precision=1/2, recall=1/3. Lowering threshold does not guarantee improved precision, but recall cannot decrease for a fixed set of scores.

```python
from sklearn.metrics import confusion_matrix,precision_score,recall_score,f1_score,roc_auc_score,average_precision_score
import numpy as np
y=np.array([1,0,1,0,1,0])
p=np.array([.9,.8,.7,.4,.3,.1])
yhat=(p>=.5).astype(int)
tn,fp,fn,tp=confusion_matrix(y,yhat,labels=[0,1]).ravel()
assert (tn,fp,fn,tp)==(2,1,1,2)
assert abs(f1_score(y,yhat)-2/3)<1e-12
assert abs(roc_auc_score(y,p)-6/9)<1e-12
print(precision_score(y,yhat),recall_score(y,yhat),average_precision_score(y,p))
```
The ROC-AUC is 6/9 because the positive with .9 outranks three negatives, .7 outranks two, and .3 outranks one. The calculation excludes ties; if ties exist use half credit. This is a tiny deterministic teaching example, not a performance estimate.

## Calibration and costs
Brier score is mean squared probability error; calibration compares predicted probabilities against observed outcome rates. A high-ranking model may still assign poorly calibrated probabilities. In a decision with different false-positive and false-negative costs, choose a threshold using a validation partition and explicit cost assumptions. Do not choose it retrospectively from final test scores. For rare positives, report class prevalence, PR metrics and operational costs.

## Lab
Threshold slider updates confusion matrix, counts, ROC and PR operating points. Show sorted probabilities with tie groups, class prevalence and explicit positive label. Offer editable truth/score table, metric formulas and undefined cases. Provide a reliability chart with bin sizes; show that changing threshold does not change ROC-AUC for fixed scores. Compare majority baseline against the same data. Export the metric definitions with results.

## Exercises and answers
- If TP=0, FP=0, FN=5, what is precision? Undefined; recall is 0.
- Can accuracy be 99% for a model that never detects positive cases? Yes, when prevalence is 1%.
- Does changing threshold alter AUC when scores are fixed? No.
- Why not always prefer ROC-AUC alone? It ignores the selected decision threshold and may obscure operational precision under imbalance.

## Source
[scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html) — model evaluation; [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course/) — classification.
