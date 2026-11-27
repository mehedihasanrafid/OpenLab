---
id: AI-04-L06
trackId: AI-04
reviewState: draft
level: intermediate
labIds: [AI-04-L06-LAB]
---
# Backpropagation and gradient accumulation

## Learning objectives
- Explain the mathematical operation and its assumptions in plain language.
- Reproduce the worked example and inspect the intermediate values.
- Recognize the implementation failure modes and connect the operation to a real model.

## Prerequisites
AI-01 vector and calculus foundations; AI-03 model training and validation. See the prerequisite list for AI-04-L06 in [[../Tracks/AI-04-Deep-Learning]].

## Theory, intuition and worked example
Backpropagation evaluates derivatives of a scalar objective with respect to parameters by applying the chain rule in reverse topological order. It is not the optimizer: it computes gradients; an optimizer uses them to change parameters.

Consider $z=wx+b$, $e=z-y$, and $L=e^2/2$. Local derivatives are $\partial L/\partial e=e$, $\partial e/\partial z=1$, $\partial z/\partial w=x$, $\partial z/\partial b=1$. Multiplying along paths gives
$$\frac{\partial L}{\partial w}=ex,\qquad\frac{\partial L}{\partial b}=e.$$
For $x=2,w=3,b=1,y=5$: $z=7,e=2,L=2$. The gradients are 4 and 2. One simultaneous SGD update at $\eta=0.1$ yields $w'=2.6,b'=0.8$, so $z'=6,L'=0.5$. This example decreases the loss; an arbitrary step size need not.

When a node has multiple outgoing paths, its adjoint is a sum. For $f(x)=x^2+x$, at x=3, the product contributes 3 through each input edge and the addition contributes 1, so the derivative is 7. Reverse traversal must add rather than overwrite these contributions.

For a dense layer $Z=XW^T+b$ with batch size B, upstream gradient $G$ has shape [B,out]. Then $dW=G^TX$, $db=\sum_{n=1}^B G_n$, and $dX=GW$. If the objective is a mean, its scaling must already be represented in G. Do not divide by batch size a second time.

## Reference implementation (Python)
```python
import math
x,w,b,y = 2.,3.,1.,5.
def loss(w,b): return (w*x+b-y)**2/2
e = w*x+b-y
dw,db = e*x,e
h=1e-5
assert abs(dw-(loss(w+h,b)-loss(w-h,b))/(2*h))<1e-8
assert abs(db-(loss(w,b+h)-loss(w,b-h))/(2*h))<1e-8
assert abs(loss(w-.1*dw,b-.1*db)-.5)<1e-12
f=lambda x:x*x+x
assert abs((f(3+h)-f(3-h))/(2*h)-7)<1e-8
print(dw,db)
```

## Interactive laboratory contract
Draw a DAG with forward values and reverse adjoints. A separate Update button applies all gradients simultaneously. Step over fan-out and expose accumulated contributions. Finite-difference checking is optional and skips nondifferentiable points.
The default example is the worked example above. Inputs must be finite and shape-checked. Provide step/back/reset, text equivalent of current operation, explicit error states and known-answer assertions matching the reference implementation. No canned traces for edited inputs.

## Engineering applications and limitations
In native PyTorch, gradients typically accumulate unless cleared; compare zeroing gradients, backward, and optimizer step. Do not assume browser support for native PyTorch.

## Practice with solution
For x=1,w=2,b=0,y=0 compute L,dw,db (2,2,2). Why must gradients use old parameters? Because they describe the same forward pass.

## Interview and revision
- Explain the operation without relying on an animation, then derive its key equation.
- Identify which quantities are parameters, inputs, intermediate values or outputs.
- Explain a case where the simplified example no longer represents a realistic model.
- Flashcard: What is the principal mathematical operation? Answer: the definition and equations in the theory section.
- Flashcard: How is correctness established? Answer: trace the numerical example and compare to independent reference values.

## References and further study
- https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial — supplementary source; original worked example and explanation authored for OpenLab. Source landing page checked 2026-11-27; video availability and redistribution terms not verified.
- https://docs.pytorch.org/tutorials/beginner/introyt/trainingyt.html — native Python engineering reference, not a browser dependency.

## Review status
- Python example assertions: executed locally (see archive verification).
- Independent mathematical and editorial review: pending.
- Browser implementation and accessibility: NOT TESTED.
