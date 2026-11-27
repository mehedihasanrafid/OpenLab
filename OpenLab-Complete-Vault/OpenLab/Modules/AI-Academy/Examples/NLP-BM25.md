# BM25 lexical retrieval

**Lesson:** AI-05-L16. **Status:** Draft. **Prerequisites:** TF-IDF and probability/logarithms.

## Objectives
Explain term saturation, document length normalization and ranking. Compute a tiny BM25 example and distinguish retrieval relevance from factual truth.

## Theory
BM25 is a family of ranking functions. Use this common nonnegative-IDF variant with distinct query terms, term frequency $f(t,d)$, document length $|d|$, corpus mean length $avgdl$, and $df(t)$:

$$idf(t)=\ln\left(1+\frac{N-df(t)+0.5}{df(t)+0.5}\right)$$

$$score(d,q)=\sum_{t\in unique(q)}idf(t)\frac{f(t,d)(k_1+1)}{f(t,d)+k_1(1-b+b|d|/avgdl)}.$$

Here $k_1>0$ and $0\leq b\leq1$. Repetition increases contribution with diminishing returns; larger b strengthens length normalization. This is not a probability. Other implementations differ in IDF, query weighting and normalization; record the selected variant.

## Worked example
D1 `cat`, D2 `dog`. N=2, avgdl=1, df(cat)=1, k1=1.2, b=.75. IDF=ln(2). For D1, TF factor is (2.2)/(2.2)=1, so score=ln(2)≈0.693147. D2 has no query term and scores 0. Tie handling is deterministic by document ID. An empty corpus or average length zero is invalid under this contract.

## Python reference
```python
from collections import Counter
from math import log1p, isclose

def bm25(docs, query, k1=1.2, b=.75):
    if not docs or not k1>0 or not 0<=b<=1:
        raise ValueError('invalid configuration')
    tokens = [d.split() for d in docs]
    avg = sum(map(len,tokens))/len(tokens)
    if avg == 0: raise ValueError('empty corpus')
    counts = [Counter(t) for t in tokens]
    scores = []
    for ts,c in zip(tokens,counts):
        score=0.
        for t in sorted(set(query.split())):
            df=sum(t in x for x in counts)
            f=c[t]
            idf=log1p((len(docs)-df+.5)/(df+.5))
            score+=idf*f*(k1+1)/(f+k1*(1-b+b*len(ts)/avg)) if f else 0
        scores.append(score)
    return sorted(enumerate(scores), key=lambda x:(-x[1],x[0]))
result=bm25(['cat','dog'],'cat')
assert result[0][0]==0 and isclose(result[0][1],log1p(1))
assert result[1]==(1,0.)
assert bm25(['cat','dog'],'unknown')==[(0,0.),(1,0.)]
print(result)
```
This direct loop is suitable for tiny corpora. A production lexical search system uses inverted postings, cached document lengths and efficient top-k selection. Tokenization must be shared between queries and documents.

## Retrieval evaluation
Recall@k is the fraction of relevant documents appearing among the first k results. Reciprocal rank is 1/rank of the first relevant result, or zero if none appears. Mean reciprocal rank averages across queries. For graded relevance use nDCG with a documented gain and discount convention. If a query has no labelled relevant items, define the evaluation policy explicitly.

## Lab design
Import a small local corpus; display postings, length statistics and per-term score contributions. Adjust k1 and b with sliders. Compare lexical scores to cosine over fixed toy or genuine model embeddings; label the mode. Show matched terms and source text, not fabricated answers. Export rankings and relevance judgements.

## Applications and limitations
Useful in document search and RAG retrieval. Lexical ranking may miss synonyms or translations. Dense retrieval can complement it but is not guaranteed to be better. Retrieval scores do not measure answer truth; evaluate retrieval and generation separately. Do not send private local documents to a third-party API without an explicit user choice.

## Exercises and answers
1. What does b=0 remove? **Answer:** document length normalization.
2. What if a query matches no term? **Answer:** scores zero in this variant; surface no-match status.
3. Relevant docs at ranks 2 and 5, k=3, two relevant docs total. **Answer:** recall@3=.5, reciprocal rank=.5.

## References
- Jurafsky and Martin, Speech and Language Processing: https://web.stanford.edu/~jurafsky/slp3/

Python example tested locally. Independent review pending.
