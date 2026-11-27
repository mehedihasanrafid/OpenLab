# Object Detection, IoU and Non-Maximum Suppression

**Track:** [[../Tracks/AI-06-Computer-Vision]]  
**Lesson:** AI-06-L11  
**Status:** Original draft; Python fixture tested, independent review pending.

## Objectives
- Explain the central quantities and mathematical assumptions in this lesson.
- Reproduce the worked numerical example and implement the reference computation.
- Interpret the output, limitations and application of the method.

## Theory and intuition
Object detection predicts object categories and locations. Many detectors produce bounding boxes and scores, though architecture and postprocessing vary. A score is not automatically a calibrated probability. Use the exact processor and coordinate conventions for each model.

For continuous boxes $A$ and $B$, intersection over union is $IoU=|A\cap B|/(|A|+|B|-|A\cap B|)$. For boxes in xyxy edge coordinates, intersection width is $\max(0,\min(x_{2A},x_{2B})-\max(x_{1A},x_{1B}))$; height is analogous. Valid boxes have strictly positive width and height. Do not add one to width for this convention.

### Worked example
Boxes (0,0,2,2) and (1,1,3,3) each have area 4. Their intersection has area 1 and union area 7, so IoU=1/7. Identical valid boxes have IoU=1; disjoint boxes have IoU=0.

Greedy class-aware NMS sorts predictions by descending score, keeps the first, then removes remaining boxes of the same class with overlap above a threshold. Repeat until exhausted. It is a postprocessing method, not a universal requirement for all detectors. It may suppress legitimate crowded objects. NMS IoU threshold differs from the evaluation matching threshold.

## Python reference example

The following small standard-library example is designed for transparent arithmetic, not high-performance processing.

```python
def iou(a,b):
    def area(c):
        assert c[2]>c[0] and c[3]>c[1]
        return (c[2]-c[0])*(c[3]-c[1])
    i=max(0,min(a[2],b[2])-max(a[0],b[0]))*max(0,min(a[3],b[3])-max(a[1],b[1]))
    return i/(area(a)+area(b)-i)
a=(0,0,2,2); b=(1,1,3,3)
assert abs(iou(a,b)-1/7)<1e-12
pred=[(a,.9,0),(a,.8,0),(a,.7,1),(b,.6,0)]
kept=[]
for box,score,cls in sorted(pred,key=lambda p:-p[1]):
    if not any(c==cls and iou(box,k)>.5 for k,s,c in kept):
        kept.append((box,score,cls))
assert len(kept)==3 and kept[1][2]==1
print(iou(a,b),kept)
```

## Interactive lab implementation
Draw two editable boxes on a synthetic scene, display intersection area and union, then step through ranked NMS candidates with class and threshold controls.

Provide reset, step-by-step execution, keyboard operation, numeric values and a static explanatory alternative. The visualization must show the computed result and its assumptions. Export parameters and results without silently storing private image data.

## Common mistakes and limits
Never report toy NMS as an actual detector inference or toy AP as official COCO mAP.

## Practice and solution
**Question:** What happens to overlapping predictions of different classes under class-aware NMS?

**Solution:** They are not suppressed merely because their boxes overlap; suppression is performed within class.

**Coding exercise:** Modify the reference example to include an edge case discussed above. Write an assertion for the expected behavior before running it. Explain whether the result generalizes beyond the toy data.

## Revision summary
Explain the quantity in plain language, specify its valid inputs and reproduce the worked example without looking at the code. Distinguish a visualization of a mathematical operation from a verified production model.

## Reference and further study
- COCO evaluation — https://cocodataset.org/dataset/detection-eval.htm
- [[../Tracks/AI-06-Computer-Vision]] for related lessons, lab contracts and planned extensions.
