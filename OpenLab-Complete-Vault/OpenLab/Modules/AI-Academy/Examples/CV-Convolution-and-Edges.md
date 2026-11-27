# Convolution, Filtering and Sobel Edges

**Track:** [[../Tracks/AI-06-Computer-Vision]]  
**Lesson:** AI-06-L04 / L05  
**Status:** Original draft; Python fixture tested, independent review pending.

## Objectives
- Explain the central quantities and mathematical assumptions in this lesson.
- Reproduce the worked numerical example and implement the reference computation.
- Interpret the output, limitations and application of the method.

## Theory and intuition
A spatial filter combines nearby pixel values using a kernel. Deep learning libraries commonly implement cross-correlation while calling it convolution. Cross-correlation uses the kernel as stored; mathematical convolution flips it along both spatial axes.

For stride one and a valid window, cross-correlation is

$$Y_{ij}=\sum_{u=0}^{k_h-1}\sum_{v=0}^{k_w-1}K_{uv}X_{i+u,j+v}.$$

With input size $N$, symmetric padding $p$, dilation $d$, kernel size $k$ and stride $s$, output size is $\lfloor(N+2p-d(k-1)-1)/s\rfloor+1$. A negative or zero output dimension is invalid. Border choices affect results; zero padding can introduce artificial edges.

### Worked example
Use the patch `[[0,0,10],[0,0,10],[0,0,10]]`. The horizontal-derivative Sobel kernel `[[-1,0,1],[-2,0,2],[-1,0,1]]` gives 40 at the center. The vertical-derivative kernel gives 0. Gradient magnitude is $\sqrt{40^2+0^2}=40$. Reversing the intensity step reverses the signed response but leaves magnitude unchanged. The edge itself runs vertically; the gradient points horizontally across it.

Averaging uses positive coefficients summing to one; sharpening may use negative coefficients. Accumulate in floats, then map to the display range separately. Canny detection uses additional smoothing, nonmaximum suppression and hysteresis; a thresholded Sobel map is not full Canny.

## Python reference example

The following small standard-library example is designed for transparent arithmetic, not high-performance processing.

```python
from math import hypot
patch = [[0,0,10],[0,0,10],[0,0,10]]
kx = [[-1,0,1],[-2,0,2],[-1,0,1]]
ky = [[-1,-2,-1],[0,0,0],[1,2,1]]
def corr(p,k):
    return sum(p[i][j]*k[i][j] for i in range(3) for j in range(3))
gx,gy = corr(patch,kx),corr(patch,ky)
assert (gx,gy)==(40,0) and hypot(gx,gy)==40
assert corr([[7]*3 for _ in range(3)],kx)==0
assert corr([row[::-1] for row in patch],kx)==-40
print(gx,gy,hypot(gx,gy))
```

## Interactive lab implementation
Display input matrix, editable kernel, nine products, sum and output map. Offer blur, Sobel and sharpening presets. Switch correlation/convolution and animate selected windows.

Provide reset, step-by-step execution, keyboard operation, numeric values and a static explanatory alternative. The visualization must show the computed result and its assumptions. Export parameters and results without silently storing private image data.

## Common mistakes and limits
Do not equate convolution and correlation for asymmetric kernels or normalize a zero-sum edge kernel.

## Practice and solution
**Question:** Find output size for N=7, k=3, p=1, d=1, s=2. Why retain negative gradients?

**Solution:** Output size is 4. Negative gradients encode edge direction; clipping before magnitude or later processing loses information.

**Coding exercise:** Modify the reference example to include an edge case discussed above. Write an assertion for the expected behavior before running it. Explain whether the result generalizes beyond the toy data.

## Revision summary
Explain the quantity in plain language, specify its valid inputs and reproduce the worked example without looking at the code. Distinguish a visualization of a mathematical operation from a verified production model.

## Reference and further study
- OpenCV.js tutorials — https://docs.opencv.org/4.13.0/d5/d10/tutorial_js_root.html
- [[../Tracks/AI-06-Computer-Vision]] for related lessons, lab contracts and planned extensions.
