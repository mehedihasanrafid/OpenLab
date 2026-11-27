# Quantization and Model Memory

**Track:** [[../Tracks/AI-07-Generative-AI-and-LLMs]]  
**Lesson:** AI-07-L14 · Original study note · Draft; independent review pending.  
**Prerequisites:** AI-01 numerical stability; AI-07-L07 cache.

## 1. Objectives
- Explain the concept and its assumptions.
- Reproduce the worked numerical or state-transition example.
- Implement the reference algorithm and diagnose its limitations.

## 2. Theory and mathematical foundations
Quantization represents values using a smaller set of discrete codes. It can reduce weight memory and, with compatible kernels, improve inference efficiency. It introduces representation error. Quantization schemes vary by tensor grouping, scale, zero point, codebook and runtime format.

For this symmetric signed teaching scheme with b bits, use qmax=2^(b-1)-1, scale s=max(abs(x))/qmax for nonzero tensor, integer q=clip(round(x/s),-qmax,qmax), reconstructed xhat=s*q. For all-zero input use scale 1 and codes zero. This intentionally leaves the extra most-negative signed code unused. Use nearest-even rounding in the reference code. Ideal packed weight storage for P values is P*b/8 bytes, excluding metadata and other memory.

### Worked example
At b=4, qmax=7. Tensor [-7,-2.4,0,3.6,7] has s=1. Codes [-7,-2,0,4,7], reconstruction identical to codes, signed errors [0,0.4,0,0.4,0]. Mean squared error = (0.16+0.16)/5=0.064. At 7B parameters and 4 bits ideal storage is 3.5 GB decimal, approximately 3.26 GiB. Actual files include scales, metadata and format-specific overhead.

### Engineering trade-offs
Outliers increase per-tensor scale and can reduce resolution for small values. Group-wise scales may improve error while adding overhead. Weight quantization, activation quantization and cache quantization are separate choices. Evaluate downstream model quality and measured latency instead of assuming every lower-bit format is faster.

## 3. Reference implementation (Python 3, standard library)
The following is deliberately small and deterministic where appropriate. It is a teaching implementation, not a production engine.

```python
import math

def quantize(x,b):
    if not x or b not in (4,8) or any(not math.isfinite(v) for v in x):
        raise ValueError('invalid input')
    m=max(abs(v) for v in x); qmax=2**(b-1)-1
    s=m/qmax if m else 1.
    q=[max(-qmax,min(qmax,round(v/s))) for v in x]
    return s,q,[s*v for v in q]

x=[-7,-2.4,0,3.6,7]
s,q,y=quantize(x,4)
assert s==1 and q==[-7,-2,0,4,7]
assert math.isclose(sum((a-b)**2 for a,b in zip(x,y))/len(x),.064)
assert quantize([0,0],4)==(1.,[0,0],[0.,0.])
assert 7_000_000_000*4//8==3_500_000_000
print('scale',s,'codes',q,'reconstruction',y)
```

## 4. Interactive lab contract
Editable tensor, bit width and optional outlier; plot original versus reconstruction and error histogram, with exact scale/code table. Show ideal packing separately from overhead.

Use the shared OpenLab lab shell. Validate input before computation; show exact intermediate values; support reset and step-through when applicable; provide a textual equivalent for the diagram. Export the input configuration, execution mode, numeric results and engine version. Default examples should be reproducible.

## 5. Common mistakes and limitations
This is not GGUF, GPTQ, AWQ or NF4 implementation. Real hardware support and model compatibility require verification. A memory estimate cannot guarantee inference will run.

## 6. Practice and revision
**Question:** Why might a single extreme value hurt smaller values?

**Answer:** It sets a large shared scale, making the quantization grid coarser for all entries.

**Coding exercise:** extend the reference fixture with a boundary case, write its expected result independently, then run an assertion. Explain the difference between a mathematical expectation and measured runtime behavior.

**Revision:** reproduce the worked example without looking, describe the assumptions and identify what the lab does not simulate.

## 7. Further reading and review
- Primary or implementation reference: https://huggingface.co/docs/transformers/main/en/quantization/overview
- Parent curriculum and additional resources: [[../Tracks/AI-07-Generative-AI-and-LLMs]].
- Individual video links/embeds and reuse rights remain to be checked before publication.
- Original educational explanation; no external model inference or downloads performed.
- Python reference assertions: PASS in local standard-library environment. Output:

```text
scale 1.0 codes [-7, -2, 0, 4, 7] reconstruction [-7.0, -2.0, 0.0, 4.0, 7.0]
```
- Browser implementation and independent technical review: NOT TESTED.
