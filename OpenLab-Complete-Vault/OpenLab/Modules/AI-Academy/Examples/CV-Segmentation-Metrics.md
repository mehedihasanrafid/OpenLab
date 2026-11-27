# Semantic Segmentation, IoU and Dice

**Track:** [[../Tracks/AI-06-Computer-Vision]]  
**Lesson:** AI-06-L12 / L19  
**Status:** Original draft; Python fixture tested, independent review pending.

## Objectives
- Explain the central quantities and mathematical assumptions in this lesson.
- Reproduce the worked numerical example and implement the reference computation.
- Interpret the output, limitations and application of the method.

## Theory and intuition
Semantic segmentation assigns a class label to every pixel. Instance segmentation additionally distinguishes separate objects of the same class. A probability tensor may be converted into a hard label map using argmax or a binary threshold; the chosen rule must be recorded.

For a selected foreground class, TP counts pixels correctly predicted foreground, FP counts predicted foreground that are not true foreground, and FN counts missed foreground. IoU is $TP/(TP+FP+FN)$ and Dice is $2TP/(2TP+FP+FN)$. For the same nonempty union, Dice = $2IoU/(1+IoU)$. Pixel accuracy counts correct labels across all valid pixels, often masking rare-class failures.

### Worked example
Truth `[1,1,1,0,0,0]`, prediction `[1,1,0,1,0,0]` gives TP=2, FP=1, FN=1, TN=2. IoU=0.5, Dice=2/3 and accuracy=4/6. If no foreground is present in either mask, the foreground IoU denominator is zero; report undefined or apply an explicitly stated benchmark policy, not an arbitrary score.

For multiclass mIoU, compute each class's IoU and average according to the declared absent-class policy. Exclude ignore labels before calculating any count. Use nearest-neighbor interpolation when resizing hard class masks; interpolating labels can create invalid classes.

## Python reference example

The following small standard-library example is designed for transparent arithmetic, not high-performance processing.

```python
truth=[1,1,1,0,0,0,255]
pred=[1,1,0,1,0,0,1]
pairs=[(t,p) for t,p in zip(truth,pred) if t!=255]
tp=sum(t==1 and p==1 for t,p in pairs)
fp=sum(t==0 and p==1 for t,p in pairs)
fn=sum(t==1 and p==0 for t,p in pairs)
iou=tp/(tp+fp+fn); dice=2*tp/(2*tp+fp+fn)
acc=sum(t==p for t,p in pairs)/len(pairs)
assert (tp,fp,fn)==(2,1,1)
assert iou==.5 and abs(dice-2/3)<1e-12 and abs(acc-2/3)<1e-12
print(iou,dice,acc)
```

## Interactive lab implementation
Paint truth and prediction masks independently; colour-code TP, FP, FN and ignored pixels using patterns as well as colours. Recompute metrics for selected class.

Provide reset, step-by-step execution, keyboard operation, numeric values and a static explanatory alternative. The visualization must show the computed result and its assumptions. Export parameters and results without silently storing private image data.

## Common mistakes and limits
Do not compare metrics without matching class definitions, ignore masks and aggregation conventions.

## Practice and solution
**Question:** A mask has 990 background and 10 foreground pixels. All predictions are background. What are accuracy and foreground IoU?

**Solution:** Accuracy is 99%; foreground IoU is 0 because all 10 foreground pixels are missed.

**Coding exercise:** Modify the reference example to include an edge case discussed above. Write an assertion for the expected behavior before running it. Explain whether the result generalizes beyond the toy data.

## Revision summary
Explain the quantity in plain language, specify its valid inputs and reproduce the worked example without looking at the code. Distinguish a visualization of a mathematical operation from a verified production model.

## Reference and further study
- COCO evaluation — https://cocodataset.org/dataset/detection-eval.htm
- [[../Tracks/AI-06-Computer-Vision]] for related lessons, lab contracts and planned extensions.
