# Model Validation — data leakage, time and spatial generalization

**Lessons:** AI-03-L02 and L17 · **Status:** Original draft; Python examples executed, independent review pending.

## Objectives
Design splits for actual deployment, detect leakage, fit preprocessing within folds and report defensible results. Distinguish random, grouped, temporal and combined spatial-temporal evaluation.

## Concepts
Training rows determine parameters. Validation rows help choose features, hyperparameters, thresholds and other design decisions. Final test rows estimate performance after choices are frozen. A row can leak information without its exact ID repeating: examples include future weather summaries, duplicate windows, neighboring patches, a normalization fitted across all rows, or target-derived features. The unit of splitting should match the deployment scenario and data dependency structure.

## Worked example: preprocessing
Train values [0,2], test value [100]. Training mean=1 and population standard deviation=1. The test value transforms to 99. Fitting on all three gives mean 34, using information that would not have been available at training time. The latter is not a fair prospective estimate. Even unsupervised preprocessing may leak distributional information if fitted on evaluation data.

```python
from sklearn.preprocessing import StandardScaler
import numpy as np
train=np.array([[0.],[2.]])
test=np.array([[100.]])
s=StandardScaler().fit(train)
assert s.mean_[0]==1 and s.transform(test)[0,0]==99
bad=StandardScaler().fit(np.vstack([train,test]))
assert bad.mean_[0]==34
```

## Cross-validation and pipeline example
Each fold is a separate fit: all learned transforms are fitted only on its training rows. Use final holdout separately. Fold means describe the selected evaluation strategy, not automatically an independent confidence interval.

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import KFold, cross_val_score
import numpy as np
X=np.arange(8).reshape(-1,1)
y=2*X[:,0]+1
pipe=make_pipeline(StandardScaler(),LinearRegression())
cv=KFold(n_splits=4,shuffle=True,random_state=42)
scores=-cross_val_score(pipe,X,y,cv=cv,scoring='neg_mean_absolute_error')
assert np.all(scores<1e-10)
print('Four folds, near-zero MAE for a noiseless linear fixture')
```
The data are synthetic and deliberately simple; these scores do not represent real-world predictive performance.

## Research example: seasonal riverbank retreat
Suppose each row is an illustrative river reach in a given season, with a bankline position, historical retreat, upstream rainfall known by issue time and the next-season retreat target. The target interval is future relative to issue time. Record source timestamps and geometry IDs. Construct a temporal split with training targets finished before the next evaluation prediction date. An embargo may be necessary for overlapping windows. A spatial holdout excludes entire reaches or spatial blocks, with buffers if near neighbors are highly dependent. A combined split tests future observations on unseen reaches when the dataset supports it. Separate temporal, spatial and combined evaluations answer different questions; none should be silently substituted for the others.

## Validation lab
A timeline shows issue time, feature availability and target interval; selectable spatial blocks have stable group IDs. The leakage detector flags overlap, future features, duplicate IDs and groups crossing restricted partitions. Provide explicit checks for each split type; fail if data too sparse. Show a baseline alongside model scores on the same evaluation rows; lock final test during tuning. Export manifest with split boundaries, group membership, features, seeds, metrics and limitations.

## Exercises and answers
- Is random splitting suitable for forecasting next year from past years? Usually not; chronological evaluation better matches the forecast deployment.
- Can scaling all rows before CV leak information? Yes; fit inside each training fold.
- Does GroupKFold automatically guarantee chronological order? No.
- If a test score influenced feature selection, can that set remain an untouched final test? No; record it as used and seek independent evaluation.

## Revision and sources
Fit only on allowed training rows; select on validation; test after decisions freeze. Distinguish deployment assumptions from software API choice.
- [scikit-learn common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html)
- [Cross-validation guide](https://scikit-learn.org/stable/modules/cross_validation.html)
