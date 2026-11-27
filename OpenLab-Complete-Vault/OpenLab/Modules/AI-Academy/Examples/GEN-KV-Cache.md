# Autoregressive Decoding and KV Cache

**Track:** [[../Tracks/AI-07-Generative-AI-and-LLMs]]  
**Lesson:** AI-07-L07 · Original study note · Draft; independent review pending.  
**Prerequisites:** AI-04 attention, AI-07-L04 self-attention.

## 1. Objectives
- Explain the concept and its assumptions.
- Reproduce the worked numerical or state-transition example.
- Implement the reference algorithm and diagnose its limitations.

## 2. Theory and mathematical foundations
A causal decoder predicts a distribution over the next token conditional on preceding tokens. During prefill it processes a prompt; subsequent decode steps append newly generated tokens. Keys and values associated with prior positions can be cached rather than recomputed in every step. A KV cache is intermediate inference state, not learned model knowledge or a persistent chat memory.

For a simple dense cache with B batch items, L layers, H_kv key/value heads, S positions, D head dimension and b bytes per stored scalar,
$$M=2BLH_{kv}SDb.$$
The factor two represents keys and values. The formula assumes identical cache shape in each layer and ignores allocation, padding, metadata and special cache strategies. In grouped-query attention, H_kv may be less than the number of query heads. Model weight storage is separate.

### Worked example
For B=1, L=32, H_kv=8, S=4096, D=128, b=2 (16-bit), bytes = 2×32×8×4096×128×2 = 536,870,912 = 512 MiB. Doubling the sequence length doubles this ideal cache estimate. Each newly decoded token adds 131,072 bytes (128 KiB) under the same assumptions. A batch of two doubles that ideal total.

### Complexity and limitations
With cached K/V, a standard single-query attention step still reads keys for all prior positions, so attention work grows with context length; caching avoids recomputing old projections. Prefill and decode have different bottlenecks. Sliding-window, paged, quantized and hybrid caches change the simple estimate. Never infer measured token speed from this formula.

## 3. Reference implementation (Python 3, standard library)
The following is deliberately small and deterministic where appropriate. It is a teaching implementation, not a production engine.

```python
def cache_bytes(batch,layers,kv_heads,tokens,head_dim,bytes_per):
    dims=[batch,layers,kv_heads,tokens,head_dim,bytes_per]
    if any(not isinstance(x,int) or x<0 for x in dims):
        raise ValueError('invalid dimensions')
    if min(batch,layers,kv_heads,head_dim,bytes_per)<=0:
        raise ValueError('invalid non-token dimension')
    return 2*batch*layers*kv_heads*tokens*head_dim*bytes_per

n=cache_bytes(1,32,8,4096,128,2)
assert n==512*1024**2
assert cache_bytes(1,32,8,1,128,2)==128*1024
assert cache_bytes(1,32,8,8192,128,2)==2*n
print('ideal cache MiB:',n/1024**2)
```

## 4. Interactive lab contract
Draw a token timeline with prefill and one-token decode steps. Highlight newly added K/V slices and show [B,H_kv,S,D] per layer; display bytes, MiB and a table fallback.

Use the shared OpenLab lab shell. Validate input before computation; show exact intermediate values; support reset and step-through when applicable; provide a textual equivalent for the diagram. Export the input configuration, execution mode, numeric results and engine version. Default examples should be reproducible.

## 5. Common mistakes and limitations
Cache sizes vary by runtime; context budget is not total device memory. Do not confuse cache with model weights or persistent conversation state.

## 6. Practice and revision
**Question:** What happens if KV heads decrease from eight to two, other parameters fixed?

**Answer:** Ideal cache falls to one quarter, 128 MiB in the example.

**Coding exercise:** extend the reference fixture with a boundary case, write its expected result independently, then run an assertion. Explain the difference between a mathematical expectation and measured runtime behavior.

**Revision:** reproduce the worked example without looking, describe the assumptions and identify what the lab does not simulate.

## 7. Further reading and review
- Primary or implementation reference: https://huggingface.co/docs/transformers/kv_cache
- Parent curriculum and additional resources: [[../Tracks/AI-07-Generative-AI-and-LLMs]].
- Individual video links/embeds and reuse rights remain to be checked before publication.
- Original educational explanation; no external model inference or downloads performed.
- Python reference assertions: PASS in local standard-library environment. Output:

```text
ideal cache MiB: 512.0
```
- Browser implementation and independent technical review: NOT TESTED.
