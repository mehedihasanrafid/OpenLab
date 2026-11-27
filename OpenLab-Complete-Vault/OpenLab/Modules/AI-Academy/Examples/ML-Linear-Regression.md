# Linear Regression — from geometry to prediction

**Lesson:** AI-03-L03 · **Status:** Original draft; numerical examples executed, independent review pending.
**Prerequisites:** [[Linear-Transformations]], [[Gradient-Descent]].

## Objectives
Understand ordinary least squares (OLS), derive the one-dimensional solution, distinguish fitting from evaluation, and implement the model from scratch.

## Intuition and assumptions
A linear model predicts a numerical target as a weighted sum of features. In one dimension the model is a line; in several dimensions it is an affine hyperplane. It is linear in parameters, not necessarily in raw input: polynomial basis features still produce a linear-in-parameters model. Least squares estimates the best squared-error approximation within the chosen model class. It does not establish causation. For inference about coefficients, additional assumptions about errors and sampling may be needed; normal errors are not necessary merely to compute the least-squares fit.

## Derivation
For observations $(x_i,y_i)$, predict $\hat y_i=b+wx_i$. Minimize

$$J(w,b)=\frac1n\sum_i (y_i-b-wx_i)^2.$$

Setting the intercept derivative to zero gives $b=\bar y-w\bar x$. Substitute into the slope derivative:

$$w=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2}.$$

The denominator must be positive. With constant x, the individual slope and intercept are not identifiable; a mean-only prediction is a useful baseline. In multiple dimensions use $X\beta\approx y$ with an intercept column, solved via QR/SVD rather than explicitly inverting $X^TX$.

## Worked example
Take x = [0,1,2], y = [1,3,5]. Both means are 1 and 3 respectively. Centered x = [-1,0,1], centered y = [-2,0,2]. Cross-product sum = 4; squared centered x sum = 2. Therefore w=2 and b=1; predictions [1,3,5] and training MSE=0. At x=3 the prediction is 7; this is extrapolation, not proof the pattern continues.

## From scratch (Python)
```python
from math import isclose

def fit_line(x, y):
    if len(x) != len(y) or not x:
        raise ValueError('nonempty aligned samples required')
    mx, my = sum(x)/len(x), sum(y)/len(y)
    sxx = sum((v-mx)**2 for v in x)
    if sxx == 0:
        raise ValueError('slope not identifiable for constant x')
    w = sum((a-mx)*(b-my) for a,b in zip(x,y))/sxx
    return my-w*mx, w

b,w = fit_line([0,1,2],[1,3,5])
assert isclose(b,1) and isclose(w,2)
assert isclose(b+w*3,7)
print(b,w)
```
Expected: `1.0 2.0`. Fit costs O(n) for one feature; prediction costs O(1) per sample. This teaching implementation assumes finite numeric inputs; production input validation and floating-point conditioning require more work.

## Library implementation
```python
from sklearn.linear_model import LinearRegression
m = LinearRegression().fit([[0],[1],[2]],[1,3,5])
assert abs(m.predict([[3]])[0]-7)<1e-10
```

## Interactive lab
Show scatter, residual segments and a line. Sliders adjust slope/intercept manually; Fit calls the closed-form engine. Display the same MSE on plot and metrics. Add gradient descent mode with start point, step size, stop reason and loss curve; the closed-form solution provides a known target. Split points by training and validation symbols; never fit using validation rows. Test constant-x and outlier scenarios. Offer a table of x, y, prediction and residual.

## Practical considerations
Feature scaling changes coefficient interpretation and gradient descent conditioning. Outliers strongly influence squared loss. Inspect residuals against fitted values and time; use appropriate split strategy for dependent observations. Compare MAE, RMSE and a mean baseline. Ridge and lasso penalize coefficients; their objective convention must be stated.

## Exercises and answers
1. For x=[1,2,3], y=[2,4,6], derive the fit. Answer: w=2,b=0.
2. If all x=1, why is the slope not identified? Answer: many intercept/slope pairs predict the same constant.
3. Can a perfect training fit prove generalization? Answer: no; evaluate untouched data.
4. Implement a residual table and verify its signed residual sum is near zero when OLS includes an intercept.

## Revision cards
- What does OLS minimize? Sum of squared residuals.
- Why use QR/SVD? Avoid explicit normal-equation inversion and handle conditioning/rank more reliably.
- What is a baseline? A simple reference predictor used for comparison.

## Sources
- [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course/) — regression foundations.
- [scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html) — estimator reference. Original derivation and examples above.
