'use strict';
/* Where each lesson's facts can be checked: [label, link] */
const SOURCES={
'what-is-ai':[["Google: What is machine learning?","https://developers.google.com/machine-learning/intro-to-ml/what-is-ml"]],
'history':[["Vaswani and others, Attention Is All You Need (2017)","https://arxiv.org/abs/1706.03762"],["Kaplan and others, Scaling Laws for Neural Language Models (2020)","https://arxiv.org/abs/2001.08361"],["Nobel Prize in Physics 2024","https://www.nobelprize.org/prizes/physics/2024/summary/"],["Google DeepMind: gold-medal standard at the Mathematical Olympiad (2025)","https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/"]],
'rules-vs-learning':[["scikit-learn guide: naive Bayes","https://scikit-learn.org/stable/modules/naive_bayes.html"],["Google: Rules of machine learning","https://developers.google.com/machine-learning/guides/rules-of-ml"]],
'nearest-neighbours':[["scikit-learn guide: nearest neighbours","https://scikit-learn.org/stable/modules/neighbors.html"]],
'regression':[["scikit-learn guide: linear models","https://scikit-learn.org/stable/modules/linear_model.html"]],
'gradient-descent':[["Stanford CS231n: Optimization","https://cs231n.github.io/optimization-1/"]],
'overfitting':[["scikit-learn guide: cross-validation","https://scikit-learn.org/stable/modules/cross_validation.html"],["Belkin and others, on double descent (2018)","https://arxiv.org/abs/1812.11118"]],
'measuring':[["scikit-learn guide: metrics and scoring","https://scikit-learn.org/stable/modules/model_evaluation.html"]],
'clustering':[["scikit-learn guide: clustering","https://scikit-learn.org/stable/modules/clustering.html"]],
'reinforcement':[["Mnih and others, Playing Atari with Deep Reinforcement Learning (2013)","https://arxiv.org/abs/1312.5602"]],
'neuron':[["Michael Nielsen, Neural Networks and Deep Learning (free book)","http://neuralnetworksanddeeplearning.com/"]],
'networks':[["Deep Learning (free book), chapter on deep networks","https://www.deeplearningbook.org/contents/mlp.html"]],
'vision':[["Stanford CS231n: Convolutional networks","https://cs231n.github.io/convolutional-networks/"],["Dosovitskiy and others, vision transformers (2020)","https://arxiv.org/abs/2010.11929"]],
'tokens':[["Sennrich and others, byte-pair encoding for text (2015)","https://arxiv.org/abs/1508.07909"]],
'embeddings':[["Mikolov and others, word2vec (2013)","https://arxiv.org/abs/1301.3781"]],
'attention':[["Vaswani and others, Attention Is All You Need (2017)","https://arxiv.org/abs/1706.03762"]],
'next-word':[["Brown and others, Language Models are Few-Shot Learners (2020)","https://arxiv.org/abs/2005.14165"]],
'training-llms':[["Ouyang and others, InstructGPT (2022)","https://arxiv.org/abs/2203.02155"],["DeepSeek-R1 (2025)","https://arxiv.org/abs/2501.12948"]],
'prompting':[["Claude docs: Prompt engineering","https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"],["Greshake and others, indirect prompt injection (2023)","https://arxiv.org/abs/2302.12173"]],
'rag-agents':[["Lewis and others, Retrieval-Augmented Generation (2020)","https://arxiv.org/abs/2005.11401"],["Yao and others, ReAct (2022)","https://arxiv.org/abs/2210.03629"]],
'image-generation':[["Ho and others, Denoising Diffusion Probabilistic Models (2020)","https://arxiv.org/abs/2006.11239"],["Rombach and others, latent diffusion (2021)","https://arxiv.org/abs/2112.10752"]],
'text-to-speech':[["van den Oord and others, WaveNet (2016)","https://arxiv.org/abs/1609.03499"],["Shen and others, Tacotron 2 (2017)","https://arxiv.org/abs/1712.05884"],["Ren and others, FastSpeech 2 (2020)","https://arxiv.org/abs/2006.04558"],["Wang and others, VALL-E (2023)","https://arxiv.org/abs/2301.02111"]],
'limits':[["Kalai and others, Why Language Models Hallucinate (2025)","https://arxiv.org/abs/2509.04664"],["Database of court cases with AI-invented citations","https://www.damiencharlotin.com/hallucinations/"]],
'everyday':[["U.S. Copyright Office: Copyright and Artificial Intelligence","https://www.copyright.gov/ai/"],["UNESCO: Guidance for generative AI in education and research","https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research"],["NIST: AI Risk Management Framework","https://www.nist.gov/itl/ai-risk-management-framework"],["C2PA: how content credentials work","https://c2pa.org/"]],
'fairness':[["Buolamwini and Gebru, Gender Shades (2018), the face analysis study","https://proceedings.mlr.press/v81/buolamwini18a.html"],["EU AI Act: dates when each rule applies","https://artificialintelligenceact.eu/implementation-timeline/"],["Kleinberg and others, why fairness goals conflict (2016)","https://arxiv.org/abs/1609.05807"]],
'search-planning':[["Russell and Norvig, Artificial Intelligence: A Modern Approach","https://aima.cs.berkeley.edu/"]],
'uncertainty':[["Scott Cunningham, Causal Inference (free book)","https://mixtape.scunning.com/"],["Angelopoulos and Bates, conformal prediction (2021)","https://arxiv.org/abs/2107.07511"]],
'efficiency':[["Dettmers and others, 8-bit transformers (2022)","https://arxiv.org/abs/2208.07339"],["Hu and others, LoRA (2021)","https://arxiv.org/abs/2106.09685"],["Hinton and others, distillation (2015)","https://arxiv.org/abs/1503.02531"]],
'production':[["Sculley and others, Hidden Technical Debt in Machine Learning Systems (2015)","https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html"]]};
const TOOLS=['Classification','Regression','Clustering','Reinforcement','Language model'];
const TOOLGAME=[['Predict how many ice creams a kiosk will sell tomorrow',1,'The answer is a number.'],['Decide whether a photo shows a ripe or unripe tomato',0,'The answer is one of two labels.'],['Discover types of shopper when nobody has defined any',2,'No labels exist, so you look for structure.'],['Teach a robot arm to stack blocks in a simulator',3,'It can try, fail and be rewarded many times.'],['Turn messy meeting notes into a clear summary',4,'Free text in, free text out.'],['Estimate the delivery time in minutes',1,'Minutes are a number.'],['Flag a card payment as normal or suspicious',0,'Two labels, learned from past cases.'],['Group thousands of news stories by topic with no topic list',2,'Clustering finds the groups first. A person names them.'],['Rewrite a legal letter in plain words',4,'A language model is built for this. Check the meaning afterwards.'],['Learn to play a new board game by playing itself',3,'Wins and losses are the reward.']];
const PROJECTS=[
{t:'Beat a spam filter',l:'No code',d:'Work like a data scientist using only the labs.',s:['In the <a href="#rules-vs-learning">spam lab</a>, write down the best score you can get with rules.','Write five spam and five normal messages of your own. Test each on the learner and note which ones fail.','For each failure, find the word that caused it.','Write three sentences: when would you choose rules, when learning, and what data you would collect next.']},
{t:'Fact-check an AI',l:'No code',d:'Measure how reliable an assistant is on a subject you know.',s:['Choose a topic you know well, such as your town, hobby or job.','Ask an AI assistant ten specific questions. Include two that cannot be answered.','Mark each reply right, wrong, or “admitted it did not know”.','Work out the share that was right. Did the confident tone match the score?','Ask the failed questions again with a source document pasted in. What changed?']},
{t:'Recognise handwriting',l:'Beginner Python',d:'Train a neural network on 1,797 small images of digits.',s:['Open a new notebook in <a href="https://colab.research.google.com" rel="noopener">Google Colab</a>, or use Python with scikit-learn installed.','Run the code and read the confusion matrix. Which digits get mixed up?','Change the hidden layer from 32 to 4, then to 128. Note the test accuracy each time.','Print a few wrong predictions and look at the images. Would you have got them right?'],
c:`from sklearn.datasets import load_digits
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

digits = load_digits()
X_train, X_test, y_train, y_test = train_test_split(
    digits.data / 16, digits.target, test_size=0.25, random_state=0)

model = MLPClassifier(hidden_layer_sizes=(32,), max_iter=600, random_state=0)
model.fit(X_train, y_train)

print("train:", model.score(X_train, y_train))
print("test: ", model.score(X_test, y_test))
print(confusion_matrix(y_test, model.predict(X_test)))`},
{t:'Compare three models properly',l:'Some Python',d:'Use cross-validation to choose a model without fooling yourself.',s:['Run the code. Each model is trained and tested five times on different splits.','Compare the averages and the spread. Is the gap between models bigger than the spread?','Add a fourth model, such as <code>KNeighborsClassifier</code>.','Missing a malignant tumour is worse than a false alarm. In this dataset malignant is class 0, so think about which score you would use instead of accuracy.'],
c:`from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
models = {
    "tree":     DecisionTreeClassifier(random_state=0),
    "forest":   RandomForestClassifier(random_state=0),
    "logistic": make_pipeline(StandardScaler(), LogisticRegression()),
}
for name, model in models.items():
    s = cross_val_score(model, X, y, cv=5)
    print(f"{name:9} mean {s.mean():.3f}  spread {s.std():.3f}")`},
{t:'Write a character-level language model',l:'Confident Python',d:'Train a next-letter network using nothing but NumPy.',s:['Run the code and watch the loss fall.','Replace the text with a few paragraphs of your own.','Raise <code>CONTEXT</code> from 3 to 5. Does the output look more like words?','Add a temperature to the sampling step.','Find the four parts you know: embedding, hidden layer, softmax and backpropagation.'],
c:`import numpy as np
rng = np.random.default_rng(0)

text = "the cat sat on the mat and the dog sat on the cat. " * 20
chars = sorted(set(text)); idx = {c: i for i, c in enumerate(chars)}
V, CONTEXT, E, H = len(chars), 3, 8, 48
data = np.array([idx[c] for c in text])
X = np.stack([data[i:len(data) - CONTEXT + i] for i in range(CONTEXT)], 1)
y = data[CONTEXT:]

emb = rng.normal(0, .1, (V, E))
W1 = rng.normal(0, .1, (CONTEXT * E, H)); b1 = np.zeros(H)
W2 = rng.normal(0, .1, (H, V));           b2 = np.zeros(V)

def forward(X):
    x = emb[X].reshape(len(X), -1)
    h = np.tanh(x @ W1 + b1)
    z = h @ W2 + b2
    p = np.exp(z - z.max(1, keepdims=True))
    return x, h, p / p.sum(1, keepdims=True)

for step in range(1500):
    b = rng.integers(0, len(X), 64)
    x, h, p = forward(X[b])
    if step % 300 == 0:
        print(step, "loss", -np.log(p[np.arange(64), y[b]]).mean().round(3))
    d = p.copy(); d[np.arange(64), y[b]] -= 1; d /= 64
    dh = (d @ W2.T) * (1 - h**2)
    dx = (dh @ W1.T).reshape(64, CONTEXT, E)
    W2 -= h.T @ d;  b2 -= d.sum(0)
    W1 -= x.T @ dh; b1 -= dh.sum(0)
    np.subtract.at(emb, X[b], dx)

out = "the"
for _ in range(80):
    p = forward(np.array([[idx[c] for c in out[-CONTEXT:]]]))[2][0]
    out += chars[rng.choice(V, p=p)]
print(out)`},
{t:'Distil a forest into a tiny network',l:'Advanced Python',d:'You can afford only 200 labels. Let a large model teach a small one.',s:['Run the code. The teacher has 300 trees. The student has one layer of 16 neurons.','Compare the student trained on 200 labels with the one that also learns from the teacher’s probabilities on unlabelled images. Is the gap bigger than the spread?','Drop to 60 labels. Why does distillation help less when the teacher is weak?','Replace the teacher’s probabilities with its single best guess. How much of the gain came from the soft labels?','Plot accuracy against student size, choose the point you would ship, and justify it.'],
c:`import numpy as np
from sklearn.datasets import load_digits
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPRegressor

X, y = load_digits(return_X_y=True); X = X / 16
X_pool, X_test, y_pool, y_test = train_test_split(X, y, random_state=0, stratify=y)

def student(X, targets, seed):
    m = MLPRegressor(hidden_layer_sizes=(16,), activation="tanh", max_iter=1500, random_state=seed)
    return (m.fit(X, targets).predict(X_test).argmax(1) == y_test).mean()

scores = {"teacher": [], "student alone": [], "distilled": []}
for seed in range(5):
    order = np.random.default_rng(seed).permutation(len(X_pool))
    labelled, unlabelled = order[:200], order[200:]
    one_hot = np.eye(10)[y_pool[labelled]]

    teacher = RandomForestClassifier(300, random_state=seed)
    teacher.fit(X_pool[labelled], y_pool[labelled])
    soft = teacher.predict_proba(X_pool[unlabelled])

    scores["teacher"].append(teacher.score(X_test, y_test))
    scores["student alone"].append(student(X_pool[labelled], one_hot, seed))
    scores["distilled"].append(student(X_pool[order], np.vstack([one_hot, soft]), seed))

for name, s in scores.items():
    print(f"{name:14} mean {np.mean(s):.3f}  spread {np.std(s):.3f}")`},
{t:'Build honest prediction intervals',l:'Advanced Python',d:'Use conformal prediction to attach guaranteed coverage to any model.',s:['Run the code and check that coverage lands near 90%.','Now check coverage separately for the lowest and highest predictions. Is it still 90% in each?','Make intervals adaptive: fit a second model to the absolute residuals, and scale the scores by it.','Shift the test inputs and watch coverage fail. Which assumption did you break?'],
c:`import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split

X, y = load_diabetes(return_X_y=True)
alpha, cover, width = 0.1, [], []
for seed in range(20):
    X_fit, X_rest, y_fit, y_rest = train_test_split(X, y, test_size=0.5, random_state=seed)
    X_cal, X_test, y_cal, y_test = train_test_split(X_rest, y_rest, test_size=0.5, random_state=seed)
    model = RandomForestRegressor(100, random_state=seed).fit(X_fit, y_fit)
    scores = np.sort(np.abs(y_cal - model.predict(X_cal)))
    k = int(np.ceil((len(scores) + 1) * (1 - alpha))) - 1
    q = scores[k]
    cover.append((np.abs(y_test - model.predict(X_test)) <= q).mean())
    width.append(2 * q)
print("target 0.90, achieved", round(np.mean(cover), 3), " width", round(np.mean(width), 1))`}];
const EXPERT=[['A classifier has 99% sensitivity and 99% specificity. Prevalence is 0.1%. Roughly what share of positives are real?',['9%','99%','50%'],'Per 100,000 people: 99 true positives and about 999 false ones, so 99/1,098 ≈ 9%.'],
['You standardise features on the full dataset, then split. What went wrong?',['Test statistics leaked into training','Nothing, because scaling does not use the labels','The features are now correlated'],'Fit preprocessing on the training split only.'],
['Doubling context length does what to naive self-attention compute?',['Quadruples it','Doubles it','Adds a constant'],'Every token attends to every token, so it is O(n²).'],
['Why divide by √d in attention?',['To stop large dot products from saturating softmax','To normalise the output length','To make every output vector have a length of exactly one'],'The variance of a dot product grows with d.'],
['Random forests decorrelate trees mainly by…',['Sampling features at each split','Pruning','Boosting residuals'],'The ensemble variance ρσ² + (1 − ρ)σ²/B falls as ρ falls.'],
['Validation AUC is high but predicted probabilities are far off. What do you need?',['Calibration, such as Platt or isotonic','More layers','A higher decision threshold for the positive class'],'AUC measures ranking only.'],
['Your LoRA has rank 16 on a 4,096 × 4,096 layer. How many trained weights?',['131,072','65,536','16,777,216'],'2 × 4,096 × 16 = 131,072.'],
['Controlling for a collider will…',['Create a spurious association','Remove confounding','Remove confounding between its two causes'],'Conditioning on a common effect opens a path between its causes.'],
['RLHF reward keeps rising while human ratings fall. This is…',['Reward over-optimisation','Underfitting','Vanishing gradients'],'The policy is exploiting errors in the reward model. Goodhart’s law in action.'],
['Which loss does logistic regression minimise?',['Cross-entropy, which is convex in the weights','Squared error, which is non-convex in the weights','Hinge loss'],'Convexity means any local minimum is global.'],
['An agent succeeds at each step 98% of the time. Over 50 independent steps?',['About 36%','About 98%','About 64%'],'0.98⁵⁰ ≈ 0.364.'],
['t-SNE shows two clusters far apart. What can you conclude about the distance?',['Very little','They are very different','They are twice as far as nearby ones'],'t-SNE preserves neighbourhoods, not global distances.'],
['Temperature goes to 0. Sampling becomes…',['Greedy decoding','Uniform','Beam search'],'All the mass moves to the highest logit.'],
['Why is a random split wrong for a demand forecast?',['The model trains on the future','It is too slow','It removes the trend'],'Use a time-based or rolling-origin split.'],
['Training loss falls smoothly, then suddenly becomes NaN. What do you check first?',['Learning rate and exploding gradients','The size of the test set','The random seed used for shuffling the data'],'Overflow in the weights or the loss is the usual cause. Lower the rate, clip gradients, and look for log(0).'],
['In LoRA, why does B start at zero?',['So training begins exactly at the base model','So that the two small matrices use less memory on the chip','So that A receives no gradient for the whole of training'],'BA is zero at the start. B gets a gradient at once, and then so does A.'],
['What does a KV cache save?',['Recomputing keys and values for earlier tokens','Loading the model weights from disk for each new request','Storing answers so that repeated questions are free'],'Only the new token’s query, key and value are computed at each step.'],
['With speculative decoding done correctly, the output distribution…',['Matches the large model exactly','Matches the small draft model, which is why it is faster','Lies halfway between the small and the large model'],'The accept-reject rule corrects for the draft.'],
['The base rate of fraud is 0.1%. Which curve tells you most?',['Precision-recall','ROC, because it does not depend on the threshold','The training loss over time'],'ROC can look excellent while nearly every alarm is false.'],
['Your model was tested on 50 comparisons and won 29. What can you claim?',['Nothing firm yet. The interval includes 50%','It is better, because 58% is clearly more than half','It is 8 percentage points better than the old one'],'You need far more comparisons for a difference of that size.'],
['Why use group-wise splits for medical images?',['One patient’s images could land in both sets','It makes each training epoch run noticeably faster','Because a hospital must keep equal numbers of each disease'],'Otherwise the model can recognise the patient instead of the disease.'],
['Conformal prediction at 90% promises…',['90% coverage on average, if the data is exchangeable','90% coverage for each individual input, whatever the data','That the model is right in 90% of all cases'],'The guarantee is an average over new cases from the same source.'],
['Doubling both the width and the depth of an MLP does roughly what to its parameters?',['Multiplies them by 8','Multiplies them by 4','Doubles them'],'Weights per layer grow with width squared, and there are twice as many layers: 4 × 2 = 8.'],
['Layer norm is preferred to batch norm in transformers mainly because…',['It does not depend on the other examples in the batch','It has no learned parameters, so it is faster to train','It removes the need for residual connections'],'Text has variable lengths and generation often runs with one example at a time.'],
['In gradient boosting, each new tree is fitted to…',['The negative gradient of the loss','A random sample of the original labels','The predictions of the best tree so far'],'For squared error, that is simply what is still wrong.'],
['Your RAG system gives a fluent but wrong answer. What do you check first?',['Whether the right passage was retrieved','Whether the temperature was set high enough','Whether the model has enough parameters'],'Measure retrieval by itself before you blame the generator.'],
['An AI judge prefers the first answer 65% of the time, whichever it is. What do you do?',['Swap the order and average both results','Trust it, because a strong preference shows confidence','Remove the first answer from every comparison'],'Position bias is common in AI judges. Length bias is worth checking too.'],
['INT4 weights for a 70B model need about…',['35 GB','70 GB','280 GB'],'70 billion × 4 ÷ 8 = 35 billion bytes, before the KV cache.'],
['Why can accuracy fall when you drop rows with missing values?',['The rows left over may not be typical','Because missing values hold the largest numbers','Because models need a fixed number of rows'],'Dropping rows is safe mainly when values are missing completely at random.'],
['Importance of a feature drops to near zero after you add a copy of it. Why?',['The two copies share the credit','The feature never mattered, and the copy revealed it','The copy introduced random noise into the model'],'Correlated features split importance, so a low score does not mean useless.']];
const GLOSS=`Phoneme|A basic sound of a language. “Ship” has three: sh, i, p.|text-to-speech
Prosody|The melody of speech: which sounds are longer, louder or higher.|text-to-speech
Text to speech (TTS)|Turning written words into a voice that you can hear.|text-to-speech
Anomaly detection|Finding the rare cases that do not look like the others, such as a stolen card being used.|ai-anomaly
API (application programming interface)|A fixed way for one program to ask another for something, such as sending a text and getting back a label.|ai-deployment
Batch job|Work done in one go at a set time, such as scoring all customers every night.|ai-deployment
Chip layout|Deciding where the parts of a computer chip go, so that the wires are short.|ai-optimisation
Coding agent|An AI that reads a project, changes the code, runs the tests and tries again.|ai-agentic
Computer use|An AI that works with a screen, mouse and keyboard as a person does.|ai-agentic
Drug discovery|The search for molecules that could become medicines. AI picks the promising ones to test in the lab.|ai-science
Few-shot learning|Learning something new from only a handful of examples.|ai-meta-learning
Gene finding|Marking which parts of a long DNA sequence are genes.|ai-hmm
Outlier|A value far away from the others. It may be a mistake, or the most interesting case.|ai-dbscan
Single-cell biology|Measuring thousands of genes in each single cell, then grouping cells that behave alike.|ai-umap
Speaker recognition|Telling who is talking from the sound of the voice.|ai-gmm
Time series|Values measured one after another over time, such as hourly temperatures.|ai-forecasting
Topic discovery|Grouping documents by the words they share, without naming the topics first.|ai-unsupervised
Triage|Deciding who needs help first.|ai-decision-tree
A/B test|Showing two versions to two random groups of people and comparing the results.|production
AlphaFold|A model from Google DeepMind that predicts the 3D shape of a protein from its sequence. Its work shared the 2024 Nobel Prize in Chemistry.|ai-science
Constraint|A rule that a solution is not allowed to break.|ai-constraints
CTC (connectionist temporal classification)|A way to turn one letter per slice of sound into a word, by merging repeats and removing blanks.|ai-asr
Dijkstra’s algorithm|A method that finds the shortest route by always opening the nearest place next.|ai-dijkstra
Diffusion transformer|A diffusion model whose network is a transformer. Many image and video generators use one.|image-generation
EfficientNet|A family of image networks that grow in depth, width and picture size together, to be accurate for their size.|ai-resnet
Entity extraction|Finding the names of people, places, dates and amounts in a text.|ai-nlp
Expert system|A program that copies a specialist’s decisions with many if-then rules.|ai-symbolic
Gaussian splatting|Building a 3D scene from millions of soft coloured blobs.|ai-splatting
Ground truth|The answer that is accepted as correct, used to score a model.|measuring
IoU (intersection over union)|A score for how well two shapes match: the shared area divided by the total area.|ai-detection
Knowledge graph|Facts stored as a network: things are joined by named links, such as “Rome, capital of, Italy”.|ai-symbolic
Mamba|A state space model that decides from the input what to keep in its memory.|ai-ssm
Mel spectrogram|A picture of sound: time runs across, pitch runs up, and brightness shows loudness.|ai-asr
Mesh|A 3D surface made of many small flat triangles, as used in games and 3D printing.|ai-splatting
Motion capture|Recording how a person moves and using it to move a digital figure. AI can do it from ordinary video.|ai-video-3d
NeRF (neural radiance field)|A network that learns a scene’s colour and density from photos, so it can be seen from new angles.|ai-nerf
Neuromorphic chip|A chip built like a brain, with neurons that send pulses and rest when nothing happens.|ai-snn
NPU (neural processing unit)|A small chip in phones and laptops made to run neural networks with little power.|ai-hardware
Object detection|Finding each object in a picture and drawing a named box around it.|ai-detection
OCR (optical character recognition)|Turning a picture of text into text that you can edit and search.|ai-computer-vision
Perceptron|A single artificial neuron that answers yes or no.|ai-perceptron
QLoRA|LoRA with the frozen model stored in 4 bits, so that it fits on a smaller graphics card.|ai-lora
ResNet|A deep image network with shortcuts around its layers.|ai-resnet
RLAIF (reinforcement learning from AI feedback)|Like RLHF, but another AI judges the replies by following written principles.|ai-rlhf
SAT solver|A program that finds true-or-false values that satisfy a long list of rules, or proves that none exist.|ai-constraints
Segmentation|Giving every pixel of a picture a label, which makes exact outlines.|ai-segmentation
Speech recognition|Turning speech into text. It is also called ASR.|ai-asr
State space model|A network that reads a sequence while keeping a summary of fixed size.|ai-ssm
Text-to-video|Making a short film clip from a written description.|ai-video-3d
TPU (tensor processing unit)|Google’s chip built only for the sums that neural networks need.|ai-hardware
Upscaling|Making a small picture larger and filling in likely detail.|ai-gan
Vocoder|The part of a speech system that turns a plan of the sound into a real sound wave.|text-to-speech
Voice assistant|A program you talk to. It joins speech to text, a language model and text to speech.|ai-asr
Voice cloning|Making a computer voice that sounds like a certain person, sometimes from a few seconds of audio.|ai-tts
YOLO (you only look once)|A family of fast object detectors that find all the boxes in one pass.|ai-detection
AdaBoost|The first popular boosting method. It gives more weight to the rows that earlier models got wrong.|ai-boosting
Alpha-beta pruning|Skipping moves in a game search that cannot change the decision.|ai-game-search
BERT|A transformer that reads a whole sentence at once, in both directions. It is used to understand text, not to write it.|attention
CatBoost|Gradient boosting that handles categories, such as city names, without leaking the answer.|ai-catboost
Classifier-free guidance|A dial in image generators that sets how strictly the picture follows the prompt.|image-generation
Conformal prediction|A way to turn any model’s answer into a range that contains the truth as often as you choose, such as 90% of the time.|uncertainty
Cosine similarity|A score for how closely two lists of numbers point in the same direction.|embeddings
Cross-entropy|The usual error for choosing between categories. It is high when the model gave the right answer a low chance.|next-word
DBSCAN|A grouping method that follows crowded areas of any shape and marks lonely points as noise.|ai-dbscan
Deep Q-network (DQN)|Reinforcement learning where a neural network estimates how good each action is, in place of a table.|reinforcement
Double descent|When the test error rises and then falls again as a model becomes very large.|overfitting
Elbow|The bend in a chart of error against number of groups. It suggests how many groups to use.|clustering
Gaussian mixture|A grouping method that describes data as overlapping clouds and gives each point a chance of belonging to each.|ai-gmm
GPTQ|A method for storing a trained language model in about 4 bits per weight while losing little quality. AWQ is a similar one.|efficiency
Gradient boosting|Boosting where each new small tree is trained on the errors that remain.|ai-boosting
IDF (inverse document frequency)|A score that makes rare words count more than common ones in a search.|rag-agents
K-means++|A way to place the starting centres far apart, so that K-means ends in a better result.|ai-kmeans
Latent diffusion|Diffusion that works on a compressed version of the picture, which makes it much cheaper.|image-generation
LightGBM|A very fast form of gradient boosting, made for large tables.|ai-lightgbm
Linearly separable|Two groups that a single straight line can split without mistakes.|neuron
Minimax|Choosing the move with the best result, assuming the opponent replies as well as possible.|ai-game-search
Monte Carlo tree search|Choosing a move by playing many quick trial games, mostly along the promising lines.|ai-mcts
N-gram model|A simple language model that counts which word usually follows the last few words.|next-word
PCA (principal component analysis)|Turning many columns into a few new ones that keep as much of the spread as possible.|ai-pca
Policy gradient|Reinforcement learning that adjusts the choice of actions directly, making rewarded ones more likely.|reinforcement
PPO (proximal policy optimisation)|A popular policy gradient method that limits how much the behaviour can change in each step.|reinforcement
Re-rank|A second, more careful sort of the search results before the best ones are used.|rag-agents
Residual connection|A shortcut that adds a layer’s input to its output, so that very deep networks can still learn.|networks
ROC curve|A chart of caught cases against false alarms for every cut-off. The area under it (AUC) is 1 for a perfect model and 0.5 for guessing.|measuring
Shadow mode|Running a new model on live data without using its answers, to check it safely.|production
Simulated annealing|A search that sometimes accepts a worse step early on, so that it does not get stuck.|ai-optimisation
Stochastic gradient descent|Training with a small random part of the data for each step, in place of all of it.|gradient-descent
Support vector machine|A classifier that looks for the widest gap between two groups.|ai-svm
System prompt|Fixed instructions that an app gives the model before the user’s message.|prompting
Training-serving skew|When a feature is calculated one way in training and another way in live use.|production
Vision transformer|A transformer that cuts a picture into patches and reads them like words.|vision
Word2vec|An early method that gives each word one list of numbers, learned from the words around it.|embeddings
XGBoost|Gradient boosting with a penalty for complexity, so that every split must earn its place.|ai-xgboost
Adam|A popular way to train that gives every weight its own step size.|gradient-descent
Aleatoric and epistemic uncertainty|Noise in the world that data cannot remove, and the model’s own ignorance, which more data can reduce.|uncertainty
Backdoor path|A hidden route that makes two things move together without one causing the other.|uncertainty
Boosting|Building many small trees in a row, each fixing the mistakes of the ones before.|overfitting
Causal mask|The rule that stops a language model from looking at words that come later.|attention
Content credentials|A signed history attached to a picture or video, showing how it was made.|everyday
Decision tree|A model that asks a chain of yes/no questions learned from data.|overfitting
Direct preference optimisation (DPO)|A way to teach a model people’s preferences without a separate reward model.|training-llms
Drift|When live data slowly stops looking like the training data.|production
Dropout|Switching off random neurons during training, to fight overfitting.|networks
F1 score|One number that combines precision and recall.|measuring
Filter|A small grid of weights that slides over a picture looking for one pattern.|vision
Heuristic|A quick estimate that tells a search where to look first.|search-planning
Interpretability|The study of what happens inside a model, and why it gives an answer.|networks
Layer normalisation|Pulling the numbers in a layer back to an average of 0 and a spread of 1, so training stays stable.|attention
MAE and RMSE|Two averages of how far number predictions miss. RMSE punishes big misses more.|measuring
Model Context Protocol (MCP)|A shared standard for connecting AI models to tools and data.|rag-agents
Multi-head attention|Several attention steps side by side, each free to follow something different.|attention
Normal distribution|The bell-shaped curve that many measurements follow.|uncertainty
Perplexity|Roughly how many options a language model is hesitating between. Lower is better.|next-word
Proxy|A column that quietly stands in for another, such as postcode for income.|fairness
Pruning|Removing weights or branches that hardly matter.|efficiency
Q-learning|Learning a score for every action in every situation, from rewards.|reinforcement
Quantisation|Storing weights with fewer bits, so a model is smaller and faster.|efficiency
Query, key and value|What a word is looking for, what it offers, and what it passes on.|attention
Random forest|Many varied decision trees that vote.|overfitting
Regularisation|A penalty that keeps a model simple, to fight overfitting.|overfitting
ReLU|An activation that passes positive numbers and turns negative ones into 0.|neuron
Reward hacking|Earning the reward without doing what was meant.|reinforcement
Scaling laws|The finding that language models improve smoothly with more size, data and computing.|history
Semantic search|Search by meaning instead of exact words.|embeddings
Sigmoid|An S-shaped curve that turns any number into a value between 0 and 1.|neuron
Softmax|Turns a list of scores into chances that add up to 1.|next-word
Speculative decoding|A small model drafts words and a large one checks them, which is faster.|efficiency
Sycophancy|When a model agrees with you to please you.|limits
Top-k and top-p|Two ways to limit which words a model may choose from.|next-word
Activation function|The rule that decides how strongly a neuron fires, such as ReLU or sigmoid.|neuron
Agent|An AI system that works towards a goal in a loop, choosing tools and reacting to results.|rag-agents
AI (artificial intelligence)|Getting computers to do tasks that seem to need intelligence.|what-is-ai
AI-generated content label|A mark or signed record showing that AI made or changed a picture, video or text.|everyday
Alignment|Making sure an AI system does what people actually intend.|fairness
Attention|A mechanism that lets each token weigh how relevant the others are.|attention
Backpropagation|Working out how much each weight contributed to the error, layer by layer from the end.|networks
Bias (in data)|Systematic unfairness or distortion that a model picks up from data or design.|fairness
Bias (in a neuron)|A number added to the weighted sum that shifts how easily the neuron fires.|neuron
Classification|Predicting a category, such as spam or fine.|nearest-neighbours
Clustering|Grouping similar items when no labels exist.|clustering
CNN (convolutional neural network)|A network that slides learned filters across an image.|vision
Confusion matrix|A table of right and wrong predictions, split by type.|measuring
Context window|The maximum number of tokens a model can consider at once.|tokens
Cross-validation|Testing a model several times on different held-out parts of the data.|overfitting
Data leakage|When information about the answer slips into the training inputs.|overfitting
Deepfake|A realistic fake of a real person’s face or voice, made with AI.|everyday
Deep learning|Machine learning with neural networks that have many layers.|networks
Diffusion model|A model that creates images by removing noise step by step.|image-generation
Embedding|A list of numbers that represents meaning, so similar things are close.|embeddings
Epoch|One full pass through the training data.|gradient-descent
Feature|An input measurement that a model uses, such as size or age.|nearest-neighbours
Calibration|How well a model’s confidence matches how often it is right.|measuring
Few-shot prompting|Including a few worked examples in a prompt.|prompting
Fine-tuning|Training an existing model further on a smaller, specific dataset.|training-llms
Generative AI|Models that create new text, images, audio or code.|what-is-ai
GPU|A chip that does many simple sums at once, which suits neural networks.|history
Gradient descent|Improving a model by repeatedly stepping in the direction that lowers the error.|gradient-descent
Hallucination|A false statement that a model presents as fact.|limits
Hyperparameter|A setting you choose before training, such as the learning rate or K.|gradient-descent
Inference|Using a trained model to get answers, as opposed to training it.|training-llms
Knowledge cutoff|The date where a model’s training data ends.|training-llms
KV cache|Saved results for earlier tokens, so a language model does not recompute them for each new one.|attention
Label|The correct answer attached to a training example.|nearest-neighbours
Learning rate|The size of each step during training.|gradient-descent
LLM (large language model)|A very large neural network trained to predict the next token of text.|next-word
LoRA|A cheap way to adapt a large model by training two small matrices beside its frozen weights.|efficiency
Loss|One number that says how wrong a model is. Training lowers it.|regression
Machine learning|Building systems that improve from examples instead of hand-written rules.|rules-vs-learning
Multimodal|Able to work with more than one kind of data, such as text and images.|image-generation
Neural network|Layers of simple connected units that learn from data.|networks
Overfitting|Memorising the training data and failing on new data.|overfitting
Parameter|A number inside a model that training adjusts. Weights and biases are parameters.|regression
Precision|Of the items flagged, the share that really were positive.|measuring
Pretraining|The first, largest training stage of a language model.|training-llms
Prompt|The text you give a model.|prompting
Prompt injection|Hidden instructions in content that try to hijack a model.|prompting
RAG (retrieval-augmented generation)|Fetching relevant documents and giving them to the model before it answers.|rag-agents
Recall|Of the items that are really positive, the share that was found.|measuring
Regression|Predicting a number, such as a price.|regression
Reinforcement learning|Learning from rewards for actions.|reinforcement
RLHF|Reinforcement learning from human feedback: tuning a model towards answers people prefer.|training-llms
Supervised learning|Learning from examples that come with the right answer.|nearest-neighbours
Temperature|A setting that makes generated text more predictable (low) or more varied (high). Low does not mean more truthful.|next-word
Test set|Data kept hidden during training and used to judge the model fairly.|overfitting
Token|A chunk of text, often a word or part of a word.|tokens
Transfer learning|Reusing what a model learned on one task for another.|vision
Transformer|The attention-based network design behind modern language models.|attention
Underfitting|When a model is too simple to capture the pattern.|overfitting
Unsupervised learning|Finding structure in data that has no labels.|clustering
Weight|A number that sets how much an input matters to a neuron.|neuron`.split('\n').map(l=>l.split('|')).sort((a,b)=>a[0].localeCompare(b[0]));
if(typeof module!=='undefined')module.exports={PROJECTS,GLOSS};
