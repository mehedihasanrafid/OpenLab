---
id: AI-01-L16
trackId: AI-01
slug: gradient-descent
level: beginner
version: '0.1'
reviewState: draft
objectives:
  - Explain why the negative gradient is a local descent direction.
  - Compute a scalar gradient descent update by hand.
  - Diagnose a learning rate that is too large for a quadratic objective.
tags: [optimization, calculus, machine-learning]
---
# Gradient Descent — a notes-first sample lesson

**Status:** Authored example; numerical fixtures checked by the archive-generation script. Not independently reviewed or published.
**Prerequisites:** AI-01-L07 (single-variable calculus), AI-01-L08 (multivariate calculus), AI-01-L09 (chain rule).
**Related:** AI-03-L03 (linear regression), AI-04-L06 (backpropagation), AI-04-L07 (optimizers).

## Definition and intuition

Gradient descent is an iterative method for reducing a differentiable objective function. At the current parameter vector, the gradient points in the direction of steepest local increase in Euclidean geometry. Moving a sufficiently small distance in the opposite direction therefore decreases the objective when the gradient is nonzero. Think of a hiker who can estimate the local slope but cannot see the whole landscape. The analogy is local: a downhill step does not guarantee the global minimum, particularly in nonconvex problems.

## Mathematical foundations

Let $J(\theta)$ be a differentiable scalar objective with parameter vector $\theta\in\mathbb R^d$. The gradient is a vector of partial derivatives:

$$\nabla J(\theta)=\left[\frac{\partial J}{\partial\theta_1},\ldots,\frac{\partial J}{\partial\theta_d}\right]^T.$$

With learning rate $\eta>0$, the iteration is

$$\theta_{t+1}=\theta_t-\eta\nabla J(\theta_t).$$

The first-order Taylor approximation for a small displacement $\Delta$ is

$$J(\theta+\Delta)\approx J(\theta)+\nabla J(\theta)^T\Delta.$$

Substituting $\Delta=-\eta\nabla J(\theta)$ gives a predicted change of $-\eta\|\nabla J(\theta)\|_2^2$. If the gradient is nonzero and the step sufficiently small, the first-order term is negative. For a function with an $L$-Lipschitz gradient, the descent lemma provides an explicit sufficient bound: $0<\eta<2/L$ ensures strict descent at nonstationary points. This does not by itself establish global optimality for arbitrary nonconvex functions.

## Fully worked example

Choose $J(w)=(w-3)^2$, $w_0=0$, $\eta=0.2$. Its derivative is $J'(w)=2(w-3)$.

First update: $J'(0)=-6$. Therefore $w_1=0-0.2(-6)=1.2$. The loss falls from $9$ to $(1.2-3)^2=3.24$.

| Iteration | w | J(w) | J'(w) |
|---:|---:|---:|---:|
| 0 | 0 | 9 | -6 |
| 1 | 1.2 | 3.24 | -3.6 |
| 2 | 1.92 | 1.1664 | -2.16 |
| 3 | 2.352 | 0.419904 | -1.296 |
| 4 | 2.6112 | 0.15116544 | -0.7776 |

Subtract the optimum $w^*=3$ from the update to obtain the exact recurrence:

$$w_{t+1}-3=(1-2\eta)(w_t-3).$$

For a nonoptimal starting point, convergence occurs exactly when $|1-2\eta|<1$, or $0<\eta<1$ for this particular quadratic. When $\eta=0.5$, one step reaches the optimum; at $\eta=1$ the iterate oscillates forever with constant loss, and at $\eta=1.1$ its distance from the optimum grows by a factor of 1.2 each step. These boundaries depend on the curvature of this function and are not universal learning-rate recommendations.

## Visual explanation

Plot $J(w)$ on the vertical axis and $w$ on the horizontal axis. Mark the current point, previous points, local tangent and the update direction. Use a distinct dashed line for the tangent and labels for each iterate. Provide an accompanying table containing iteration, parameter, gradient and loss. The visualization must not confuse the slope of the graph with the vertical loss value.

## Interactive lab contract

