---
id: AI-04-L17
trackId: AI-04
reviewState: draft
level: intermediate
labIds: [AI-04-L17-LAB]
---
# Scaled dot-product attention

## Learning objectives
- Explain the mathematical operation and its assumptions in plain language.
- Reproduce the worked example and inspect the intermediate values.
- Recognize the implementation failure modes and connect the operation to a real model.

## Prerequisites
AI-01 vector and calculus foundations; AI-03 model training and validation. See the prerequisite list for AI-04-L17 in [[../Tracks/AI-04-Deep-Learning]].

## Theory, intuition and worked example
Attention computes a weighted combination of value vectors using query-key compatibility. It is an operation, not synonymous with a complete transformer. In self-attention, Q, K and V are projected from the same sequence; cross-attention can use different sources.

For Q:[nq,dk], K:[nk,dk], V:[nk,dv],
$$S=QK^T/\sqrt{d_k},\qquad A=\operatorname{softmax}_{keys}(S+M),\qquad O=AV.$$
A has shape [nq,nk], O has shape [nq,dv]. Each valid attention row sums to one. The factor $1/\sqrt{d_k}$ controls score scale under assumptions about independent components. For a causal mask, queries cannot attend to later key positions. Compute softmax stably by subtracting the largest valid score in each row. An all-masked row needs an explicit policy; this lab rejects it.

Example: Q=[1,0], K rows [1,0] and [0,1], V rows [2,0] and [0,4]. Scores are [1/√2,0]. Softmax yields approximately [.6697615,.3302385]. The output is [1.339523,1.320954]. If the second key is masked, the weights become [1,0] and output [2,0].

Multihead attention uses learned projections for multiple heads, computes attention independently, concatenates head outputs and projects them back into the model dimension. A standard dense self-attention score matrix grows quadratically in sequence length, although implementations can avoid materializing the whole matrix. Attention weights are not automatically faithful explanations of model predictions.

## Reference implementation (Python)
```python
import numpy as np
q=np.array([[1.,0.]])
k=np.eye(2); v=np.array([[2.,0.],[0.,4.]])
s=q@k.T/np.sqrt(2)
a=np.exp(s-s.max(axis=1,keepdims=True)); a/=a.sum(axis=1,keepdims=True)
assert np.allclose(a,[[.66976155,.33023845]])
assert np.allclose(a@v,[[1.3395231,1.3209538]])
mask=np.array([[True,False]])
sm=np.where(mask,s,-np.inf); am=np.exp(sm-sm.max(axis=1,keepdims=True)); am/=am.sum(axis=1,keepdims=True)
assert np.allclose(am@v,[[2,0]])
print(a,a@v)
```

## Interactive laboratory contract
Three Q/K/V matrices, raw score grid, scale and mask stages, normalized heatmap and output vector. Clicking a query highlights its row and weighted value contributions; mask edit must recalculate actual values.
The default example is the worked example above. Inputs must be finite and shape-checked. Provide step/back/reset, text equivalent of current operation, explicit error states and known-answer assertions matching the reference implementation. No canned traces for edited inputs.

## Engineering applications and limitations
AI-05 and AI-07 reuse this primitive for transformer-based NLP and LLM examples; this toy lab does not generate language.

## Practice with solution
For identical scores and no masks, weights are uniform. For one valid key, weight is 1. Explain why applying softmax over queries instead of keys changes the meaning.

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
