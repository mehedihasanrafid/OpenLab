---
id: AI-04-L01
trackId: AI-04
reviewState: draft
level: intermediate
labIds: [AI-04-L01-LAB]
---
# Artificial neurons and perceptrons

## Learning objectives
- Explain the mathematical operation and its assumptions in plain language.
- Reproduce the worked example and inspect the intermediate values.
- Recognize the implementation failure modes and connect the operation to a real model.

## Prerequisites
AI-01 vector and calculus foundations; AI-03 model training and validation. See the prerequisite list for AI-04-L01 in [[../Tracks/AI-04-Deep-Learning]].

## Theory, intuition and worked example
A neuron computes an affine score and optionally applies a nonlinear function. It is a mathematical abstraction, not a faithful biological neuron. A perceptron uses a threshold; a differentiable neuron is often trained by gradient methods.

For $x,w\in\mathbb R^d$,
$$z=\sum_{i=1}^d w_i x_i+b,\qquad a=f(z).$$
A positive weight increases the score as its associated input increases, all else equal. Bias shifts the decision boundary. For a step activation, $z=0$ defines a hyperplane and the classification is determined by the side of that plane.

For $x=(2,-1),w=(0.5,1),b=0.25$, the products are 1 and -1, so $z=0.25$. ReLU returns 0.25 and sigmoid returns about 0.56218. These are different interpretations of the same score. A sigmoid output is not automatically a calibrated probability.

**Why XOR fails:** if a threshold neuron with positive class at $z\geq0$ represents XOR, then $b<0$, $w_1+b\geq0$, $w_2+b\geq0$, and $w_1+w_2+b<0$. The middle inequalities imply $w_1+w_2+b\geq-b>0$, a contradiction. A hidden nonlinear layer can represent a more complex boundary.

## Reference implementation (Python)
```python
import math
x, w, b = [2, -1], [.5, 1], .25
z = sum(a*c for a,c in zip(x,w)) + b
assert z == .25
assert abs(1/(1+math.exp(-z)) - .5621765009) < 1e-9
for a,c in [(0,0),(0,1),(1,0),(1,1)]:
    assert int(a+c-1.5 >= 0) == (a & c)
print(z)
```

## Interactive laboratory contract
Neuron inspector: two input nodes connect to a summation node, edge labels show each signed product; bias enters separately. Plot the decision boundary for two-dimensional inputs, and handle w=[0,0] as a constant predictor.
The default example is the worked example above. Inputs must be finite and shape-checked. Provide step/back/reset, text equivalent of current operation, explicit error states and known-answer assertions matching the reference implementation. No canned traces for edited inputs.

## Engineering applications and limitations
Use a dense layer in a classifier, but distinguish logits, thresholded classes and calibrated probabilities.

## Practice with solution
Compute z for x=[1,3], w=[2,-1], b=0. Answer: -1, ReLU 0. Explain why changing bias shifts a nonconstant hyperplane.

## Interview and revision
- Explain the operation without relying on an animation, then derive its key equation.
- Identify which quantities are parameters, inputs, intermediate values or outputs.
- Explain a case where the simplified example no longer represents a realistic model.
- Flashcard: What is the principal mathematical operation? Answer: the definition and equations in the theory section.
- Flashcard: How is correctness established? Answer: trace the numerical example and compare to independent reference values.

## References and further study
- https://www.3blue1brown.com/lessons/neural-networks/ — supplementary source; original worked example and explanation authored for OpenLab. Source landing page checked 2026-11-27; video availability and redistribution terms not verified.
- https://docs.pytorch.org/tutorials/beginner/introyt/trainingyt.html — native Python engineering reference, not a browser dependency.

## Review status
- Python example assertions: executed locally (see archive verification).
- Independent mathematical and editorial review: pending.
- Browser implementation and accessibility: NOT TESTED.
