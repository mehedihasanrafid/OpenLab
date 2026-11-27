# Byte pair encoding and subword tokenization

**Lesson:** AI-05-L04. **Status:** Draft. **Prerequisites:** tokenization and frequency counts.

## Objectives
Manually perform BPE merges, explain merge ranks and distinguish a toy tokenizer from an actual model tokenizer.

## Intuition and theory
Word-level vocabularies struggle with rare words and morphological variation. Subword schemes represent text using smaller reusable pieces. In a simple character-based BPE training procedure, initialize each word as a sequence of symbols. Count adjacent pairs, weighted by word frequency. Choose the highest-count pair, merge its nonoverlapping occurrences and repeat. Real model tokenizers may start from bytes, use boundary markers, pretokenization and special tokens. WordPiece uses a different vocabulary selection procedure and generally greedy longest-match encoding; do not describe it as identical to BPE.

For weighted word sequences $s_w$ with frequency $f(w)$, define

$$C(a,b)=\sum_w f(w)\sum_i \mathbf 1[(s_{w,i},s_{w,i+1})=(a,b)].$$

The next merge in the toy algorithm maximizes $C(a,b)$; ties use lexical order. During encoding, the learned merge ranks determine priority. Recounting frequencies on the test sentence would produce a different tokenizer and is not correct encoding.

## Worked example
Corpus: `ab ab ac` (word `ab` frequency 2, `ac` frequency 1).

| Stage | Sequences | Counts |
|---|---|---|
| Initial | [a,b], [a,b], [a,c] | (a,b)=2; (a,c)=1 |
| Merge a,b | [ab], [ab], [a,c] | (a,c)=1 |
| Merge a,c | [ab], [ab], [ac] | no within-word pairs |

The learned vocabulary may retain the original symbols as well as merged tokens. Tokens need not be linguistic morphemes. A frequent fragment can cross a morphological boundary.

## Python reference: educational character BPE
```python
from collections import Counter

def merge(seq, pair):
    out, i = [], 0
    while i < len(seq):
        if tuple(seq[i:i+2]) == pair:
            out.append(''.join(pair)); i += 2
        else:
            out.append(seq[i]); i += 1
    return out

def train(words, steps):
    sequences = [list(w) for w in words]
    merges = []
    for _ in range(steps):
        counts = Counter(p for s in sequences for p in zip(s, s[1:]))
        if not counts: break
        pair = min(counts, key=lambda p: (-counts[p], p))
        merges.append(pair)
        sequences = [merge(s, pair) for s in sequences]
    return merges, sequences

def encode(word, merges):
    seq = list(word)
    for pair in merges:
        seq = merge(seq, pair)
    return seq

merges, seqs = train(['ab','ab','ac'], 2)
assert merges == [('a','b'),('a','c')]
assert seqs == [['ab'],['ab'],['ac']]
assert encode('abab', merges) == ['ab','ab']
assert merge(list('aaa'), ('a','a')) == ['aa','a']
print(merges, seqs)
```
This toy encoder applies learned merges in order; it omits actual model pretokenization, boundary markers, unknown-symbol handling and vocabulary ID assignment. A production tokenizer must match the model artifact exactly. Counting adjacent pairs is linear in the number of current symbols per full recount, with extra cost for pair ranking; naive training repeats the process each merge.

## Visualization
Render token sequences as chips with pair count panel. Animate counting, selected pair, merge and resulting vocabulary. Expose tie policy, step limit and corpus. The same engine produces the trace and final result. Provide deterministic test mode and plain-text table. Compare English/Bangla examples without calling the toy output GPT tokens.

## Applications and limitations
Subword segmentation balances vocabulary size and sequence length. A model may represent a rare word as multiple tokens; token counts vary by language and model. Do not infer semantic quality or pricing from toy tokens. For real model inference load the pinned tokenizer and its config, and test encode/decode behavior including special tokens.

## Exercises
1. In `xy xy xz`, which pair merges first? **Answer:** x,y (count 2).
2. Merge `a,a` in `aaaaa` nonoverlapping. **Answer:** [aa,aa,a].
3. Why not train on test data? **Answer:** it changes the vocabulary using held-out evidence and can compromise fair comparisons.

## Revision and references
BPE training learns ranked merges; encoding applies them. WordPiece is a separate algorithm. Toy character BPE is not byte-level BPE.
- Hugging Face tokenization algorithms: https://huggingface.co/docs/transformers/en/tokenizer_summary
- Speech and Language Processing: https://web.stanford.edu/~jurafsky/slp3/

Python example checked locally; independent review pending.
