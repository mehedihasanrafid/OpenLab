---
id: AI-04-L07
trackId: AI-04
reviewState: draft
level: intermediate
labIds: [AI-04-L07-LAB]
---
# SGD, momentum and Adam

## Learning objectives
- Explain the mathematical operation and its assumptions in plain language.
- Reproduce the worked example and inspect the intermediate values.
- Recognize the implementation failure modes and connect the operation to a real model.

## Prerequisites
AI-01 vector and calculus foundations; AI-03 model training and validation. See the prerequisite list for AI-04-L07 in [[../Tracks/AI-04-Deep-Learning]].

## Theory, intuition and worked example
Gradient descent follows the negative gradient, the direction of steepest local decrease under Euclidean geometry. SGD estimates the gradient from a sample or mini-batch; a full-batch method uses the entire training objective.
$$\theta_{t+1}=\theta_t-\eta g_t.$$
A momentum convention is $v_t=\beta v_{t-1}+g_t$, $\theta_{t+1}=\theta_t-\eta v_t$. Other conventions scale the gradient by $(1-\beta)$; they are not interchangeable at fixed learning rates.

Adam tracks moving first and second moments:
$$m_t=\beta_1m_{t-1}+(1-\beta_1)g_t,\quad v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^2.$$
$$\hat m_t=m_t/(1-\beta_1^t),\quad\hat v_t=v_t/(1-\beta_2^t),\quad\theta_{t+1}=\theta_t-\eta\hat m_t/(\sqrt{\hat v_t}+\epsilon).$$
Operations are elementwise; initialize moments to zero and use t=1 at the first update. RMSProp tracks squared gradients without Adam's first-moment estimator in its basic form.

For $f(x,y)=x^2+5y^2$ at (2,1), the gradient is (4,10). With rate .1, SGD reaches (1.6,0), reducing f from 9 to 2.56. On $f(x)=5x^2$, each update multiplies x by $(1-10\eta)$. Convergence from nonzero x requires $0<\eta<0.2$; at 0.2 it oscillates without shrinking. This is a special quadratic result, not a general neural-network guarantee.

## Reference implementation (Python)
```python
import numpy as np
p=np.array([2.,1.]); g=np.array([4.,10.]); lr=.1
q=p-lr*g
assert np.allclose(q,[1.6,0])
assert np.isclose(q[0]**2+5*q[1]**2,2.56)
b1,b2=.9,.999
m=(1-b1)*g; v=(1-b2)*g*g
adam=p-lr*(m/(1-b1))/(np.sqrt(v/(1-b2))+1e-8)
assert np.allclose(adam,[1.9,.9])
print(q,adam)
```

## Interactive laboratory contract
Contour map with matched start, loss, gradient and optimizer state. Plot trajectories and loss versus update count. Show each moment and rate; reset all state on changing configuration.
The default example is the worked example above. Inputs must be finite and shape-checked. Provide step/back/reset, text equivalent of current operation, explicit error states and known-answer assertions matching the reference implementation. No canned traces for edited inputs.

## Engineering applications and limitations
Compare matched model/data splits and a reasonable tuning budget; optimizer-dependent weight decay and adaptive scaling complicate comparisons.

## Practice with solution
For f(x)=5x² and rate .15, update factor is -.5. Explain why momentum and Adam are not universally better.

## Interview and revision
- Explain the operation without relying on an animation, then derive its key equation.
- Identify which quantities are parameters, inputs, intermediate values or outputs.
- Explain a case where the simplified example no longer represents a realistic model.
- Flashcard: What is the principal mathematical operation? Answer: the definition and equations in the theory section.
- Flashcard: How is correctness established? Answer: trace the numerical example and compare to independent reference values.

## References and further study
- https://www.d2l.ai/ — supplementary source; original worked example and explanation authored for OpenLab. Source landing page checked 2026-11-27; video availability and redistribution terms not verified.
- https://docs.pytorch.org/tutorials/beginner/introyt/trainingyt.html — native Python engineering reference, not a browser dependency.

## Review status
- Python example assertions: executed locally (see archive verification).
- Independent mathematical and editorial review: pending.
- Browser implementation and accessibility: NOT TESTED.
