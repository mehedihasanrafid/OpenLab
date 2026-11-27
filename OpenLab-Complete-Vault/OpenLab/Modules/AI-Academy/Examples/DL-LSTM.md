---
id: AI-04-L16
trackId: AI-04
reviewState: draft
level: intermediate
labIds: [AI-04-L16-LAB]
---
# LSTM and GRU memory mechanisms

## Learning objectives
- Explain the mathematical operation and its assumptions in plain language.
- Reproduce the worked example and inspect the intermediate values.
- Recognize the implementation failure modes and connect the operation to a real model.

## Prerequisites
AI-01 vector and calculus foundations; AI-03 model training and validation. See the prerequisite list for AI-04-L16 in [[../Tracks/AI-04-Deep-Learning]].

## Theory, intuition and worked example
A recurrent model processes a sequence with shared parameters across time. Long short-term memory (LSTM) adds a cell state and gates that control how prior information and new candidates contribute. The gates are differentiable functions learned from data; manually overriding them is a teaching mode.

For input $x_t$ and prior hidden state $h_{t-1}$, concatenate $u=[h_{t-1};x_t]$. A standard LSTM without peepholes computes:
$$f_t=\sigma(W_f u+b_f),\quad i_t=\sigma(W_i u+b_i),\quad o_t=\sigma(W_o u+b_o),\quad g_t=\tanh(W_g u+b_g).$$
$$c_t=f_t\odot c_{t-1}+i_t\odot g_t,\qquad h_t=o_t\odot\tanh(c_t).$$
All gates and states have hidden-width dimension. For f=.5, i=.5, g=.8, o=.5, cprev=1, the updated cell is .5+.4=.9 and hidden value is .5 tanh(.9)≈.35815. Holding gate values fixed, the direct cell-to-cell derivative is f; total derivatives also include dependencies through hidden states and gates.

A GRU combines memory and hidden state. One common convention is $h_t=(1-z_t)\odot n_t+z_t\odot h_{t-1}$, with reset gate affecting the candidate calculation. Some libraries and expositions use different update or reset placement. State the precise convention, rather than copying weights across incompatible formulations.

LSTMs can ease gradient propagation but do not guarantee long-term memory. Padding, masking and sequence lengths affect what timesteps should be processed. A bidirectional recurrent model is inappropriate for causal forecasting if it has access to future observations.

## Reference implementation (Python)
```python
import math
f,i,g,o,cprev=.5,.5,.8,.5,1.
c=f*cprev+i*g; h=o*math.tanh(c)
assert abs(c-.9)<1e-12
assert abs(h-.3581489351)<1e-9
z,n,hprev=.25,.8,.4
assert abs((1-z)*n+z*hprev-.7)<1e-12
print(c,h)
```

## Interactive laboratory contract
Gate diagram with distinct cell and hidden paths; sequence timeline shows each step and shared parameter labels. Gate override mode must be labelled educational. Computed mode exposes weight matrices and activations.
The default example is the worked example above. Inputs must be finite and shape-checked. Provide step/back/reset, text equivalent of current operation, explicit error states and known-answer assertions matching the reference implementation. No canned traces for edited inputs.

## Engineering applications and limitations
Use recurrent models for sequence baselines; compare causal evaluation and attention architectures. Check framework gate order before porting weights.

## Practice with solution
If f=1,i=0 in an idealized override, c stays unchanged. If o=0, h=0 but c may persist. Why are exact 0/1 only limiting sigmoid values?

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
