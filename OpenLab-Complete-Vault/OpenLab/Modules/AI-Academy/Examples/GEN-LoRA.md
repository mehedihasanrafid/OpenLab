# Low-Rank Adaptation and Fine-Tuning

**Track:** [[../Tracks/AI-07-Generative-AI-and-LLMs]]  
**Lesson:** AI-07-L13 · Original study note · Draft; independent review pending.  
**Prerequisites:** AI-01 matrices, AI-04 training.

## 1. Objectives
- Explain the concept and its assumptions.
- Reproduce the worked numerical or state-transition example.
- Implement the reference algorithm and diagnose its limitations.

## 2. Theory and mathematical foundations
Fine-tuning updates model parameters to adapt behavior to a target dataset or objective. LoRA freezes a base weight matrix and learns a low-rank additive update. For a dense matrix W of shape [out,in], let A have shape [r,in] and B [out,r]. Under a common scaling convention,
$$W_{eff}=W+\frac{\alpha}{r}BA.$$
The adapter has r(in+out) parameters, compared with in*out in the original matrix, excluding bias. The update has rank at most r. Some variants use other scaling. An adapter can be merged into compatible base weights for inference, subject to format and precision constraints.

### Worked example
W has shape 4096×4096: 16,777,216 parameters. With r=8, A and B have 65,536 parameters total, 0.390625% of W's count. For a tiny example, W=[[1,0],[0,1]], A=[[2,3]], B=[[1],[-1]], alpha=1, r=1. BA=[[2,3],[-2,-3]], W_eff=[[3,3],[-2,-2]]. Applied to x=[1,2], output [9,-6].

### Engineering context
Supervised fine-tuning uses target examples; preference optimization uses preference information under its defined objective. QLoRA combines a quantized frozen base with trainable low-rank adapters. Small trainable parameter count does not imply the same fraction of training RAM: activations, gradients, optimizer state and frozen weights still occupy memory. Verify target modules, base revision, tokenizer, data rights and held-out evaluation.

## 3. Reference implementation (Python 3, standard library)
The following is deliberately small and deterministic where appropriate. It is a teaching implementation, not a production engine.

```python
def matmul(a,b):
    if not a or not b or len(a[0])!=len(b): raise ValueError('shape')
    return [[sum(x*y for x,y in zip(row,col)) for col in zip(*b)] for row in a]
W=[[1,0],[0,1]]; A=[[2,3]]; B=[[1],[-1]]
delta=matmul(B,A)
We=[[W[i][j]+delta[i][j] for j in range(2)] for i in range(2)]
assert We==[[3,3],[-2,-2]]
assert matmul(We,[[1],[2]])==[[9],[-6]]
assert 8*(4096+4096)==65536
print('adapter count:',65536,'effective weights:',We)
```

## 4. Interactive lab contract
Expose rank, matrix dimensions, alpha and editable tiny A/B. Animate BA multiplication and show base versus adapter parameter counts. Label larger configurations estimates, not trained models.

Use the shared OpenLab lab shell. Validate input before computation; show exact intermediate values; support reset and step-through when applicable; provide a textual equivalent for the diagram. Export the input configuration, execution mode, numeric results and engine version. Default examples should be reproducible.

## 5. Common mistakes and limitations
Low rank is an architectural constraint, not a universal quality guarantee. Adapters may overfit or fail to generalize. Training an actual LLM is outside the default browser lab.

## 6. Practice and revision
**Question:** How many adapter parameters for a 2048×1024 matrix at r=16?

**Answer:** 16(2048+1024)=49,152, excluding bias.

**Coding exercise:** extend the reference fixture with a boundary case, write its expected result independently, then run an assertion. Explain the difference between a mathematical expectation and measured runtime behavior.

**Revision:** reproduce the worked example without looking, describe the assumptions and identify what the lab does not simulate.

## 7. Further reading and review
- Primary or implementation reference: https://arxiv.org/abs/2106.09685
- Parent curriculum and additional resources: [[../Tracks/AI-07-Generative-AI-and-LLMs]].
- Individual video links/embeds and reuse rights remain to be checked before publication.
- Original educational explanation; no external model inference or downloads performed.
- Python reference assertions: PASS in local standard-library environment. Output:

```text
adapter count: 65536 effective weights: [[3, 3], [-2, -2]]
```
- Browser implementation and independent technical review: NOT TESTED.