- ID: `gradient-descent-quadratic`; default parameters: $w_0=0$, $\eta=0.2$, 12 iterations.
- Controls: starting value from -8 to 8, learning rate from 0 to 1.5, iteration count 1–50; reset, step, play, pause and scrub.
- Compute every frame using the actual recurrence; no canned path. Show initial state at step 0.
- If the iterate leaves the chart, rescale within a bounded range or indicate out-of-range; never silently clip the underlying values.
- Detect nonfinite arithmetic, stop and show the last valid state.
- Provide a data table and text summary; no animation required for keyboard or reduced-motion users.
- Fixture: at step 2 with defaults, $w=1.92$, $J=1.1664$ within $10^{-9}$.
- Fixture: $\eta=0.5$ reaches $w=3$ in one step; $\eta=1$ from zero alternates 0 and 6; $\eta=0$ leaves parameters unchanged (no learning).

## Algorithm and reference code

```python

def gradient_descent(w, lr, steps):
    trace = []
    for step in range(steps + 1):
        loss = (w - 3.0) ** 2
        grad = 2.0 * (w - 3.0)
        trace.append((step, w, loss, grad))
        if step < steps:
            w -= lr * grad
    return trace

for step, w, loss, grad in gradient_descent(0.0, 0.2, 4):
    print(step, round(w, 6), round(loss, 8))
```

Expected final row: `4 2.6112 0.15116544`. This small reference uses scalar Python arithmetic. A production engine must also validate bounds and nonfinite values. Time is $O(T)$ for $T$ scalar updates; trace storage is $O(T)$ (only $O(1)$ if retaining the current state). For general objectives the gradient evaluation cost dominates.

## Library example (external Python, untested here)

```python
import torch
w = torch.tensor(0.0, requires_grad=True)
optimizer = torch.optim.SGD([w], lr=0.2)
for _ in range(4):
    optimizer.zero_grad()
    loss = (w - 3.0) ** 2
    loss.backward()
    optimizer.step()
print(w.item())  # approximately 2.6112
```

This uses automatic differentiation and gradient clearing. It is not promised to run inside a browser Python runtime. Record and verify framework version before publishing.

## Applications and trade-offs

Gradient descent can optimize differentiable losses in regression and neural networks. Batch gradient descent computes a gradient using the whole training dataset; stochastic and mini-batch methods estimate it using sampled examples or batches. Momentum introduces a moving accumulation of gradient information. Adam uses adaptive moment estimates. None guarantees a globally optimal neural network under arbitrary conditions. Feature scaling, objective geometry, initialization, and learning-rate schedule can matter.

## Common mistakes

- Updating with `+ learning_rate * gradient` instead of subtracting when minimizing.
- Assuming a smaller training loss always improves test performance.
- Using a learning rate large enough to oscillate or diverge; inspect the loss history.
- Accidentally accumulating gradients between independent PyTorch iterations.
- Confusing a zero gradient with proof of a global minimum; it can also be a maximum or saddle point.

## Practice and answers

1. With $w_0=5$ and $\eta=0.2$, compute $w_1$ and its loss.
2. Explain why $\eta=1$ does not converge from $w_0=0$ in the stated example.
3. Modify the reference implementation to stop when the absolute gradient falls below a positive tolerance. Preserve a maximum step count.
4. For $J(w)=2(w-3)^2$, derive the convergence interval for constant positive learning rate.

Answer key:

1. Gradient 4; $w_1=4.2$, loss 1.44.
2. The recurrence multiplier is -1, so the error changes sign but not magnitude.
3. Check the gradient after computing it; stop before a further update if its magnitude is below the threshold. Include the terminal state in the trace.
4. The gradient is $4(w-3)$, so $|1-4\eta|<1$ implies $0<\eta<0.5$.

## Revision cards

- Q: What does a gradient describe? A: Local first-order change in a scalar objective with respect to its parameters.
- Q: What is the update rule? A: Subtract learning rate times gradient from current parameters.
- Q: Does zero gradient imply global optimality? A: Not generally.
- Q: Why use a validation set? A: To evaluate model choices without using the final test set for tuning.

## Further learning and sources

- Google Machine Learning Crash Course: https://developers.google.com/machine-learning/crash-course/ — practical ML and gradient-based learning; course page checked 2026-11-27.
- Stanford CS229: https://cs229.stanford.edu/ — formal ML course context; course page checked 2026-11-27.
- 3Blue1Brown neural networks: https://www.3blue1brown.com/topics/neural-networks — visual intuition and backpropagation; resource page checked 2026-11-27. Select and verify individual video embeds before publication.
- The scalar example, recurrence and numerical exercises above are original derivations. No third-party media is bundled.

## Review status

Numerical table and scalar Python example independently checked by script; library snippet and proposed interactive lab not executed. Full technical editorial review and source-specific video selection remain pending.
