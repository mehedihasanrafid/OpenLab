# Embeddings and Vector Retrieval

**Track:** [[../Tracks/AI-07-Generative-AI-and-LLMs]]  
**Lesson:** AI-07-L09 · Original study note · Draft; independent review pending.  
**Prerequisites:** AI-01 vector geometry, AI-05 retrieval.

## 1. Objectives
- Explain the concept and its assumptions.
- Reproduce the worked numerical or state-transition example.
- Implement the reference algorithm and diagnose its limitations.

## 2. Theory and mathematical foundations
An embedding maps an object to a vector. Learned text embeddings can encode aspects of semantic relatedness, but the numeric dimensions do not necessarily correspond to interpretable concepts. A vector index retrieves candidates by a specified similarity or distance metric. It does not establish truth.

For nonzero vectors $q,d$ of equal dimension,
$$s(q,d)=\frac{q^Td}{\|q\|_2\|d\|_2}.$$
If both are unit normalized, cosine equals dot product and squared Euclidean distance equals $2-2s$. Rankings are equivalent in that restricted case. Zero vectors have undefined cosine. Query and document embeddings should use compatible model revision, dimensions and task preprocessing.

### Worked example
Query q=(1,1), document A=(2,2), B=(1,0), C=(-1,-1). Cosines are 1, 1/sqrt(2), -1. Ranking A,B,C follows alignment. Dot product is 4,1,-2 in this case but not necessarily the same ranking. For q=(1,0), A=(1,0), B=(2,2), cosine favors A while dot product favors B.

### Search algorithm
Exact retrieval computes a score for each of N vectors of dimension d (O(Nd)), then sorts (O(N log N) for full ranking). An approximate index trades search accuracy, latency and memory; evaluate recall against exact results. Store the model revision and metric with the index; re-embed after incompatible changes.

## 3. Reference implementation (Python 3, standard library)
The following is deliberately small and deterministic where appropriate. It is a teaching implementation, not a production engine.

```python
import math

def cosine(a,b):
    if not a or len(a)!=len(b) or any(not math.isfinite(x) for x in a+b):
        raise ValueError('invalid vectors')
    na=math.hypot(*a); nb=math.hypot(*b)
    if not na or not nb: raise ValueError('zero vector')
    return sum((x/na)*(y/nb) for x,y in zip(a,b))

q=[1.,1.]; docs={'A':[2.,2.],'B':[1.,0.],'C':[-1.,-1.]}
rank=sorted(((i,cosine(q,v)) for i,v in docs.items()),key=lambda p:(-p[1],p[0]))
assert [i for i,_ in rank]==['A','B','C']
assert math.isclose(rank[1][1],1/math.sqrt(2))
assert math.isclose(rank[2][1],-1)
try: cosine([0.,0.],q)
except ValueError: pass
else: raise AssertionError('zero vector accepted')
print(rank)
```

## 4. Interactive lab contract
Display query and document vectors in 2D, editable coordinates, cosine/dot score tables and a rank slider. Use toy-vector label. Optional real embeddings require a revision-pinned adapter.

Use the shared OpenLab lab shell. Validate input before computation; show exact intermediate values; support reset and step-through when applicable; provide a textual equivalent for the diagram. Export the input configuration, execution mode, numeric results and engine version. Default examples should be reproducible.

## 5. Common mistakes and limitations
Similarity is not calibrated probability. Dimensionality reduction can distort neighborhoods; multilingual retrieval quality must be evaluated.

## 6. Practice and revision
**Question:** Why can raw dot product prefer a less aligned vector?

**Answer:** Its magnitude increases the score; cosine removes magnitude for nonzero vectors.

**Coding exercise:** extend the reference fixture with a boundary case, write its expected result independently, then run an assertion. Explain the difference between a mathematical expectation and measured runtime behavior.

**Revision:** reproduce the worked example without looking, describe the assumptions and identify what the lab does not simulate.

## 7. Further reading and review
- Primary or implementation reference: https://huggingface.co/docs/transformers.js/main/en/api/pipelines
- Parent curriculum and additional resources: [[../Tracks/AI-07-Generative-AI-and-LLMs]].
- Individual video links/embeds and reuse rights remain to be checked before publication.
- Original educational explanation; no external model inference or downloads performed.
- Python reference assertions: PASS in local standard-library environment. Output:

```text
[('A', 0.9999999999999998), ('B', 0.7071067811865475), ('C', -0.9999999999999998)]
```
- Browser implementation and independent technical review: NOT TESTED.
