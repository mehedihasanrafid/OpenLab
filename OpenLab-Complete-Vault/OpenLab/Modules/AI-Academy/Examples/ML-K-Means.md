# K-Means — clustering by iterative centroid updates

**Lesson:** AI-03-L12 · **Status:** Original draft; numerical examples executed, independent review pending.
**Prerequisite:** [[Vector-Geometry]].

## Objectives
Compute assignments, update centroids, measure inertia and explain initialization and scale sensitivity. Clustering is unsupervised: cluster identifiers are arbitrary, not observed class labels.

## Objective and algorithm
For k clusters, choose assignment c_i and center mu_j to minimize

$$J=\sum_{i=1}^{n}\|x_i-\mu_{c_i}\|_2^2.$$

Lloyd's algorithm alternates assigning each point to its nearest center and replacing each nonempty center with the mean of assigned points. With fixed assignments, differentiating the sum of squared distances gives the mean as minimizer. With fixed centers, independent nearest-center assignments minimize the objective. Each standard nonempty update therefore cannot increase the objective, but convergence can be to a local solution. Define deterministic tie and empty-cluster policies explicitly.

## Worked example
Points [0,2,8,10], initial centers [0,10]. Assign the first two points to cluster 0 and last two to cluster 1. Initial inertia=0²+2²+2²+0²=8. Update means to [1,9]. Assignments unchanged; inertia=1²+1²+1²+1²=4. Another update leaves centers unchanged. The chosen example illustrates the algorithm, not global optimality in general.

## Python reference
```python
from math import isclose
x=[0,2,8,10]
centers=[0,10]
for step in range(10):
    ids=[min(range(len(centers)),key=lambda j:((v-centers[j])**2,j)) for v in x]
    groups=[[v for v,g in zip(x,ids) if g==j] for j in range(len(centers))]
    updated=[sum(g)/len(g) if g else centers[j] for j,g in enumerate(groups)]
    if updated==centers:
        break
    centers=updated
ids=[min(range(len(centers)),key=lambda j:((v-centers[j])**2,j)) for v in x]
inertia=sum((v-centers[g])**2 for v,g in zip(x,ids))
assert centers==[1,9] and isclose(inertia,4)
print(centers,inertia)
```
Expected: `[1.0, 9.0] 4.0`. This tiny reference retains an empty center; the planned browser engine will instead use a declared deterministic reseed with trace event. Typical Lloyd iteration costs O(nkd) for n points, k centers and d features.

## Library comparison
```python
from sklearn.cluster import KMeans
m=KMeans(n_clusters=2,init=[[0],[10]],n_init=1,random_state=0).fit([[0],[2],[8],[10]])
assert abs(m.inertia_-4)<1e-10
```

## Lab and visualization
Add 2D points, drag centers or use numeric coordinate inputs, choose k and seed. Animate assignment before update, show center movement and inertia. Pause, step and scrub actual algorithm events. Use shapes as well as colors; provide membership table. Label initial and final objective separately. Repeat initialization to show different local outcomes; do not optimize k using inertia alone, which tends to decrease as k grows.

## Limitations and comparison
K-means favors compact clusters under Euclidean distance and is sensitive to units, outliers and initialization. Standardize only when the chosen feature semantics justify it. DBSCAN handles certain nonconvex clusters and noise; hierarchical clustering reveals merge structure. Neither cluster count nor quality metrics guarantee meaningful real-world categories.

## Exercises and answers
- Center of [2,4,9]? 5.
- Squared distances from 4 to centers 0 and 5? 16 and 1; assign second center.
- Why compare seeds? Initialization affects local optima.
- Can cluster number 1 mean a higher class than 0? No, labels are arbitrary.

## Source
[scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html) — clustering and estimator behavior.
