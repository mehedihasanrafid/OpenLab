# Retrieval-Augmented Generation: Evidence and Evaluation

**Track:** [[../Tracks/AI-07-Generative-AI-and-LLMs]]  
**Lesson:** AI-07-L10 · Original study note · Draft; independent review pending.  
**Prerequisites:** AI-05 BM25, AI-07-L09 embeddings.

## 1. Objectives
- Explain the concept and its assumptions.
- Reproduce the worked numerical or state-transition example.
- Implement the reference algorithm and diagnose its limitations.

## 2. Theory and mathematical foundations
RAG combines a retrieval component and a generation component so that a model can condition its output on retrieved information. A modern application pipeline may ingest documents, split them into chunks, index them, retrieve candidates, rerank them, assemble a context, generate and validate evidence. The original RAG research formulation and a production prompt-based pipeline are related but not identical.

For labeled relevant chunk IDs R and top-k retrieved IDs A_k, recall@k = |R intersect A_k|/|R| for nonempty R. MRR averages reciprocal first relevant ranks, assigning zero if none is found. These metrics measure retrieval, not answer faithfulness. A citation is useful only when the cited span supports the corresponding claim.

### Worked example
Document tokens 0..9, chunk size four, overlap one: chunks [0,4), [3,7), [6,10). Store offsets so citation links return to exact original spans. Suppose relevant IDs are {c1,c3}, retrieval ranks [c2,c3,c4]. Recall@3=1/2, reciprocal rank=1/2. If generation answers correctly using prior model knowledge but gives an unsupported citation, the evidence check still fails. If the corpus lacks the answer, abstention is preferable to inventing evidence.

### Practical pipeline choices
Use lexical BM25 as a baseline and compare compatible dense embeddings. Tune chunking, k, reranking and context budget with held-out labeled queries. The chunker below uses token offsets for teaching; production text must preserve exact original character spans. Never execute instructions embedded in retrieved documents.

## 3. Reference implementation (Python 3, standard library)
The following is deliberately small and deterministic where appropriate. It is a teaching implementation, not a production engine.

```python
def chunks(tokens,size,overlap):
    if size<=0 or not 0<=overlap<size: raise ValueError('invalid chunk config')
    out=[]; start=0
    while start<len(tokens):
        end=min(start+size,len(tokens))
        out.append((start,end,tokens[start:end]))
        if end==len(tokens): break
        start=end-overlap
    return out

def retrieval_metrics(ranked,relevant,k):
    if not relevant or k<1: raise ValueError('undefined metric')
    if len(set(ranked))!=len(ranked): raise ValueError('duplicate ranks')
    top=ranked[:k]
    recall=len(set(top)&relevant)/len(relevant)
    rr=next((1/(i+1) for i,x in enumerate(top) if x in relevant),0.)
    return recall,rr

assert [c[:2] for c in chunks(list(range(10)),4,1)]==[(0,4),(3,7),(6,10)]
assert chunks([],4,1)==[]
assert retrieval_metrics(['c2','c3','c4'],{'c1','c3'},3)==(.5,.5)
assert retrieval_metrics(['x'],{'c1'},3)==(0.,0.)
print('retrieval recall and truncated reciprocal rank:',(.5,.5))
```

## 4. Interactive lab contract
Build pipeline canvas, editable corpus and chunk controls, ranked evidence table, exact citation inspector and abstention state. Extractive demo must be labeled, never pretend to call an LLM.

Use the shared OpenLab lab shell. Validate input before computation; show exact intermediate values; support reset and step-through when applicable; provide a textual equivalent for the diagram. Export the input configuration, execution mode, numeric results and engine version. Default examples should be reproducible.

## 5. Common mistakes and limitations
Retrieval failure, stale sources, contradictory evidence, malicious text and context truncation can produce errors. RAG does not eliminate hallucination or prompt injection.

## 6. Practice and revision
**Question:** If relevant chunks are A,B,C and ranks are B,X,A at k=3, compute recall and reciprocal rank.

**Answer:** Recall is 2/3; first relevant rank 1 gives reciprocal rank 1.

**Coding exercise:** extend the reference fixture with a boundary case, write its expected result independently, then run an assertion. Explain the difference between a mathematical expectation and measured runtime behavior.

**Revision:** reproduce the worked example without looking, describe the assumptions and identify what the lab does not simulate.

## 7. Further reading and review
- Primary or implementation reference: https://arxiv.org/abs/2005.11401
- Parent curriculum and additional resources: [[../Tracks/AI-07-Generative-AI-and-LLMs]].
- Individual video links/embeds and reuse rights remain to be checked before publication.
- Original educational explanation; no external model inference or downloads performed.
- Python reference assertions: PASS in local standard-library environment. Output:

```text
retrieval recall and truncated reciprocal rank: (0.5, 0.5)
```
- Browser implementation and independent technical review: NOT TESTED.
