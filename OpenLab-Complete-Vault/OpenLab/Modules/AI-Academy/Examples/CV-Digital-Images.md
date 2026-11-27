# Digital Images, Pixels and Colour Spaces

**Track:** [[../Tracks/AI-06-Computer-Vision]]  
**Lesson:** AI-06-L01  
**Status:** Original draft; Python fixture tested, independent review pending.

## Objectives
- Explain the central quantities and mathematical assumptions in this lesson.
- Reproduce the worked numerical example and implement the reference computation.
- Interpret the output, limitations and application of the method.

## Theory and intuition
A digital raster is a rectangular sample grid. A grayscale image assigns one scalar to each location; an RGB image assigns three channels. An RGBA image adds alpha, which specifies opacity rather than a fourth colour. A common representation is an unsigned 8-bit integer per channel, with values 0–255. Floating-point images may use other ranges, including negative values for intermediate filter outputs.

A tensor with shape $(H,W,C)$ has height, width and channels; deep learning frameworks may use $(N,C,H,W)$ for a batch. The layout is part of the contract, not just a label. For a tightly packed RGBA image in row-major order, channel $c$ of pixel $(x,y)$ is at offset $4(yW+x)+c$.

### Colour and sampling
Sampling determines spatial resolution, while quantization determines the number of available intensity levels. Enlarging an image interpolates existing observations; it cannot recover details that were never measured. RGB values are dependent on the colour space. sRGB is nonlinear; physically meaningful luminance and blending generally require appropriate linearization. The teaching example below uses the explicitly labelled encoded-RGB luma approximation $Y'=0.299R'+0.587G'+0.114B'$, not physical radiance.

### Worked example
For a 4×3 RGBA image the buffer is 48 bytes. Pixel (2,1) begins at offset 24. Pure red (255,0,0) has approximate luma 76.245, rounded to 76 for an 8-bit preview. In HSV, pure red has hue 0°, saturation 1 and value 1; hue is undefined when saturation is zero.

## Python reference example

The following small standard-library example is designed for transparent arithmetic, not high-performance processing.

```python
import colorsys
w, h = 4, 3
buf = bytearray(w*h*4)
offset = 4*(1*w+2)
buf[offset:offset+4] = bytes([255, 0, 0, 255])
r,g,b,a = buf[offset:offset+4]
luma = .299*r + .587*g + .114*b
hsv = colorsys.rgb_to_hsv(r/255,g/255,b/255)
assert len(buf)==48 and offset==24
assert round(luma)==76 and hsv==(0.0,1.0,1.0)
print(offset, round(luma), hsv)
```

## Interactive lab implementation
Build a 4×3 editable pixel grid with selectable RGBA channels, luma and HSV inspectors. Highlight the selected byte offset and show the original colour swatch. Include an achromatic pixel example and explain undefined hue.

Provide reset, step-by-step execution, keyboard operation, numeric values and a static explanatory alternative. The visualization must show the computed result and its assumptions. Export parameters and results without silently storing private image data.

## Common mistakes and limits
Do not confuse image file size with decoded memory, alpha with brightness, or encoded RGB with physical reflectance.

## Practice and solution
**Question:** Why does a 640×480 RGB8 image occupy 921,600 raw bytes? What changes if alpha is added?

**Solution:** 640×480×3 = 921,600; four channels require 1,228,800 bytes, excluding metadata and padding.

**Coding exercise:** Modify the reference example to include an edge case discussed above. Write an assertion for the expected behavior before running it. Explain whether the result generalizes beyond the toy data.

## Revision summary
Explain the quantity in plain language, specify its valid inputs and reproduce the worked example without looking at the code. Distinguish a visualization of a mathematical operation from a verified production model.

## Reference and further study
- OpenCV.js tutorials — https://docs.opencv.org/4.13.0/d5/d10/tutorial_js_root.html
- [[../Tracks/AI-06-Computer-Vision]] for related lessons, lab contracts and planned extensions.
