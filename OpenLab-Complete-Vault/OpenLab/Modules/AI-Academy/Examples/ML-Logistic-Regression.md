# Logistic Regression — probabilities, loss and decisions

**Lesson:** AI-03-L05 · **Status:** Original draft; numerical examples executed, independent review pending.
**Prerequisites:** [[ML-Linear-Regression]], [[Gradient-Descent]], [[Bayes-Theorem]].

## Objectives
Derive binary log-loss from Bernoulli likelihood, compute a stable sigmoid and gradient, and distinguish probability from decision threshold.

## Model
For feature vector x, score $z=w^Tx+b$, probability $p=\sigma(z)=1/(1+e^{-z})$. The log-odds $\log(p/(1-p))=z$. A threshold t maps probability to a decision; use $p\ge t$ for class 1. The decision boundary at threshold 0.5 is $z=0$. Logistic regression is a classifier despite its name.

## Loss derivation
A Bernoulli label has likelihood $p^y(1-p)^{1-y}$. Taking negative log and averaging gives binary cross-entropy (BCE):

$$J=-\frac1n\sum_i[y_i\log p_i+(1-y_i)\log(1-p_i)].$$

With logits, each loss is $\operatorname{softplus}(z)-yz$. Its derivative with respect to z is $p-y$. Thus $\nabla_w J=X^T(p-y)/n$ and $\partial_bJ=\operatorname{mean}(p-y)$. Gradient descent subtracts a learning-rate-scaled gradient. With L2 penalty $\lambda\|w\|^2/2$, add $\lambda w$ to the gradient; this convention excludes the intercept.

## Worked example
Two points x=[-1,1], y=[0,1], initial w=b=0. Both probabilities are 0.5. The mean BCE is ln(2) ≈0.6931. The slope gradient is [(-1)(0.5)+(1)(-0.5)]/2=-0.5; intercept gradient is 0. With learning rate 1, w becomes 0.5, b=0. Probabilities become about 0.378 and 0.622; the loss drops to about 0.4741.

## Reference implementation
```python
import math

def sigmoid(z):
    if z >= 0:
        return 1/(1+math.exp(-z))
    e = math.exp(z)
    return e/(1+e)

def bce(z,y):
    return max(z,0)-z*y+math.log1p(math.exp(-abs(z)))

x,y = [-1,1],[0,1]
w=b=0.0
p=[sigmoid(w*t+b) for t in x]
gw=sum(t*(q-a) for t,q,a in zip(x,p,y))/2
gb=sum(q-a for q,a in zip(p,y))/2
w,b=w-gw,b-gb
loss=sum(bce(w*t+b,a) for t,a in zip(x,y))/2
assert abs(w-.5)<1e-12 and abs(b)<1e-12
assert abs(loss-.47407698418)<1e-10
assert math.isfinite(bce(1000,0))
print(round(loss,6))
```

Expected: `0.474077`. Per full-batch iteration cost O(nd) for n rows and d features. The stable expressions avoid direct exponentiation of large positive magnitudes. Add real convergence checks, regularization and validation before using on arbitrary datasets.

## Library path
Use scikit-learn LogisticRegression with documented solver, regularization C, class order and preprocessing. The exact objective scaling and converged coefficients need not match one gradient step. Check model.classes_ before reading probabilities.

## Visual lab and failure modes
Show a 2D decision boundary, probability heatmap and loss versus iteration. Highlight one sample's gradient contribution and trace updates. Changing threshold must not retrain the model. Show validation confusion matrix and probability calibration separately. With perfectly separable data, unregularized coefficients may diverge while loss approaches zero. Nonlinear boundaries require transformed features or other models; probability output does not ensure calibrated probability.

## Exercises and answers
- What is p at z=0? 0.5.
- What is the derivative of BCE at p=0.8,y=1? -0.2 with respect to z.
- Does threshold 0.8 change learned weights? No, only prediction decisions.
- Why not calculate log(sigmoid(-1000)) directly? Numerical underflow can produce log(0); stable logit loss avoids this.

## Revision cards
Logit = log odds; BCE = negative Bernoulli log-likelihood; threshold = separate decision rule. Compare ROC/PR and calibration rather than accuracy alone.

## Sources
- [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course/) — classification concepts.
- [Google classification threshold video](https://www.youtube.com/watch?v=QM0sYbEQSkM) — optional external video; embed not tested.
- [scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html) — implementation conventions.
