---
title: Tsegment, a Tibetan Word Segmenter That Learned From Context
summary: Why I built a learned word segmenter for Tibetan, how it is scored, and how a 44 MB model ended up matching a 434 MB one.
date: 2026-12-20
tags: [Tibetan, NLP, Python]
---

Tibetan does not put spaces between words. A tsek (་) separates syllables, but a word can be one syllable or four, and nothing in the script tells you where one word ends and the next begins. Before you can translate, search, or count anything in Tibetan text, you have to cut it into words first.

For the last few weeks I have been building a tool that does exactly that. It is called **Tsegment** (ཚེག་མེན), and you can try it right now:

```bash
pip install tsegment
```

```python
from tsegment import segment, cut

segment("ང་ཚོ་སློབ་གྲྭར་འགྲོ་གི་ཡིན།")
# ['ང་', 'ཚོ་', 'སློབ་གྲྭ', 'ར་', 'འགྲོ་', 'གི་', 'ཡིན', '།']

cut("ང་ཚོ་སློབ་གྲྭར་འགྲོ་གི་ཡིན།")
# 'ང་ ཚོ་ སློབ་གྲྭ+ར་ འགྲོ་ གི་ ཡིན །'
```

A space is a word boundary. The `+` marks a fused particle, where a case marker like ར or ས has merged into the last syllable of the word before it. The model is about 44 MB, downloads once from the Hugging Face Hub, and runs on a normal CPU. No API, no key, nothing to pay for.

## Why another segmenter

Most Tibetan segmentation today works from a dictionary and a set of rules. The best known tool is Botok, and it is good. But a dictionary cannot look at context, and it cannot know a word it has never seen. Modern Tibetan is full of those: news vocabulary, loanwords, names, and the way people actually talk in chat.

