---
id: AI-01-L02
trackId: AI-01
slug: vector-geometry
version: '0.1'
reviewState: draft
prerequisites: [AI-01-L01]
related: [AI-01-L18, AI-01-L03]
labIds: [AI-01-LAB-02]
sourceIds: [MML]
---
# Vector Geometry — Dot Product, Norms and Projections

**Status:** Original learning note; Python example executed; independent editorial review pending.

## 1. Learning objectives
- Compute dot products, norms, angles and projections of real vectors.
- Explain cosine similarity and how it differs from Euclidean distance.
- Identify zero-vector and orthogonality edge cases.
- Implement a small similarity function and check its output.

## 2. Intuition and notation
A vector is an ordered collection of coordinates. Geometrically, a vector in two dimensions has a direction and magnitude; in an ML feature space it represents a sample, parameter or embedding. The axes need not have a direct physical interpretation.

Use column vectors $a,b\in\mathbb R^d$. Their coordinates are $a_i,b_i$ for $i=1,\ldots,d$. Both vectors must have the same dimension for the dot product.

## 3. Dot product
$$a^\top b=\sum_{i=1}^d a_i b_i.$$
This produces a scalar, not a vector. In Euclidean space it also equals $\|a\|_2\|b\|_2\cos\theta$ when both vectors are nonzero. Aligned vectors have positive dot product; opposite directions give negative dot product; orthogonal vectors give zero. The magnitude of a dot product depends on lengths as well as direction.

## 4. Norms and distance
$$\|a\|_1=\sum_i |a_i|,\qquad \|a\|_2=\sqrt{\sum_i a_i^2}.$$
The Euclidean distance between two points is $\|a-b\|_2$. The unit vector in direction $a$ is $a/\|a\|_2$, defined only for nonzero $a$. Norms are nonnegative, homogeneous and satisfy the triangle inequality. In finite-dimensional real space, zero norm identifies the zero vector.

## 5. Cosine similarity and projection
For nonzero vectors:
$$s=\frac{a^\top b}{\|a\|_2\|b\|_2},\qquad \theta=\arccos(s).$$
Cauchy–Schwarz implies $-1\le s\le1$. Positive scaling leaves cosine similarity unchanged. Negative scaling reverses direction and changes the sign.

To project $a$ onto the span of nonzero $b$, minimize $\|a-tb\|_2^2$ over scalar $t$. Expanding gives $a^\top a-2t a^\top b+t^2 b^\top b$. Differentiating and setting to zero yields $t=(a^\top b)/(b^\top b)$. Thus
$$\operatorname{proj}_b(a)=\frac{a^\top b}{b^\top b}b.$$
The residual $a-\operatorname{proj}_b(a)$ is orthogonal to $b$ by substitution.

## 6. Worked example
Let $a=(3,4)$ and $b=(4,0)$.
- Dot product: $3\cdot4+4\cdot0=12$.
- Norms: $\sqrt{9+16}=5$ and $\sqrt{16}=4$.
- Cosine: $12/(5\cdot4)=0.6$; angle approximately $53.13^\circ$.
- Projection multiplier: $12/16=0.75$.
- Projection: $(3,0)$; residual $(0,4)$; residual dot $b$ is 0.
- Euclidean distance: $\sqrt{(3-4)^2+(4-0)^2}=\sqrt{17}$.

A zero query vector has no direction, so cosine similarity is undefined rather than zero. Orthogonality of a zero vector to every vector in the algebraic dot-product sense does not define an angle.

## 7. Visual explanation and lab contract
Draw a Cartesian grid with origin, two arrows, angle arc and projection dashed line. For the default example, the horizontal projection ends at (3,0). Label the residual from (3,0) to (3,4). Provide keyboard-editable coordinates from −10 to 10 and a reset button. Display dot, norms, cosine, angle and projection in a table. A zero vector must suppress its angle/projection-dependent outputs with a text reason. All graphics use the same coordinate transformation. Optional animation rotates one vector while recomputing values; it does not replay canned frames. Lab remains planned.

## 8. Reference implementation
Time complexity O(d), auxiliary space O(1) for dot/norm/cosine on preexisting arrays; projection output uses O(d) space. This short example uses finite small values; robust large-scale norms require scaling or a stable library implementation.

```python
import math

def dot(a, b):
    if len(a) != len(b) or not a:
        raise ValueError('equal nonempty dimensions required')
    return math.fsum(x*y for x, y in zip(a, b))

def norm(a):
    return math.hypot(*a)

def cosine(a, b):
    numerator = dot(a, b)
    na, nb = norm(a), norm(b)
    if na == 0 or nb == 0:
        raise ValueError('zero vector has no direction')
    return max(-1.0, min(1.0, numerator / na / nb))

a, b = [3, 4], [4, 0]
s = cosine(a, b)
projection = [dot(a, b)/dot(b, b)*x for x in b]
assert dot(a, b) == 12
assert math.isclose(s, 0.6)
assert projection == [3.0, 0.0]
print(round(s, 6), round(math.degrees(math.acos(s)), 2), projection)
```
Expected: `0.6 53.13 [3.0, 0.0]`. Python standard library; executed during documentation generation.

## 9. Engineering applications and limitations
Normalized embeddings permit cosine ranking through dot products. If all embeddings have unit norm, squared Euclidean distance equals $2-2s$, so the rankings agree apart from ties. Without normalization the rankings can differ. Cosine captures geometric alignment, not factual correctness or guaranteed semantic relevance. Training objective, corpus, language and pooling all influence embeddings. For nearest-neighbor search, ensure the index metric agrees with the model's recommendation and handle zero norms explicitly.

## 10. Practice and solutions
1. Find the projection of $(2,3)$ on $(1,1)$.
2. Compare cosine between $(1,0)$ and $(0,1)$, and between $(1,0)$ and $(-1,0)$.
3. Why can two vectors have cosine 1 but nonzero Euclidean distance?
4. Coding: add dimension and zero-norm tests to the implementation.

Answers: (1) multiplier 5/2, projection (2.5,2.5). (2) 0 and −1. (3) positive scalar multiples align but may have different lengths. (4) expect explicit exceptions for unequal dimensions and zero norm.

## 11. Revision and flashcards
- Dot product: scalar alignment weighted by magnitude.
- Cosine similarity: normalized dot product for nonzero vectors.
- Projection: closest point in a one-dimensional linear span.
- Q: Does cosine 0 mean two vectors are equal? A: No; their nonzero directions are orthogonal.
- Q: Is 1−cosine always a metric? A: No; it can violate the triangle inequality.

## 12. References and review
- Deisenroth, Faisal, Ong, *Mathematics for Machine Learning*, analytic geometry chapter, https://doi.org/10.1017/9781108679930 (reference pointer; original derivation above).
- Supplementary course: MIT OCW linear algebra, https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/ (video/course landing page, individual embedding not checked).
- 2026-11-27: original draft, Python fixture checked; human review and frontend lab pending.
