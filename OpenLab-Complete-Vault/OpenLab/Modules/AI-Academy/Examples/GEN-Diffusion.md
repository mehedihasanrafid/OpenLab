# Diffusion Models: Noise and Denoising

**Track:** [[../Tracks/AI-07-Generative-AI-and-LLMs]]  
**Lesson:** AI-07-L15 · Original study note · Draft; independent review pending.  
**Prerequisites:** AI-01 probability and AI-04 neural networks.

## 1. Objectives
- Explain the concept and its assumptions.
- Reproduce the worked numerical or state-transition example.
- Implement the reference algorithm and diagnose its limitations.

## 2. Theory and mathematical foundations
Diffusion generative models learn to reverse a progressively noising process. In a common discrete Gaussian forward process, choose beta_t in (0,1), alpha_t=1-beta_t and alpha_bar_t=product of alpha_s for s=1..t. The marginal forward sample is
$$x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon,\quad \epsilon\sim\mathcal N(0,I).$$
This follows by composing independent Gaussian transitions. A typical noise-prediction objective minimizes the expected squared error between sampled noise and predicted noise, conditioned on x_t, t and optional context. Other prediction targets and schedulers exist. A learned reverse process starts with noise and uses model predictions across steps; it is not the exact inverse of an unknown sample.

### Worked example
For x0=2, epsilon=-1 and alpha_bar=0.64, xt=0.8*2+0.6*(-1)=1.0. An oracle that knows the exact epsilon recovers x0=(xt-sqrt(1-alpha_bar)*epsilon)/sqrt(alpha_bar)=2. This is a teaching calculation, not an actual learned denoiser. At alpha_bar=1 no noise is added; as it approaches zero, signal information becomes hard to recover and the oracle inverse is undefined at zero.

### Engineering connection
Latent diffusion applies a related process in an encoded representation rather than necessarily directly in pixel space. Text conditioning can guide prediction through learned representations; the scheduler controls timestep updates. Model architecture, parameterization and guidance behavior are model-specific. Distinguish generation quality from the toy noise curves.

## 3. Reference implementation (Python 3, standard library)
The following is deliberately small and deterministic where appropriate. It is a teaching implementation, not a production engine.

```python
import math

def forward(x,eps,a):
    if not 0<=a<=1: raise ValueError('invalid alpha-bar')
    return math.sqrt(a)*x+math.sqrt(1-a)*eps

def oracle(xt,eps,a):
    if not 0<a<=1: raise ValueError('undefined inverse')
    return (xt-math.sqrt(1-a)*eps)/math.sqrt(a)

xt=forward(2.,-1.,.64)
assert math.isclose(xt,1.)
assert math.isclose(oracle(xt,-1.,.64),2.)
assert forward(2.,-1.,1.)==2.
assert forward(2.,-1.,0.)==-1.
print('noisy value:',xt,'oracle reconstruction:',oracle(xt,-1.,.64))
```

## 4. Interactive lab contract
Show a small 1D signal and noise vector with timestep slider and alpha-bar schedule. Plot clean, noisy and oracle-reconstructed signals. The oracle panel must display that it knows the noise.

Use the shared OpenLab lab shell. Validate input before computation; show exact intermediate values; support reset and step-through when applicable; provide a textual equivalent for the diagram. Export the input configuration, execution mode, numeric results and engine version. Default examples should be reproducible.

## 5. Common mistakes and limitations
Forward noise is not equivalent to generation; learned reverse model and scheduler are absent. Do not label an interpolated image as genuine diffusion output.

## 6. Practice and revision
**Question:** At alpha_bar=0.25, what are signal and noise coefficients?

**Answer:** Signal 0.5; noise sqrt(0.75), approximately 0.866.

**Coding exercise:** extend the reference fixture with a boundary case, write its expected result independently, then run an assertion. Explain the difference between a mathematical expectation and measured runtime behavior.

**Revision:** reproduce the worked example without looking, describe the assumptions and identify what the lab does not simulate.

## 7. Further reading and review
- Primary or implementation reference: https://huggingface.co/learn/diffusion-course/en/unit1/1
- Parent curriculum and additional resources: [[../Tracks/AI-07-Generative-AI-and-LLMs]].
- Individual video links/embeds and reuse rights remain to be checked before publication.
- Original educational explanation; no external model inference or downloads performed.
- Python reference assertions: PASS in local standard-library environment. Output:

```text
noisy value: 1.0 oracle reconstruction: 2.0
```
- Browser implementation and independent technical review: NOT TESTED.
