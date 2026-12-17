# Hands-on AI

Learn AI by building it. An interactive website where you write real Python in the browser, train your own models, and use them on the page. There is nothing to install.

**Open the website: https://fshammasi.github.io/hands-on-ai/**

![The home page: a small neural network recognising a hand-drawn triangle](docs/home.png)

## What you can build

| Model | What you do with it |
|---|---|
| Spam detector | Type a message and see which words gave it away |
| House price predictor | Move sliders to price a home |
| Handwriting reader | Draw a digit and your neural network reads it |
| Maze robot | Move the walls and it learns the new maze |
| Film recommender | Rate films and get suggestions |
| Name inventor | Give it the first letters and it makes up names |
| Mini GPT | Train a small transformer that writes text |
| Document assistant | Chat with a live AI that answers from your notes |

Each model is built in 4 to 6 steps, and every step is checked.

## Also inside

- Three learning paths: new to coding, some Python, and working with AI
- 29 lessons, each with a visual lab, a coding exercise and sources to check
- Python from zero: ten small exercises, up to the numpy the builds use
- An expert track: autograd, a tokeniser, KV cache, LoRA, speculative decoding, DPO, calibration and conformal prediction
- 82 short exercises in total, including ten broken models to fix and eight blank-page challenges
- A map of 86 types of AI. Each one has a working demo, a three-step explanation, when to choose it, and the expert details
- A short Python example for nearly every type, most of which run on the page, and tables that compare similar methods
- A free Python playground and an AI studio
- A course helper on every page that explains terms, gives hints and explains errors
- Four themes to choose from
- Your progress saved to a file, so you can move it to another browser or device

It is for complete beginners and for experts who want to go deeper: it starts with a first line of code and goes as far as backpropagation through attention.

## The live AI

Most of the site needs no AI service. For the parts that talk to a live AI, the website offers a small open model (Qwen) that downloads once, about 600 MB, and runs on your own device. It is free and private, but it makes many mistakes.

## Run it on your computer

```
git clone https://github.com/fshammasi/hands-on-ai.git
cd hands-on-ai
python3 -m http.server 8000
```

Then open http://localhost:8000. You need an internet connection the first time, because Python and the code editor load from public CDNs.

## How it is made

Plain HTML, CSS and JavaScript, with no build step. Python runs in the browser with [Pyodide](https://pyodide.org), or with [Skulpt](https://skulpt.org) and a small numpy replacement when Pyodide cannot load. The handwritten digits come from the public UCI digits dataset. The houses, films and ratings are made up.
