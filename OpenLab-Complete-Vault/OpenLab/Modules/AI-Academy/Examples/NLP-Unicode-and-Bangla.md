# Unicode, text representation and Bangla NLP

**Lesson:** AI-05-L01; companion to L18. **Status:** Draft. **Prerequisites:** basic Python strings.

## Objectives
Distinguish bytes, code units, code points and graphemes; explain canonical normalization; design a text pipeline that preserves the original Bengali string.

## Why text representation matters
A text file contains encoded bytes. Unicode assigns abstract characters numerical code points; UTF-8 encodes those code points into bytes. JavaScript strings use UTF-16 code units; Python `len(str)` counts code points, not necessarily visible characters. A grapheme cluster is a segmentation unit that approximates a user-perceived character. It can contain several code points. A tokenizer may use any of these units or a different learned vocabulary.

For example, the Latin letter e followed by combining acute accent may look like precomposed é. The former contains U+0065 and U+0301, while the latter contains U+00E9. Both are canonically equivalent. NFC attempts canonical composition, while NFD performs canonical decomposition. Compatibility normalization (NFKC/NFKD) can additionally change meaningful presentation distinctions, so it is a separate choice.

Bengali includes dependent vowel signs, virama (hasant), conjuncts and join controls. A rendering engine may shape multiple code points into a single visual cluster. For example, বাংলা consists of ব, া, ং, ল, া (five code points). Do not remove combining marks just because they do not look like independent letters. Doing so may change the word. A default grapheme boundary algorithm is not the same as a morphological parser or linguistic word segmenter.

## Worked examples

| Text | Code points | UTF-8 bytes | UTF-16 units |
|---|---:|---:|---:|
| e + combining acute | 2 | 3 | 2 |
| é (precomposed) | 1 | 2 | 1 |
| 🙂 | 1 | 4 | 2 |
| বাংলা | 5 | 15 | 5 |

An offset of 2 in a UTF-16 string is not necessarily byte 2 or code point 2. Use half-open spans `[start,end)` with the source ID and offset unit. When normalization changes text length, preserve the source and map spans only where mappings are well defined.

## Python reference
```python
import unicodedata as u

def inspect(s):
    return len(s), len(s.encode('utf-8')), len(s.encode('utf-16-le')) // 2

assert inspect('e\u0301') == (2, 3, 2)
assert inspect('é') == (1, 2, 1)
assert inspect('🙂') == (1, 4, 2)
assert inspect('বাংলা') == (5, 15, 5)
assert u.normalize('NFC', 'e\u0301') == 'é'
text = 'আজ NLP শিখি ১২৩'
assert text.encode('utf-8').decode('utf-8') == text
mapping = str.maketrans('০১২৩৪৫৬৭৮৯', '0123456789')
assert text.translate(mapping).endswith('123')
print(inspect('বাংলা'), text.translate(mapping))
```
The digit mapping is an explicitly selected transformation, not Unicode normalization. Python's built-in string operations here do not implement full grapheme segmentation. In a browser use a capability-tested `Intl.Segmenter` and record the platform limitations.

## Lab design
Provide text editor, NFC/NFD toggle, code point/UTF-8/UTF-16 tables, grapheme inspector and optional digit mapping. Highlight the same span in the original text and the corresponding table using the declared offsets. Show unavailable mapping if normalization prevents an exact source mapping. Add a grapheme segmentation fallback message instead of claiming code-point iteration is equivalent.

## Engineering applications and limitations
Entity extraction, text search, annotation, token offsets and multilingual datasets all depend on consistent representation. Avoid arbitrary diacritic removal, transliteration, case folding or joiner deletion. Preserve raw corpora for audit, and fit task-dependent transformations on training data only. Code mixing, dialect and Romanized Bangla need explicit evaluation and native-speaker review.

## Exercises and answers
1. Why does a supplementary emoji have two UTF-16 units? **Answer:** UTF-16 encodes supplementary code points with a surrogate pair.
2. Does NFC always shorten text? **Answer:** No. It performs canonical normalization, not compression.
3. Design an entity offset record. **Answer:** Include source document ID, start/end, unit, original/normalized text identity and normalization version.
4. Compare `বাংলা` and a version with dependent signs removed. Explain why a visually small deletion may change meaning. **Answer:** marks encode linguistic distinctions; do not treat them as noise.

## Revision cards
- Code point: Unicode numerical identity, not necessarily a whole visible character.
- Grapheme cluster: default segmentation unit approximating a perceived character.
- NFC/NFD: canonical composition/decomposition respectively.

## References
- Unicode Text Segmentation: https://unicode.org/reports/tr29/
- Unicode Normalization: https://unicode.org/reports/tr15/ (candidate link; verify version at publication).
- Jurafsky and Martin: https://web.stanford.edu/~jurafsky/slp3/

Independent editorial and native-speaker review pending; Python examples tested in the local reference environment.
