# Sampling Strategies: Temperature, Top-k and Top-p

**Track:** [[../Tracks/AI-07-Generative-AI-and-LLMs]]  
**Lesson:** AI-07-L08 · Original study note · Draft; independent review pending.  
**Prerequisites:** AI-01 probability and exponentials; AI-07-L07 decoding.

## 1. Objectives
- Explain the concept and its assumptions.
- Reproduce the worked numerical or state-transition example.
- Implement the reference algorithm and diagnose its limitations.

## 2. Theory and mathematical foundations
A language model outputs logits $z_i$ for candidate next tokens. Logits are unnormalized scores, not probabilities. A decoding strategy transforms those scores into a choice. Greedy decoding chooses a maximum; sampling draws from a probability distribution. Neither changes the trained weights.

For $T>0$, stable softmax is
$$p_i=\frac{\exp((z_i-m)/T)}{\sum_j\exp((z_j-m)/T)},\quad m=\max_j z_j.$$
Subtracting the maximum avoids exponential overflow and does not change the ratios. Lower temperature sharpens nonuniform distributions; higher temperature flattens them. A zero-temperature control should select greedy mode rather than divide by zero. Top-k keeps the k highest scores. Top-p keeps the smallest descending prefix whose cumulative probability reaches p; include the crossing token. Normalize again after filtering. This lesson applies top-k before top-p, but libraries may order processors differently.

### Worked example
Take logits $[\ln 6,\ln 3,\ln 1]$, at T=1. The weights are proportional to [6,3,1], yielding [0.6,0.3,0.1]. At p=0.8 retain the first two, cumulative mass 0.9; the renormalized probabilities are [2/3,1/3,0]. At T=2 the weights become [sqrt(6),sqrt(3),1], so the most likely category loses probability relative to T=1. Sampling from the remaining categories may still choose a lower-ranked token.

### Algorithm and complexity
Softmax is O(V) in vocabulary size V. A full sorting implementation for nucleus selection is O(V log V); partial selection can improve some cases. Each generation step repeats selection after new logits are computed. The cost of model inference is not included in sampling complexity.

## 3. Reference implementation (Python 3, standard library)
The following is deliberately small and deterministic where appropriate. It is a teaching implementation, not a production engine.

```python
import math, random

def distribution(logits, T=1., k=None, p=1.):
    if not logits or any(not math.isfinite(x) for x in logits):
        raise ValueError('invalid logits')
    if not math.isfinite(T) or T <= 0 or not 0 < p <= 1:
        raise ValueError('invalid T or p')
    if k is not None and not 1 <= k <= len(logits):
        raise ValueError('invalid k')
    m=max(logits)
    weights=[math.exp((x-m)/T) for x in logits]
    order=sorted(range(len(weights)), key=lambda i:(-weights[i],i))
    if k is not None: order=order[:k]
    total=sum(weights[i] for i in order)
    kept=[]; mass=0.
    for i in order:
        kept.append(i); mass+=weights[i]/total
        if mass>=p: break
    denom=sum(weights[i] for i in kept)
    return [weights[i]/denom if i in kept else 0. for i in range(len(logits))]

z=[math.log(6),math.log(3),0.]
probs=distribution(z,p=.8)
assert all(math.isclose(a,b,abs_tol=1e-12) for a,b in zip(probs,[2/3,1/3,0]))
assert distribution([10000,10000])==[.5,.5]
assert distribution(z,k=1)==[1.,0.,0.]
print('retained probabilities:',probs)
print('seeded draws:',random.Random(7).choices(range(3),weights=probs,k=5))
```

## 4. Interactive lab contract
Change T, k and p; render original versus retained distributions and cumulative mass. Step through selection and highlight the sampled token using a declared seed. Display zero-temperature as greedy.

Use the shared OpenLab lab shell. Validate input before computation; show exact intermediate values; support reset and step-through when applicable; provide a textual equivalent for the diagram. Export the input configuration, execution mode, numeric results and engine version. Default examples should be reproducible.

## 5. Common mistakes and limitations
Do not equate higher temperature with higher factual accuracy. A fixed seed only promises repeatability for a fixed runtime, model and algorithm. Truncation can remove rare correct tokens.

## 6. Practice and revision
**Question:** What happens when p=0.5 for [0.6,0.3,0.1]?

**Answer:** Only the first token remains; renormalized probability is 1.

**Coding exercise:** extend the reference fixture with a boundary case, write its expected result independently, then run an assertion. Explain the difference between a mathematical expectation and measured runtime behavior.

**Revision:** reproduce the worked example without looking, describe the assumptions and identify what the lab does not simulate.

## 7. Further reading and review
- Primary or implementation reference: https://huggingface.co/docs/transformers/main_classes/text_generation
- Parent curriculum and additional resources: [[../Tracks/AI-07-Generative-AI-and-LLMs]].
- Individual video links/embeds and reuse rights remain to be checked before publication.
- Original educational explanation; no external model inference or downloads performed.
- Python reference assertions: PASS in local standard-library environment. Output:

```text
retained probabilities: [0.6666666666666666, 0.3333333333333334, 0.0]
seeded draws: [0, 0, 0, 0, 0]
```
- Browser implementation and independent technical review: NOT TESTED.