Chinese, Japanese and Thai all had this same problem, and all of them moved from dictionary matching to learned models years ago. For Chinese, [Xue (2003)](https://aclanthology.org/O03-4002/) showed that tagging each character with a trained model beats dictionary matching, and the [first SIGHAN bakeoff](https://aclanthology.org/W03-1719/) the same year gave everyone one shared test set to prove it on. For Japanese, [Kudo, Yamamoto and Matsumoto (2004)](https://aclanthology.org/W04-3230/) applied conditional random fields to morphological analysis, which is the work behind MeCab, still the standard tool today. For Thai, [Haruechaiyasak, Kongyoung and Dailey (2008)](https://doi.org/10.1109/ECTICON.2008.4600388) compared dictionary-based and machine-learning segmenters side by side, and the tools people reach for now, like [AttaCut](https://arxiv.org/abs/1911.07056), are neural networks. Tibetan is a low resource language, so that step never fully happened. After the workshop in Padua this spring, where we spent four days talking about the Tibetan AI translation ecosystem, I kept coming back to this gap. A segmenter is the first step of almost every pipeline, and if it is wrong, everything after it is wrong too.

So Tsegment is three things, not one:

1. **A public test set.** 900 hand-cut sentences, 300 each of classical, modern and colloquial Tibetan. Nothing like this existed in the open before, which is why published scores for different tools could never be compared.
2. **Baselines.** Botok, a syllable splitter, and the Yasuoka BERT part-of-speech model, all scored on that same set the same way.
3. **A learned model.** A Tibetan BERT fine-tuned to tag each syllable as the start of a word or a continuation, with or without a fused particle.

## Writing the rules first

The hardest part was not the model. It was deciding what a word is.

Is སེམས་ཅན་ (sentient being) one word or two? What about ཁྱེད་རང (you)? Is a noun plus its number one word? Does a plural marker stand alone? Every annotator and every tool answers these differently, and that is why their scores do not line up.

I wrote Tsegment's rules down before cutting a single sentence, from Tibetan grammar rather than from any existing tool. A word is a lexical unit including its derivational suffixes. A lexicalized compound is one word. Free particles are separate words. Fused particles are split with a `+`. The main verb is separate from its auxiliaries. Every edge case that came up during review got logged with a date and a decision.

For the benchmark itself I used Claude to draft the cuts according to those rules, then reviewed them myself as a native speaker. The first 500 sentences I checked line by line. Out of 500, I accepted all 500, most with no changes, so I let the remaining 400 go in drafted to the same rules but unreviewed. They are marked that way in the data, and the scores are reported both on the reviewed subset and on the full set.

## The results

Boundary F1 on benchmark v1:

| Segmenter | Classical | Colloquial | Modern | All |
| :--- | ---: | ---: | ---: | ---: |
| Syllable (split at every tsek) | 0.776 | 0.833 | 0.753 | 0.779 |
| BERT-UPOS (Yasuoka) | 0.902 | 0.926 | 0.889 | 0.902 |
| Botok 1.1.7 | 0.954 | 0.940 | 0.899 | 0.925 |
| **Tsegment** | **0.969** | **0.992** | **0.969** | **0.975** |

Against Botok, Tsegment removes about two thirds of the boundary errors. The gain is biggest exactly where I expected it: modern and colloquial text, where context matters most and dictionaries fall short.

Two honest caveats. The benchmark follows Tsegment's own rules, so part of the gap to Botok is a difference in rules and not a Botok mistake. And the colloquial sentences in the benchmark were written by the same author as the colloquial training sentences, so that 0.992 is the most favourable number in the table. Real chat messages will score lower. On an outside test set with someone else's rules (Moore & Li's 99 Lhasa speech utterances), Tsegment still comes out ahead on whole words, which is the check I care about most.

## What actually went wrong along the way

The first model scored 0.98 on the dev set and looked great. Then I ran it on a few fresh sentences and it was splitting ཁྱེད་རང into two words and cutting English acronyms into single letters.

The training data came from around 550,000 human-reviewed chunks, but those were reviewed by many different people, and they did not agree with each other. ཁྱེད་རང was kept whole 219 times and split 1,007 times. དེ་དག was whole 8,907 times and split 16,875 times. In total, 18,123 words were cut both ways. The model had learned to guess which reviewer it was looking at, and on a short news sentence with no clues it just fell back to cutting everything.

The dev set had the same mix, which is why the 0.98 could not show the problem. I built word lists from the rules and from the data's own majority, rewrote about half of the training rows so each word was cut one way, and added news and colloquial sentences so the model had seen that register at all. Each retrain was checked on a separate dev set, and only then was the benchmark scored, once.

![How the model is built and tested](/blog/tsegment-how-it-is-built.png)

## Making it small

The model that scored 0.975 was a full 12-layer BERT, 434 MB, and ran at about 2,100 syllables per second on my laptop. Botok does 8,300. A segmenter that is four times slower than the tool it wants to replace is a hard sell.

So I distilled it. Four small students were trained to copy the big model's probabilities for every syllable, with the data's own labels mixed in. The one I kept is a 4-layer BERT with width 256: 10.9 million parameters, 44 MB. I set the rule before scoring: replace the large model if the small one lands within 0.005 of it on the benchmark.

It landed at 0.975. Identical. And it runs at about 33,500 syllables per second on a CPU, 16 times faster than its teacher and four times faster than Botok. That is the model you get from `pip install tsegment` today. The large one is still on the Hub under the `large` revision if you want it.

## Your own words

One more thing that came out of real use. The model sometimes cuts a name or a new loanword in two, because it has never seen it. Since version 0.2.0 you can hand it a list of words to keep whole:

```python
cut("ངས་ཡུ་ཊུབ་ལ་བལྟས་པ་ཡིན།", words=["ཡུ་ཊུབ་"])
# 'ང+ས་ ཡུ་ཊུབ་ ལ་ བལྟས་པ་ ཡིན །'
```

Fused particles still get split off a listed word, and the list does not look at context, so it is meant for names and terms, not everyday vocabulary.

## What is next

The code, the benchmark, the rules and the scores are all public under Apache-2.0 at [github.com/TenzDelek/Tsegment](https://github.com/TenzDelek/Tsegment), and the model is at [huggingface.co/tenzdelek/tsegment](https://huggingface.co/tenzdelek/tsegment). The benchmark still needs a second native annotator to cut a sample so we know the ceiling any tool can reach, and I want to share it with OpenPecha so other tools can be measured on it too.

If you work with Tibetan text and try it, I would like to hear where it cuts wrong. That is how the rules got better, and that is how the next version will too.

I will end on the part that makes me hopeful. Tibetan NLP has been held back less by the language than by missing pieces: no shared test set, no agreed rules for what a word is, no cheap learned model to build on. None of those gaps is deep. A benchmark took a few weeks and one native speaker. A segmenter that beats a decade of rules took one laptop and a public dataset. The same recipe works for part-of-speech tagging, named entities, spell checking and translation, and open projects like OpenPecha, BDRC and the Tibetan AI translation community now mean no one has to start from zero. Chinese and Thai went from dictionaries to learned models years ago. Tibetan is making that move now, in the open, and the next few years are going to be good ones for anyone who works with the language.

## References

- Nianwen Xue. 2003. [Chinese Word Segmentation as Character Tagging](https://aclanthology.org/O03-4002/). *International Journal of Computational Linguistics & Chinese Language Processing*, 8(1), 29–48.
- Richard Sproat and Thomas Emerson. 2003. [The First International Chinese Word Segmentation Bakeoff](https://aclanthology.org/W03-1719/). *Proceedings of the Second SIGHAN Workshop on Chinese Language Processing*, 133–143.
- Taku Kudo, Kaoru Yamamoto and Yuji Matsumoto. 2004. [Applying Conditional Random Fields to Japanese Morphological Analysis](https://aclanthology.org/W04-3230/). *Proceedings of EMNLP 2004*, 230–237.
- Choochart Haruechaiyasak, Sarawoot Kongyoung and Matthew Dailey. 2008. [A Comparative Study on Thai Word Segmentation Approaches](https://doi.org/10.1109/ECTICON.2008.4600388). *ECTI-CON 2008*, 125–128.
- Pattarawat Chormai, Ponrawee Prasertsom and Attapol Rutherford. 2019. [AttaCut: A Fast and Accurate Neural Thai Word Segmenter](https://arxiv.org/abs/1911.07056). arXiv:1911.07056.
- Botok, the dictionary-based Tibetan segmenter used as the main baseline: [github.com/OpenPecha/Botok](https://github.com/OpenPecha/Botok).
- Tsegment's own rules, baselines and full results: [docs/rules.md](https://github.com/TenzDelek/Tsegment/blob/main/docs/rules.md), [docs/baselines.md](https://github.com/TenzDelek/Tsegment/blob/main/docs/baselines.md), [docs/results.md](https://github.com/TenzDelek/Tsegment/blob/main/docs/results.md).
