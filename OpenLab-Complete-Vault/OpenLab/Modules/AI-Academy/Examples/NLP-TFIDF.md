# Bag of words and TF-IDF

**Lesson:** AI-05-L06. **Status:** Draft. **Prerequisites:** tokenization, logarithms, cosine similarity.

## Objectives
Build a document-term matrix, calculate document frequency and TF-IDF, and rank documents without fitting on held-out text.

## Theory
Bag of words maps a document to counts in a fixed vocabulary, losing order. Term frequency (TF) measures occurrences (raw counts in this note). Document frequency $df(t)$ counts documents containing the term at least once. Inverse document frequency downweights terms appearing in many documents. Use the explicitly smoothed convention

$$idf(t)=1+\ln\frac{1+N}{1+df(t)},\qquad v_{d,t}=tf(d,t)idf(t).$$

This is one convention, not the only TF-IDF formula. L2-normalization is optional. For cosine scoring, divide dot product by the product of Euclidean norms. Zero vectors have no defined direction; report no lexical match rather than claiming a meaningful cosine.

## Worked example
D1 = cat cat dog; D2 = dog bird. Vocabulary order cat,dog,bird.

| Term | D1 TF | D2 TF | DF | IDF |
|---|---:|---:|---:|---:|
| cat | 2 | 0 | 1 | 1.405465 |
| dog | 1 | 1 | 2 | 1 |
| bird | 0 | 1 | 1 | 1.405465 |

D1 vector = (2.810930,1,0); D2 = (0,1,1.405465). Query `cat` is (1.405465,0,0), using the corpus IDF, so D1 cosine is approximately 0.9422 and D2 cosine is 0. A new query word cannot expand the fitted vocabulary.

## Python from scratch
```python
from collections import Counter
from math import log, sqrt, isclose

docs = ['cat cat dog', 'dog bird']
vocab = sorted(set(' '.join(docs).split()))
counts = [Counter(d.split()) for d in docs]
idf = {t: 1 + log((1+len(docs))/(1+sum(t in c for c in counts))) for t in vocab}
def transform(s):
    c = Counter(s.split())
    return [c[t]*idf[t] for t in vocab]
def cosine(a,b):
    den = sqrt(sum(x*x for x in a)*sum(y*y for y in b))
    return sum(x*y for x,y in zip(a,b))/den if den else None
q = transform('cat')
scores = [cosine(transform(d),q) for d in docs]
assert isclose(idf['dog'], 1)
assert isclose(idf['cat'], 1+log(1.5))
assert isclose(scores[0], 2*idf['cat']/sqrt(4*idf['cat']**2+1))
assert scores[1] == 0
assert cosine(transform('unknown'), q) is None
print(scores)
```
In scikit-learn, `TfidfVectorizer` combines tokenization, vocabulary fitting, weighting and optional normalization. Match its tokenizer and normalization before comparing results; the whitespace toy above is deliberately simpler. Sparse matrices avoid allocating every zero for large vocabularies.

## Lab design
Edit corpus and query. Inspect count matrix, document frequency, IDF bars and weighted matrix. Animate each stage and use hover/focus to explain a cell. Show raw and normalized vectors, ranked documents, zero-vector warning and exact preprocessing config. Export corpus metadata and weights as CSV/JSON.

## Applications and limitations
Useful for search, simple classifiers and document similarity. Synonyms and word order are not captured directly. Repeated words can dominate raw TF. Common words may still be important in some tasks. For supervised experiments, fit the vectorizer exclusively on training data, including inside each cross-validation fold.

## Exercises and answers
1. A term occurs in every document; what is its smoothed IDF here? **Answer:** 1.
2. Does three occurrences in a single document add three to DF? **Answer:** no, one.
3. Query has only unseen words. **Answer:** zero vector and no defined cosine.
4. Why may `not good` and `good not` have identical vectors? **Answer:** unigrams ignore order.

## References and review
- scikit-learn feature extraction: https://scikit-learn.org/stable/modules/feature_extraction.html (candidate link).
- Jurafsky and Martin: https://web.stanford.edu/~jurafsky/slp3/

Python example executed locally. Browser implementation and independent review pending.
