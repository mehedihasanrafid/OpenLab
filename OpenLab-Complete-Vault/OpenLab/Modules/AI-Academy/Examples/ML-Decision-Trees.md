# Decision Trees — impurity and greedy partitioning

**Lesson:** AI-03-L08 · **Status:** Original draft; numerical examples executed, independent review pending.

## Objectives and intuition
Learn how a classification tree selects a split, calculates a leaf prediction and controls model complexity. A tree asks a sequence of feature-based questions. In a binary numeric tree, each split sends rows with feature <= threshold to the left and remaining rows right. Leaf predictions can be class proportions or the majority class.

## Mathematics
For class proportions $p_c$, Gini impurity $G=1-\sum_c p_c^2$. A pure node has impurity zero; two equal classes have 0.5. The split improvement is

$$\Delta G=G(P)-\frac{n_L}{n}G(L)-\frac{n_R}{n}G(R).$$

The algorithm greedily selects a candidate with the greatest improvement, subject to minimum leaf size and other constraints. Entropy is an alternative criterion; regression trees typically use squared-error reduction. A greedy best split is not necessarily a globally optimal tree.

## Worked example
Dataset x=[1,2,3,4], y=[0,0,1,1]. Parent Gini=0.5. Candidate midpoints are 1.5,2.5,3.5. At 1.5, left node pure, right distribution (1/3,2/3) gives 4/9; weighted impurity 1/3, gain 1/6. At 2.5, both nodes pure, gain 0.5. At 3.5 the situation mirrors 1.5, gain 1/6. Choose 2.5. A new x=3 predicts class 1.

## Python reference
```python
from collections import Counter
from math import isclose

def gini(labels):
    return 1-sum((v/len(labels))**2 for v in Counter(labels).values()) if labels else 0

x,y=[1,2,3,4],[0,0,1,1]
unique=sorted(set(x))
results=[]
for a,b in zip(unique,unique[1:]):
    t=(a+b)/2
    left=[v for z,v in zip(x,y) if z<=t]
    right=[v for z,v in zip(x,y) if z>t]
    gain=gini(y)-(len(left)*gini(left)+len(right)*gini(right))/len(y)
    results.append((gain,t))
best=max(results,key=lambda v:(v[0],-v[1]))
assert isclose(best[0],.5) and best[1]==2.5
print(best)
```
Expected: `(0.5, 2.5)`. This brute-force stump evaluates O(n) thresholds with O(n) work each for one feature; optimized implementations can reuse sorted counts. Recursive trees add depth, feature selection and stopping criteria.

## Library path
```python
from sklearn.tree import DecisionTreeClassifier
m=DecisionTreeClassifier(max_depth=1,random_state=0).fit([[1],[2],[3],[4]],[0,0,1,1])
assert m.tree_.threshold[0]==2.5
assert m.predict([[3]])[0]==1
```

## Lab
Animate candidate threshold, row partition, class histogram, weighted impurity and selected branch. The learner can add rows, change depth and minimum leaf samples. Use actual tree state rather than a prerecorded diagram. Show all candidate gains in an accessible table. A node with no valid useful split becomes a leaf. Highlight sample traversal when predicting.

## Practical limitations
Deep trees may memorize noise. Use validation to set depth, leaf size or cost-complexity pruning. Feature scaling usually matters less for numeric axis-aligned threshold trees than for Euclidean distance methods, but preprocessing, missing-value handling and category encoding remain important. Trees can be unstable under small changes in training data. Ensembles address some variance at the cost of interpretability.

## Exercises and answers
- Gini of three class A and one class B? $1-(3/4)^2-(1/4)^2=0.375$.
- Gini of a pure node? 0.
- Does max_depth=1 allow two split levels? No, it allows a root split (depth counted from zero).
- What if every feature value is identical? No numeric threshold can separate observations; use a leaf.

## Revision
Impurity measures class mixing; gain is weighted reduction; pruning controls complexity. Link [[ML-Validation-and-Leakage]] before model tuning.

## Source
[scikit-learn Decision Trees](https://scikit-learn.org/stable/modules/tree.html) — tree definitions and practical limitations; examples above are original.
