# Binary Morphology and Mask Cleaning

**Track:** [[../Tracks/AI-06-Computer-Vision]]  
**Lesson:** AI-06-L06  
**Status:** Original draft; Python fixture tested, independent review pending.

## Objectives
- Explain the central quantities and mathematical assumptions in this lesson.
- Reproduce the worked numerical example and implement the reference computation.
- Interpret the output, limitations and application of the method.

## Theory and intuition
Binary morphology changes shapes using a structuring element. A binary foreground set $A$ and a symmetric footprint $B$ define dilation as the set of positions whose translated footprint intersects foreground, and erosion as the set of positions whose translated footprint is entirely foreground. For a general asymmetric footprint, reflection and anchor conventions must be specified.

Opening is erosion followed by dilation; closing is dilation followed by erosion. They are not inverses. Opening can remove small isolated foreground islands and closing can fill small holes or bridge gaps depending on shape and scale. Choose the structuring element to match the structures that should be preserved.

### Worked example
On a 5×5 zero mask with a single central foreground pixel, a centered 3×3 square footprint makes nine foreground pixels after dilation. Erosion returns all zeros. Opening also returns all zeros. With a zero border, erosion of a solid mask shrinks edges near the boundary. Compute all output pixels from the same original mask, never update the neighborhood in place.

## Python reference example

The following small standard-library example is designed for transparent arithmetic, not high-performance processing.

```python
def morph(a, mode):
    h,w=len(a),len(a[0])
    out=[]
    for y in range(h):
        row=[]
        for x in range(w):
            vals=[0<=y+dy<h and 0<=x+dx<w and a[y+dy][x+dx]
                  for dy in (-1,0,1) for dx in (-1,0,1)]
            row.append(int(any(vals) if mode=='dilate' else all(vals)))
        out.append(row)
    return out
m=[[0]*5 for _ in range(5)]; m[2][2]=1
assert sum(map(sum,morph(m,'dilate')))==9
assert sum(map(sum,morph(m,'erode')))==0
assert sum(map(sum,morph(morph(m,'erode'),'dilate')))==0
print(morph(m,'dilate'))
```

## Interactive lab implementation
Provide a paintable mask and selectable square or cross footprints. Animate the neighborhood of one output pixel; compare original, intermediate and final masks.

Provide reset, step-by-step execution, keyboard operation, numeric values and a static explanatory alternative. The visualization must show the computed result and its assumptions. Export parameters and results without silently storing private image data.

## Common mistakes and limits
Grayscale morphology uses extrema rather than binary Boolean operations. Incorrect footprints can destroy thin valid objects.

## Practice and solution
**Question:** Can erosion followed by dilation recover a one-pixel island with a 3×3 footprint? Why?

**Solution:** No. Erosion removes the island; dilation of an empty set remains empty.

**Coding exercise:** Modify the reference example to include an edge case discussed above. Write an assertion for the expected behavior before running it. Explain whether the result generalizes beyond the toy data.

## Revision summary
Explain the quantity in plain language, specify its valid inputs and reproduce the worked example without looking at the code. Distinguish a visualization of a mathematical operation from a verified production model.

## Reference and further study
- OpenCV.js tutorials — https://docs.opencv.org/4.13.0/d5/d10/tutorial_js_root.html
- [[../Tracks/AI-06-Computer-Vision]] for related lessons, lab contracts and planned extensions.
