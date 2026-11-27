# Remote Sensing, NDWI and Riverbank Change

**Track:** [[../Tracks/AI-06-Computer-Vision]]  
**Lesson:** AI-06-L18  
**Status:** Original draft; Python fixture tested, independent review pending.

## Objectives
- Explain the central quantities and mathematical assumptions in this lesson.
- Reproduce the worked numerical example and implement the reference computation.
- Interpret the output, limitations and application of the method.

## Theory and intuition
Satellite images may contain spectral bands outside visible RGB. For water detection, one common normalized difference water index uses green and near-infrared reflectance:

$$NDWI=(G-NIR)/(G+NIR).$$

This is the McFeeters green/NIR formulation; other indices use the same acronym. For nonnegative reflectance and positive denominator the result lies between −1 and 1. Zero denominator is undefined. Cloud, shadow, saturation and no-data masks must be handled before thresholding. Reflectance scale and offset must be applied according to the source product.

### Worked example
A hypothetical pixel with green reflectance 0.30 and NIR 0.10 gives NDWI=0.50. A second pixel with 0.10 and 0.30 gives −0.50. A threshold of zero would classify the first as water and the second as nonwater in this toy example. Real thresholds vary by season, sensor and environmental conditions; zero is not a universally valid classification rule.

Compare two aligned water masks only where both dates are valid. Four transitions exist: stable land, stable water, land-to-water and water-to-land. Pixel counts become area only with known suitable grid area. Water expansion may reflect flooding or seasonal change rather than erosion. Bankline retreat requires a separate geomorphological definition, validated delineation, measurement method and uncertainty analysis.

### Research workflow
For a hypothetical Jamuna forecasting experiment, assign reaches and dates before splitting. Train on earlier seasons, reserve later seasons for evaluation and hold out spatial reaches where feasible. Avoid overlapping tiles across partitions and fit preprocessing only on training data. Features must be available at the prediction cutoff; post-event water masks are labels or evaluation evidence, not predictors available earlier. Document acquisition dates, CRS, quality masks and target horizon. No operational forecast is produced here.

## Python reference example

The following small standard-library example is designed for transparent arithmetic, not high-performance processing.

```python
def ndwi(g,n,valid=True):
    if not valid or g+n==0: return None
    return (g-n)/(g+n)
assert abs(ndwi(.3,.1)-.5)<1e-12
assert abs(ndwi(.1,.3)+.5)<1e-12
assert ndwi(0,0) is None and ndwi(.3,.1,False) is None
before=[0,1,0,1,None]
after=[0,1,1,0,1]
counts={(0,0):0,(1,1):0,(0,1):0,(1,0):0}
for a,b in zip(before,after):
    if a is not None and b is not None: counts[a,b]+=1
assert list(counts.values())==[1,1,1,1]
print(counts)
```

## Interactive lab implementation
Use two synthetic aligned multispectral rasters with explicit validity masks, interactive threshold and a four-category transition map. Show per-pixel reflectance and explain why a real erosion estimate requires more evidence.

Provide reset, step-by-step execution, keyboard operation, numeric values and a static explanatory alternative. The visualization must show the computed result and its assumptions. Export parameters and results without silently storing private image data.

## Common mistakes and limits
Never infer real Jamuna erosion from synthetic raster data; ensure spatial, temporal and spectral validity and prevent leakage.

## Practice and solution
**Question:** Why is NDWI invalid for a standard RGB photograph? Can land-to-water transition alone prove erosion?

**Solution:** NIR is absent from ordinary RGB; substituting red changes the index. Inundation and seasonal water-level changes can produce land-to-water transitions without permanent erosion.

**Coding exercise:** Modify the reference example to include an edge case discussed above. Write an assertion for the expected behavior before running it. Explain whether the result generalizes beyond the toy data.

## Revision summary
Explain the quantity in plain language, specify its valid inputs and reproduce the worked example without looking at the code. Distinguish a visualization of a mathematical operation from a verified production model.

## Reference and further study
- NASA HLS data products — https://hls.gsfc.nasa.gov/data-products/
- [[../Tracks/AI-06-Computer-Vision]] for related lessons, lab contracts and planned extensions.
