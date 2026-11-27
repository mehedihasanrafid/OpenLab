---
id: AI-04-L12
trackId: AI-04
reviewState: draft
level: intermediate
labIds: [AI-04-L12-LAB]
---
# Convolutional neural networks: kernels and feature maps

## Learning objectives
- Explain the mathematical operation and its assumptions in plain language.
- Reproduce the worked example and inspect the intermediate values.
- Recognize the implementation failure modes and connect the operation to a real model.

## Prerequisites
AI-01 vector and calculus foundations; AI-03 model training and validation. See the prerequisite list for AI-04-L12 in [[../Tracks/AI-04-Deep-Learning]].

## Theory, intuition and worked example
A convolutional layer applies the same learned kernel across spatial positions. Typical deep learning libraries implement cross-correlation (no kernel reversal), though the operation is commonly called convolution. Weight sharing makes the parameter count independent of spatial input size.

For a single input/output channel, with zero padding P, stride S and dilation D,
$$Y_{ij}=b+\sum_{u,v}K_{uv}X_{iS+uD-P,jS+vD-P}.$$
Outside the image, define X=0. Multiple input channels contribute a sum over channels. Each output channel has its own kernel bank and optional bias.
$$H_{out}=\left\lfloor\frac{H+2P-D(K_h-1)-1}{S}\right\rfloor+1.$$
Width follows the analogous equation. Nonpositive outputs indicate invalid settings. For 3 input channels, 16 output channels, a 3×3 kernel, and biases, parameter count is $16(3\cdot9+1)=448$ (no groups).

Example: image rows [1,2,3], [4,5,6], [7,8,9]; kernel rows [1,0], [0,-1]. Valid stride 1 gives four positions. Top-left = 1-5=-4, top-right=2-6=-4, bottom-left=4-8=-4, bottom-right=5-9=-4. The output is a 2×2 map of -4 values. The sign is meaningful and must not be removed silently.

Translation equivariance is approximate when boundaries, strides or pooling change the sampling pattern. A feature map is not necessarily a human-interpretable feature. Learned filters may differ substantially from hand-designed edge filters.

## Reference implementation (Python)
```python
import numpy as np
x=np.arange(1,10).reshape(3,3)
k=np.array([[1,0],[0,-1]])
y=np.array([[np.sum(x[i:i+2,j:j+2]*k) for j in range(2)] for i in range(2)])
assert np.array_equal(y,np.full((2,2),-4))
assert 16*(3*3*3+1)==448
print(y)
```

## Interactive laboratory contract
Interactive pixel matrix, editable kernel, step-by-step patch highlight, product table and resulting feature map. Select stride/padding/dilation and show output dimensions before execution; provide negative-value legend.
The default example is the worked example above. Inputs must be finite and shape-checked. Provide step/back/reset, text equivalent of current operation, explicit error states and known-answer assertions matching the reference implementation. No canned traces for edited inputs.

## Engineering applications and limitations
CV track adds image preprocessing, learned feature hierarchies, detectors and segmentation; this chapter owns the numerical convolution primitive.

## Practice with solution
For H=7, K=3, P=1, S=2, D=1 output height is 4. Explain why a 1×1 convolution can mix channels.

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
