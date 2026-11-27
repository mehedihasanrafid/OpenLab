---
id: AI-01-L03
trackId: AI-01
slug: linear-transformations
version: '0.1'
reviewState: draft
prerequisites: [AI-01-L01, AI-01-L02]
related: [AI-01-L04, AI-01-L05, AI-01-L06]
labIds: [AI-01-LAB-03]
sourceIds: [MIT-LA, MML]
---
# Matrices and Linear Transformations

## 1. Objectives
Compute matrix-vector products, interpret matrix columns as transformed basis vectors, explain rank and determinant, distinguish linear from affine maps and connect these concepts to neural-network layers.

## 2. Definition
A map $T:\mathbb R^n\to\mathbb R^m$ is linear if $T(\alpha x+\beta y)=\alpha T(x)+\beta T(y)$ for every vector pair and scalars. In standard bases a matrix $A\in\mathbb R^{m\times n}$ represents the map by $T(x)=Ax$. Its $j$th column is $T(e_j)$, where $e_j$ is the corresponding standard basis vector.

## 3. Matrix multiplication and shapes
For $A\in\mathbb R^{m\times n}$ and $B\in\mathbb R^{n\times p}$, $AB\in\mathbb R^{m\times p}$ with entries $(AB)_{ij}=\sum_k A_{ik}B_{kj}$. The inner dimensions must agree. Composition $ABx$ applies $B$ first and then $A$. In general $AB\ne BA$, even when both products exist. Multiplying element by element is a different operation.

## 4. Geometry, rank and determinant
For a 2×2 matrix $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$, $\det A=ad-bc$. The magnitude is the area scaling factor; negative sign reverses orientation. A zero determinant means the map collapses at least one dimension. Rank is the dimension of the image (column space), not the count of nonzero entries. A square map is invertible exactly when full rank. Rectangular matrices have no ordinary two-sided inverse. Numerical rank depends on a tolerance; determinant alone is not a robust numerical conditioning test.

## 5. Worked example
$$A=\begin{bmatrix}2&1\\0&1\end{bmatrix},\quad x=\begin{bmatrix}1\\2\end{bmatrix}.$$
First output: $2(1)+1(2)=4$. Second: $0(1)+1(2)=2$. Thus $Ax=(4,2)$.
The basis vectors $(1,0)$ and $(0,1)$ map to $(2,0)$ and $(1,1)$. The unit square maps to a parallelogram with vertices $(0,0),(2,0),(3,1),(1,1)$ and area 2. The determinant is 2. The inverse is $\begin{bmatrix}1/2&-1/2\\0&1\end{bmatrix}$; multiplying the result by the inverse returns $(1,2)$.

Counterexample: $B=\begin{bmatrix}1&2\\2&4\end{bmatrix}$. Its columns are dependent; determinant zero, rank one, image a line through the origin. The nonzero vector $(-2,1)$ maps to zero, proving noninjectivity.

## 6. Interactive lab contract
Show original grid and transformed grid, original unit square and mapped parallelogram. Editable matrix entries and vector coordinates; defaults use A above. Provide determinant, rank status and transformed vector in an accessible table. A singular map visibly collapses the grid; do not artificially perturb values to produce an inverse. For animations of interpolation from identity to A, label intermediate matrices as chosen interpolation, not a unique physical trajectory. Lab planned.

## 7. From-scratch code
Dense matrix-vector multiplication requires O(mn) operations and O(m) output storage. Input validation checks a rectangular matrix and matching vector length. For general numerical linear algebra use vetted library routines instead of explicit inverse when solving systems.

```python
def matvec(A, x):
    if not A or not x or any(len(row) != len(x) for row in A):
        raise ValueError('incompatible shape')
    return [sum(a*b for a, b in zip(row, x)) for row in A]

A = [[2, 1], [0, 1]]
x = [1, 2]
y = matvec(A, x)
assert y == [4, 2]
assert matvec([[0.5, -0.5], [0, 1]], y) == x
assert matvec([[1, 2], [2, 4]], [-2, 1]) == [0, 0]
print(y)
```
Expected `[4, 2]`; executed using Python standard library.

## 8. Machine learning application
A dense neural-network layer often computes $z=Wx+b$ and then applies an activation $h=\phi(z)$. If W has shape (m,n), x has n features, z has m components and b has m components. For row-batched X of shape (batch,n), use $XW^\top+b$ with broadcast bias. Bias makes the map affine rather than linear unless b=0. Stacking affine layers without nonlinear activations still gives an affine map, so depth alone does not create nonlinear expressiveness.

Example: $W=A$, $b=(1,-1)$, $x=(1,2)$ gives $z=(5,1)$. ReLU leaves these positive values unchanged. This is an illustrative layer, not a trained model.

## 9. Exercises and answers
1. Compute A(0,1): (1,1), the second column.
2. For diag(−2,3), find area scale and orientation: 6, reversed.
3. Explain why singular B cannot recover all input vectors: inputs differing by a null-space vector share an output.
4. Is $x\mapsto x+(1,0)$ linear? No, zero does not map to zero.
5. Coding: implement matrix multiplication with shape checks; test identity and a noncommuting pair.

## 10. Common mistakes and summary
Do not reverse composition order, mix elementwise and matrix products, assume square means invertible, infer rank by nonzero counts, or call an affine layer strictly linear. Flashcards: columns are transformed basis vectors; rank is image dimension; determinant is signed volume scale for square matrices; solving a system is not the same task as explicitly computing an inverse.

## 11. Sources and status
- MIT OCW 18.06SC Linear Algebra, https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/ — matrices, linear transformations and rank.
- Deisenroth et al., *Mathematics for Machine Learning*, https://doi.org/10.1017/9781108679930 — foundational linear algebra.
- 2026-11-27: original draft, code example checked; independent review and frontend lab pending.
