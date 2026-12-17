'use strict';
/* The same explanation for every AI type: id | step 1 | step 2 | step 3 | when to choose it (or why it matters) */
const HOW=Object.fromEntries(`ani|People choose one kind of task and collect examples or write rules for it.|The system is trained and tested on that task only.|It works well inside that task and fails outside it, often without noticing.|It tells you what to expect: judge a system on your own task, not on how clever it seems elsewhere.
agi|Today’s systems must be trained or instructed for each new kind of work.|A general system would carry what it knows from one field into another, as people do.|It would then learn an unfamiliar job from little help. No agreed test for this exists yet.|Companies and governments plan around it, so it helps to know that it is a goal and not a product.
asi|The idea starts from a machine that matches people at every task.|If it could also improve its own design, each version might build a better one.|Nobody knows whether this would happen, how fast, or where it would stop.|It is the reason researchers study how to keep powerful systems under human control before they exist.
symbolic|An expert’s knowledge is written down as facts and if-then rules.|An engine compares the facts with every rule and adds whatever follows.|It repeats until nothing new appears, and can list the rules it used.|The logic is known, must be exact, and must be explained, as in tax or safety checks.
agentic|You give a language model a goal and a list of tools it may use.|It picks one action, your software runs it, and the result goes back to the model.|It decides the next action from what it has seen, until the goal is met or a limit stops it.|The steps cannot be known in advance. If they can, a fixed sequence is cheaper and safer.
embodied|Sensors such as cameras and touch give a partial, noisy view of the world.|The system estimates where things are and chooses a movement.|It moves, senses the result, and corrects itself many times a second.|The job needs physical action, and you can practise safely, often in a simulator first.
supervised|Collect examples and write the right answer, the label, next to each one.|The model guesses each answer, measures its error, and adjusts itself to reduce it.|Test it on examples it has never seen, to check that it learned and did not memorise.|You have past examples with known answers and want the same answer for new cases.
unsupervised|Collect data without any answers attached.|The method looks for structure: points that sit together, or columns that rise together.|A person studies what it found and decides whether it means anything.|You want to explore data, or labels do not exist.
self-supervised|Take raw data, such as text, and hide a part of it.|The model predicts the hidden part. The data itself holds the right answer.|After billions of such puzzles its inner numbers are useful for many other tasks.|You have a great deal of raw data and few labels, and will adapt the model afterwards.
semi-supervised|Label a small number of examples by hand.|The model learns from them, then guesses labels for similar unlabelled examples.|It keeps the guesses it is confident about and trains again on the larger set.|Data is plentiful but each label is expensive, and similar items usually share a label.
rl|An agent looks at its situation and tries an action.|The world answers with a reward or a penalty, sometimes much later.|Actions that led to more reward become more likely, while some random tries keep it exploring.|You can practise cheaply, as in a game or simulator, and can say what counts as success.
rlhf|The model writes two replies, and a person marks the better one. In RLAIF another AI judges, following written principles.|A second model, the reward model, learns to predict those choices.|The first model is trained to score well with it, while staying close to how it was.|Quality is easy to judge but hard to write down, such as being helpful and polite.
transfer|Take a model already trained on a large general dataset.|Keep its early layers, which detect general patterns, and replace or adjust the last ones.|Train briefly on your own small dataset with small steps, so the old knowledge is not wiped out.|You have hundreds of examples, not millions, and a related model already exists.
lora|Freeze every weight of the big model, so nothing in it can change.|Beside each large matrix, add two thin ones. Multiplied together they make a small correction.|Train only the thin ones. QLoRA also stores the frozen weights in 4 bits to save memory.|You want to adapt a large model on one graphics card, or keep several small add-ons for one model.
federated|A server sends the current model to many devices.|Each device trains it on its own private data and returns only the changes.|The server averages the changes into a better shared model and repeats.|The data is too private or too large to move, and many devices hold useful examples.
active-learning|Train a first model on a few labelled examples.|Let it score the unlabelled ones and pick those it is least sure about.|A person labels only these, the model trains again, and the loop repeats.|Labelling needs an expert’s time, and you have far more examples than you can label.
online-learning|The model makes a prediction for each new example as it arrives.|When the true answer comes in, it makes one small correction.|It moves on without storing everything, so it can follow a changing world.|Data never stops arriving and yesterday’s patterns go out of date.
meta-learning|Prepare many small tasks, each with only a few examples.|The model adapts to each task, and is scored on how well it did after adapting.|Training improves its starting point, so that a few examples are enough for the next task.|You will meet many similar tasks, each with very little data.
distillation|Train a large, accurate teacher model.|Record its full answers: “80% cat, 15% fox” says more than “cat”.|Train a small student to give the same answers.|The large model is good enough but too slow or costly to run.
dijkstra|Give the start a distance of 0 and every other place “unknown”.|Open the nearest place not yet settled. Its distance is final, because every other way is already longer.|Update its neighbours if going through it is shorter, and repeat.|You need the shortest route to many places, or have no good hint about the direction. Road lengths must not be negative.
pathfinding|Keep two numbers for every place: the distance travelled, and an estimate of the distance left.|Always open the place with the smallest total. The estimate pulls the search towards the goal.|When the goal is opened, follow the links back. The route is the shortest if the estimate never exaggerates.|You want one route to one goal, and can estimate the distance left, for example in a straight line.
game-search|List every move you could make, then every reply, and so on.|Score the final positions: a win is good, a loss is bad.|Work back: you pick the highest score, and your opponent is assumed to pick the lowest.|Two sides take turns, nothing is hidden, and the game is small or can be cut short with an estimate.
mcts|From the current position, follow the moves that look best so far, with a bonus for those rarely tried.|Add one new position and play on quickly to the end, or ask a neural network to judge it.|Send the result back up the path. After many rounds, play the most visited move.|The game is too large to search fully, as in Go, but it is quick to simulate.
optimisation|Start with any complete plan and measure its cost.|Make a small change, such as swapping two stops, and keep it if the plan improves.|Simulated annealing also accepts some worse steps early on, to escape a plan that is only locally best.|There are too many plans to check and a very good answer is good enough.
linear-programming|Write what you decide as numbers, such as how many cakes and loaves to bake.|Write the goal and every limit as straight-line sums. The limits fence off a shape of allowed plans.|If a best plan exists, one sits at a corner of that shape, so the solver moves from corner to corner.|The goal and limits are simple sums, and you want a plan that is proven best.
constraints|List the unknowns, the values each may take, and the rules between them.|Fill in one value, then cross out every value it rules out elsewhere.|If something has no values left, go back and try another. SAT solvers do this with true-or-false rules.|Any answer that obeys all the rules will do, as in timetables and Sudoku.
evolution|Create a group of random solutions and score each one.|Keep the fittest, combine them, and add small random changes.|Repeat for many generations, and the average score climbs.|You can score a solution but have no formula telling you how to improve it.
bayes-net|Draw an arrow from each cause to its effects.|Give each effect a table: how likely is it for each combination of causes?|When you observe something, update the probability of everything connected to it.|You understand the causes, data is limited, and you must reason with missing information.
hmm|Assume a hidden state, such as the weather, that changes step by step.|Give the odds of moving between states, and the odds of each signal in each state.|Combine both to find the most likely hidden states behind the signals you saw.|You see noisy signals over time and want the simple states behind them.
fuzzy|Turn a measurement into degrees: 24°C is 60% “warm” and 20% “hot”.|Apply rules written in words, such as “if warm, run the fan at medium”.|Blend the rules by how true each one is, which gives one smooth output.|An expert can describe the control in words and you want smooth behaviour.
causal|Draw what you believe causes what, including things that affect both sides.|Find the common causes that could fool you, and compare only cases where those are equal.|What remains is an estimate of the effect. A random experiment is the surest way to get it.|You need to decide whether to act, not only to predict what will happen.
linear|Give every input a weight, add up the weighted inputs, and add a starting value.|Measure the gap between the line and each point, and square it so big misses count more.|Choose the weights that make the total of those squares as small as possible.|You predict a number, the pattern is roughly straight, and you want to explain every weight.
logistic|Add up the weighted inputs, exactly as in linear regression.|Pass the total through an S-curve, which turns any number into a chance from 0 to 100%.|Choose the weights that give the real outcomes the highest chance, then pick a cut-off for yes or no.|You want a yes-or-no answer with a probability, and reasons you can explain.
svm|Place every example as a point, and look for a border between the two classes.|Choose the border with the widest empty street on both sides. Only the nearest points decide it.|For curved borders, a kernel compares points as if they had more dimensions. C sets how many mistakes are allowed.|You have a small or medium dataset with many columns and a fairly clean gap.
knn|Store all the labelled examples. There is no training step.|For a new case, measure its distance to each stored example and take the K closest.|They vote on a category, or you average their values for a number.|You want a quick baseline, and “similar things have similar answers” is true for your data.
naive-bayes|Count how often each clue, such as a word, appears in each class.|For a new case, start with how common each class is, then multiply by the odds of every clue.|The class with the highest result wins. It is called naive because it treats clues as unrelated.|You sort text, have little data, or need something very fast.
decision-tree|Try every possible question, such as “income above 3,000?”, on the training data.|Keep the question that leaves the two sides least mixed, then repeat inside each side.|Stop at a set depth or group size. A new case follows the questions down to an answer.|People must be able to read and check the decision.
random-forest|Give each tree its own random sample of the rows, drawn with repeats.|At every question, let the tree choose from a random handful of columns, so the trees differ.|All trees answer. Take the majority for a category, or the average for a number.|You want a strong first model on a table with very little tuning.
boosting|Start with one simple guess for everyone, such as the average.|Measure what is still wrong for each row, and train a small tree to predict that error.|Add a small part of its answer to the total, then repeat with the new errors.|You have a table, want high accuracy, and can spend time choosing the number of rounds.
xgboost|For each row, work out which way the prediction should move and how sharply the error curves.|Score every possible split by how much error it removes, minus a penalty. Remove splits that do not pay.|Shrink the value in every leaf, add the tree to the team, and repeat. Missing values go to the side that helps most.|You want top accuracy on a table and control over overfitting.
lightgbm|Sort every column into at most 255 bins, so there are far fewer splits to test.|Always split the leaf that removes the most error, wherever it is, instead of filling level by level.|Pay more attention to rows with large errors and bundle columns that are rarely filled together.|You have hundreds of thousands of rows or more, or need to train often.
catboost|Shuffle the rows and treat them as if they arrived one at a time.|Replace each category with the average result of the earlier rows that share it, never its own.|Build balanced trees that ask the same question across a whole level, which makes them fast to run.|Many columns are categories, such as city, shop or brand, and you want good results with default settings.
kmeans|Choose K, the number of groups, and place K centres, spread apart.|Give every point to its nearest centre, then move each centre to the average of its points.|Repeat until nothing changes. Run it a few times, because the start affects the result.|You know roughly how many groups you want, and they are round and of similar size.
hierarchical|Start with every item as its own group.|Join the two closest groups, and write down how far apart they were.|Continue until one group is left. Cut the tree at any height to get the groups.|You want to see groups inside groups, or do not know how many to expect. Best below a few thousand items.
dbscan|Choose a radius, and how many neighbours make a place crowded.|Any point with enough neighbours starts a group, and all points within reach join it.|The group grows through crowded places. Points that nobody reaches are marked as noise.|Groups have odd shapes, you do not know how many there are, or the data has outliers.
gmm|Assume the data comes from K oval clouds, and guess where they are.|For each point, work out the chance that each cloud produced it.|Move and reshape each cloud to fit the points it probably owns, and repeat until it settles.|Groups overlap, and you would rather have “70% A, 30% B” than a hard answer.
pca|Centre the data, and put all columns on the same scale if their units differ.|Find the direction in which the points spread out most, then the next one at a right angle to it.|Keep the first few directions and describe each point by its position along them.|You have many related columns and want fewer of them, without labels.
tsne|For every point, turn distances into “how likely are you my neighbour?”. The perplexity sets how many neighbours count.|Scatter the points on a flat page and measure the same thing there.|Pull and push the points until both match. Close neighbours matter far more than distant ones.|You want to see whether groups exist in complex data. Use it for looking, not as input to another model.
umap|Link every point to its nearest neighbours, with stronger links for closer ones.|Place the points on a flat page, starting from a rough layout of that network.|Linked points pull together and random other points push apart, until the map settles.|You want a map of a large dataset, faster than t-SNE, and may need to add new points later.
perceptron|Multiply each input by its weight and add everything up, with a starting value called the bias.|Answer yes if the total is above zero, and no otherwise.|After a wrong answer, move the weights a little towards the right one. After a right answer, change nothing.|You want to understand what one neuron does, or the two groups can be split by a straight line.
mlp|Join neurons into layers. Every neuron receives all the outputs of the layer before.|Pass each sum through a curve such as ReLU. Without it, many layers would act like one.|Training sends the error backwards through the layers and corrects every weight a little.|Inputs are plain numbers with no order or picture structure, or you need a building block.
cnn|Slide a small grid of weights, a filter, over the image and note where its pattern appears.|Stack layers: the first find edges, the next find shapes, the later ones find whole objects.|Shrink the picture along the way and turn the final patterns into an answer.|You work with images or other grids, especially with modest data or small devices.
resnet|Each block learns a small change to its input, not a whole new picture of it.|A shortcut carries the input around the block and adds it to the result.|In training the error travels back along the same shortcuts, so early layers still get a strong signal.|You need an accurate image model, usually starting from a trained one such as ResNet-50.
rnn|Read the first item and write a summary of it into a small memory.|For each next item, mix it with the memory, using the same weights every time.|After the last item, use the memory to give the answer.|Sequences are short and the model must be tiny. Otherwise choose an LSTM, GRU or transformer.
lstm|Keep two memories: a long-term one and a short-term one.|Three gates, each between 0 and 1, decide what to erase, what to write and what to show.|Because the long-term memory is mostly added to, not rewritten, early items can last.|You have sensor or time data, modest computing power, and patterns that stretch over many steps.
gru|Keep one memory. A reset gate decides how much of it to use when reading the next item.|From that, make a suggestion for the new memory.|An update gate blends old and new: near 0 it keeps the old, near 1 it takes the new.|You would use an LSTM but want fewer weights and faster training. Try both, as results are often close.
autoencoder|An encoder squeezes the input into a few numbers, the code.|A decoder tries to rebuild the input from the code alone.|Training reduces the difference, so the code must keep what matters most.|You want to compress data, remove noise, or spot items that cannot be rebuilt well.
vae|The encoder gives each input a small cloud of codes: a centre and a width.|Pick a random point in the cloud and let the decoder rebuild the input from it.|Training also pulls all clouds towards one shared shape, so there are no empty gaps on the map.|You want to create new examples or move smoothly between them, and some blur is acceptable.
gan|A generator turns random numbers into a fake example.|A discriminator sees real and fake examples and learns to tell them apart.|Each trains against the other, until the fakes are hard to spot.|You need sharp results in a single fast step, and can live with difficult training.
transformer|Turn each token into a list of numbers and add its position.|Attention lets each token collect information from the others, weighted by relevance.|A small network then processes each token by itself. Repeat for many layers and read out the answer.|You work with language, or have a lot of data of nearly any kind.
moe|Replace one big layer with many smaller ones, the experts.|For every token, a small router scores the experts and wakes only the best few.|Blend their answers. Training also spreads the work, so that no expert is idle.|You want a model with more knowledge without paying for all of it on every token.
diffusion|Take real images and add noise in small steps until only noise is left.|Train a network to predict the noise that was added at each step.|To create, start from pure noise and remove the predicted noise step by step, guided by your text.|You want high-quality, varied images, video or sound, and a few seconds of waiting are fine.
gnn|Describe each thing as a node with some numbers, and each relation as a link.|Every node collects messages from its neighbours and updates its own numbers.|After a few rounds each node knows its surroundings. Then predict for a node, a link or the whole graph.|The connections carry the information, as in molecules, roads and social networks.
ssm|Keep a fixed-size summary, the state, while reading the sequence.|At each step, fade the old state a little and add the new item. Mamba learns what to keep from the input itself.|Read the answer from the state. The work per item stays the same however long the text is.|Sequences are very long and memory is tight.
snn|Each neuron collects incoming pulses, and its charge slowly leaks away.|When the charge passes a limit, the neuron fires one pulse and resets.|Information lies in when and how often pulses come. Silent neurons use almost no energy.|You have special low-power chips and signals with long quiet periods.
neuro-symbolic|A neural network turns messy input, such as a photo, into clear symbols.|A logic engine applies exact rules to those symbols.|The result can be checked step by step, and mistakes can be sent back to train the network.|You need both perception and strict rules, as in checked maths proofs.
llm|Cut the text into tokens and turn them into numbers.|A transformer reads them all and gives every possible next token a probability.|One token is picked and added to the text, and the process repeats until the answer ends.|The task is reading, writing or coding, and a person or a test can check the result.
slm|Train a smaller network, often on carefully chosen text or on a large model’s answers.|Store its weights in fewer bits so that it fits in a phone or laptop.|It then writes exactly as a large model does, one token at a time, with no internet.|Privacy, cost or speed matters more than broad knowledge, and the task is narrow.
lrm|Start from a trained language model.|Reward it for correct answers to problems that can be checked, such as maths and code.|It learns to write out longer working, try other routes and correct itself before answering.|A problem needs several careful steps. For simple questions it only adds time and cost.
multimodal|A separate encoder turns each kind of input, such as an image or a sound, into lists of numbers.|Training on matching pairs, such as photos and captions, places the same meaning in the same area.|A language model then reads these numbers next to the words and answers about both.|The question needs more than text, such as “what is wrong in this photo?”.
world-model|Record what happened: the situation, the action, and what came next.|Train a network to predict the next situation from the current one and an action.|Let an agent try plans inside this imagined world before acting in the real one.|Real practice is slow, costly or dangerous.
vla|A vision encoder reads the camera image, and a language model reads the instruction.|Together they produce a short series of movements instead of words.|The robot makes the first moves, looks again and repeats.|A robot or computer agent must follow many different spoken or written instructions.
nlp|Split the text into tokens and turn them into numbers that carry meaning.|A model trained on much text reads them in context.|A final part gives what the task needs: a label, the names in the text, a translation or a summary.|Your information sits in text and there is too much to read by hand.
computer-vision|An image arrives as a grid of numbers for colour and brightness.|A CNN or a vision transformer turns the grid into patterns, and then into objects.|The last layer fits the question: one label for the picture, the text in it, or a match with a known face.|One answer for the whole picture is enough, and you have examples from the same cameras and light.
detection|A network turns the picture into patterns, as for any vision task.|At many places it predicts a box, a name and how sure it is.|Boxes below a chosen certainty are dropped, and boxes on the same object are reduced to the best one.|You need to count things or know where they are, and a rough box is good enough.
segmentation|The network shrinks the picture step by step, to understand what is in it.|It then grows back to full size, and reuses the early detail to place the edges exactly.|Every pixel gets the label with the highest score, which draws the outline.|The exact shape or area matters, as in medicine, maps and photo editing.
asr|Cut the sound into slices of about 25 thousandths of a second, and measure the pitches in each.|A network turns the slices into letters or word pieces, using the sounds before and after.|Repeats and blanks are removed, and a language model helps to choose between words that sound alike.|People speak faster than they type, or recordings must become searchable text.
tts|Turn the text into sounds: “Dr.” becomes “doctor”, and “read” depends on the sentence.|A network predicts the pitch, length and tone of each sound, often to match a chosen voice.|A second network, the vocoder, turns that plan into a sound wave.|People cannot look at a screen, or the text changes too often to record.
music|Turn recordings into a long row of sound tokens, or into pictures of sound.|A model learns what usually follows, or how to remove noise, together with a text description.|It creates new tokens from your description, and a decoder turns them back into sound.|You need drafts or background sound, and have checked the licence.
video-3d|Treat a clip as one block: many frames, not separate pictures.|Start with noise in the whole block, and remove it step by step, guided by the text.|While cleaning, each frame looks at the others, so that shapes and colours stay the same.|You need a short draft or effect, and a person will check every clip.
nerf|Take many photos of a scene and work out where the camera stood for each.|For every pixel, send a ray into the scene and ask a small network for colour and density along it.|Add these up into one pixel colour, compare with the photo, and correct the network.|You want a very realistic copy of a real place and do not need to draw it at full speed.
splatting|Start with a rough cloud of 3D points found from your photos.|Turn each point into a soft blob with a position, shape, colour and transparency.|Draw the blobs, compare with the photos, then move, split or remove them until the pictures match.|You want to walk through a real place smoothly, on a headset or in a browser.
recommender|Collect what people watched, bought or rated.|Learn a short list of numbers for every person and every item, so that good matches point the same way.|Find a few hundred likely items quickly, then rank them carefully.|You have many items and many users, and enough history to learn from.
forecasting|Put the past in time order and separate the trend, the season and the noise.|Fit a model on the earlier part and test it on the later part, never the other way round.|Predict ahead and show a range, which gets wider the further you look.|The past repeats itself to some degree and you must plan ahead.
anomaly|Learn what normal looks like from ordinary data.|Give every new case a score for how far it is from normal.|Choose the alert level: lower catches more problems but raises more false alarms.|The bad cases are rare, varied, or not known in advance.
science|Gather measurements or simulations, such as known protein shapes.|Train a model to predict the result directly, often with the laws of physics built in.|Use it to search through millions of options, then test the best few in the lab.|Experiments or simulations are slow, and the predictions can be checked.
data-prep|Look at the data: count missing values, duplicates and impossible numbers.|Fix or remove them, and agree on clear rules for the labels.|Split into training, validation and test sets before you calculate anything from the data.|Always, and first. It often improves results more than a better model does.
deployment|Save the trained model with the exact steps that prepare its input.|Put it behind a service, on a phone, or in a nightly job, depending on how fast answers are needed.|Send it a little traffic first, watch it, and keep a quick way back to the old version.|A model gives good results in tests and people are ready to use it.
monitoring|Save a picture of the training data: averages, ranges and how often each value appears.|Compare live data with it every day, and compare predictions with true results when they arrive.|When the gap passes a limit, warn a person, find the reason, and retrain if needed.|From the first day a model is in use, because the world keeps changing.
hardware|Neural networks are mostly the same small sum, multiply and add, done billions of times.|A CPU has a few fast, flexible cores. A GPU has thousands of simple ones working side by side. TPUs and NPUs are built only for this sum.|The weights must also travel from memory to the chip, and that trip is often what takes longest.|Training takes days, answers come too slowly, or the model must run on a phone.`.split('\n').map(r=>{const[id,a,b,c,w]=r.split('|');return[id,{s:[a,b,c],w}]}));

/* A few working lines for each machine learning method. x:1 means the library cannot run in the browser */
const MLT=`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split

X, y = load_breast_cancer(return_X_y=True)
X1, X2, y1, y2 = train_test_split(X, y, random_state=0)
`,MLB=`from sklearn.datasets import make_blobs

X, _ = make_blobs(300, centers=3, random_state=4)
`,MLD=`from sklearn.datasets import load_digits

X, y = load_digits(return_X_y=True)     # 64 numbers per picture
`;
const MLCODE={
linear:[`from sklearn.datasets import load_diabetes
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

X, y = load_diabetes(return_X_y=True)
X1, X2, y1, y2 = train_test_split(X, y, random_state=0)
model = LinearRegression().fit(X1, y1)
print("weights:", model.coef_.round())
print("average miss:", abs(model.predict(X2) - y2).mean().round(1))`],
logistic:[MLT+`from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), LogisticRegression()).fit(X1, y1)
print("accuracy:", round(model.score(X2, y2), 3))
print("chances for one case:", model.predict_proba(X2[:1]).round(3))`],
svm:[MLT+`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

# C: how costly a mistake is. rbf: a kernel that allows curved borders
model = make_pipeline(StandardScaler(), SVC(C=1, kernel="rbf")).fit(X1, y1)
print("accuracy:", round(model.score(X2, y2), 3))
print("support vectors:", model[-1].n_support_)`],
knn:[MLT+`from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

for k in (1, 9, 101):
    model = make_pipeline(StandardScaler(), KNeighborsClassifier(k)).fit(X1, y1)
    print("K =", k, " train:", round(model.score(X1, y1), 3), " test:", round(model.score(X2, y2), 3))`],
'naive-bayes':[`from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

texts = ["win a free prize", "free cash now", "lunch at noon", "see you at the meeting"]
labels = ["spam", "spam", "fine", "fine"]
model = make_pipeline(CountVectorizer(), MultinomialNB()).fit(texts, labels)
print(model.classes_, model.predict_proba(["free lunch", "free prize"]).round(2))`],
'decision-tree':[MLT+`from sklearn.tree import DecisionTreeClassifier, export_text

for depth in (2, 4, None):
    model = DecisionTreeClassifier(max_depth=depth, random_state=0).fit(X1, y1)
    print("depth", depth, " train:", round(model.score(X1, y1), 3), " test:", round(model.score(X2, y2), 3))
print(export_text(DecisionTreeClassifier(max_depth=2, random_state=0).fit(X1, y1)))`],
'random-forest':[MLT+`from sklearn.ensemble import RandomForestClassifier

for n in (1, 10, 200):
    model = RandomForestClassifier(n_estimators=n, random_state=0).fit(X1, y1)
    print(n, "trees, accuracy:", round(model.score(X2, y2), 3))`],
boosting:[MLT+`from sklearn.ensemble import GradientBoostingClassifier

model = GradientBoostingClassifier(n_estimators=200, learning_rate=0.1, max_depth=2, random_state=0)
model.fit(X1, y1)
for i, p in enumerate(model.staged_predict(X2), 1):
    if i in (1, 10, 50, 200):
        print("after", i, "trees, accuracy:", round((p == y2).mean(), 3))`],
xgboost:[MLT+`import pandas      # xgboost uses it to list its trees
from xgboost import XGBClassifier

# reg_lambda shrinks the leaves, gamma is the price of a split
for gamma in (0, 1, 20):
    model = XGBClassifier(n_estimators=200, learning_rate=0.1, max_depth=3,
                          reg_lambda=1, gamma=gamma, n_jobs=1)
    model.fit(X1, y1)
    size = len(model.get_booster().trees_to_dataframe())
    print("gamma", gamma, " nodes:", size, " accuracy:", round(model.score(X2, y2), 3))`],
lightgbm:[MLT+`from lightgbm import LGBMClassifier

# num_leaves is the main dial: more leaves, more detail, more risk of memorising
for leaves in (4, 31):
    model = LGBMClassifier(n_estimators=200, learning_rate=0.1, num_leaves=leaves,
                           n_jobs=1, verbose=-1)
    model.fit(X1, y1)
    print(leaves, "leaves, accuracy:", round((model.predict(X2) == y2).mean(), 3))`],
catboost:[`# pip install catboost
import pandas as pd
from catboost import CatBoostClassifier

data = pd.DataFrame({
    "city": ["Riyadh", "Rome", "Riyadh", "Lima", "Rome", "Lima"] * 50,
    "age": [25, 41, 37, 52, 29, 33] * 50,
    "bought": [1, 0, 1, 0, 1, 0] * 50,
})
model = CatBoostClassifier(iterations=200, verbose=0)
# Say which columns are categories. No other preparation is needed
model.fit(data[["city", "age"]], data["bought"], cat_features=["city"])
print(model.predict_proba(data[["city", "age"]][:3]).round(2))`,1],
kmeans:[MLB+`from sklearn.cluster import KMeans

for k in range(1, 7):
    model = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    print("K =", k, " total spread:", round(model.inertia_))
print("Look for the K where the spread stops falling fast.")`],
hierarchical:[MLB+`from scipy.cluster.hierarchy import fcluster, linkage

tree = linkage(X, method="ward")
print("last five joins, by distance:", tree[-5:, 2].round(1))
groups = fcluster(tree, t=3, criterion="maxclust")     # cut into 3 groups
print("group sizes:", [int((groups == g).sum()) for g in (1, 2, 3)])`],
dbscan:[`from sklearn.cluster import DBSCAN
from sklearn.datasets import make_moons

X, _ = make_moons(300, noise=0.06, random_state=0)
for radius in (0.05, 0.2, 0.6):
    labels = DBSCAN(eps=radius, min_samples=5).fit_predict(X)
    print("radius", radius, " groups:", labels.max() + 1, " noise:", (labels == -1).sum())`],
gmm:[MLB+`from sklearn.mixture import GaussianMixture

for k in (1, 2, 3, 4, 5):
    model = GaussianMixture(k, random_state=0).fit(X)
    print(k, "clouds, BIC:", round(model.bic(X)), "(lower is better)")
best = GaussianMixture(3, random_state=0).fit(X)
print("one point’s chances:", best.predict_proba(X[:1]).round(3))`],
pca:[MLD+`from sklearn.decomposition import PCA

model = PCA().fit(X)
kept = model.explained_variance_ratio_.cumsum()
for n in (2, 10, 30):
    print(n, "numbers keep", round(kept[n - 1] * 100), "% of the spread")`],
tsne:[MLD+`import matplotlib.pyplot as plt
from sklearn.manifold import TSNE

flat = TSNE(perplexity=30, random_state=0).fit_transform(X[:600])
plt.scatter(flat[:, 0], flat[:, 1], c=y[:600], cmap="tab10", s=12)
plt.title("600 handwritten digits, coloured afterwards")
plt.show()`],
umap:[`# pip install umap-learn
import matplotlib.pyplot as plt
import umap
from sklearn.datasets import load_digits

X, y = load_digits(return_X_y=True)
# n_neighbors: small shows fine detail, large shows the overall shape
flat = umap.UMAP(n_neighbors=15, min_dist=0.1, random_state=0).fit_transform(X)
plt.scatter(flat[:, 0], flat[:, 1], c=y, cmap="tab10", s=8)
plt.show()`,1]};

/* Side-by-side tables for the families where people must choose between similar methods */
const COMPARE={
classic:[['Method','Gives you','Main setting','Strong point','Weak point'],
['linear','A number','None, or a penalty on big weights','Every weight can be explained','Straight patterns only'],
['logistic','A chance','Cut-off, penalty','Simple, with useful probabilities','Straight border only'],
['svm','A category','C and the kernel','Good with many columns, few rows','Slow on large data'],
['knn','A category or number','K','No training','Slow to answer, needs scaled columns'],
['naive-bayes','A category','Smoothing','Very fast, good with words','Its probabilities are too extreme']],
trees:[['Method','How the trees work together','Main settings','Strong point','Weak point'],
['decision-tree','One tree alone','Depth','You can read it','Changes a lot with small data changes'],
['random-forest','Built separately, then they vote','Number of trees, columns per split','Hard to get wrong','Large, usually a little less accurate than boosting'],
['boosting','One after another, fixing errors','Rounds, learning rate, depth','High accuracy','Can overfit, slow in its basic form'],
['xgboost','Boosting with a price on complexity','Those three, plus lambda and gamma','Accurate, handles gaps in the data','Many settings'],
['lightgbm','Boosting, best leaf first, values in bins','Number of leaves, learning rate','Usually the fastest on large data','Overfits small data'],
['catboost','Boosting with balanced trees','Rounds, learning rate','Best with many categories','Can be slower to train']],
groups:[['Method','Gives you','You must choose','Strong point','Weak point'],
['kmeans','K groups','Number of groups','Fast and simple','Round groups only'],
['hierarchical','A tree of groups','Where to cut','Shows groups inside groups','Slow on large data'],
['dbscan','Groups and noise','Radius and crowd size','Any shape, finds outliers','One radius must suit all groups'],
['gmm','A chance for every group','Number of clouds','Overlapping groups','Oval groups only'],
['pca','Fewer columns','How many to keep','Fast, repeatable, reusable','Straight patterns only'],
['tsne','A 2D map','Perplexity','Shows local groups clearly','Cannot place new points'],
['umap','A 2D map, or a few columns','Neighbours, minimum distance','Fast, can place new points','Distances are hard to trust']],
'learning-styles':[['Way of learning','What you need','Where the answer comes from','Strong point','Weak point'],
['supervised','Many labelled examples','People','Reliable and easy to test','Labels are costly'],
['semi-supervised','A few labels, much raw data','People, then the model','Saves labelling','Spreads early mistakes'],
['self-supervised','Huge raw data','Hidden parts of the data','No labels at all','Needs great computing power'],
['unsupervised','Raw data','Nobody: it finds structure','Good for exploring','Hard to judge'],
['rl','A place to practise','Rewards','Learns to act','Needs many tries'],
['transfer','A trained model, some labels','The old model and people','Works with little data','Keeps the old model’s flaws'],
['active-learning','A person who can answer','People, for chosen cases','Fewest labels','The choice can be one-sided']],
reasoning:[['Method','Best for','Finds the best answer?','What you must provide'],
['dijkstra','Routes to many places','Yes','A map with distances'],
['pathfinding','One route to one goal','Yes, with a fair hint','A map and a hint'],
['game-search','Small games for two','Yes, if searched to the end','The rules'],
['mcts','Large games and plans','Gets closer with more trials','A fast simulator'],
['optimisation','Huge numbers of plans','Good, not always best','A cost and small changes'],
['linear-programming','Mixes within limits','Yes','Straight-line sums'],
['constraints','Rules that must all hold','Any valid answer','The rules'],
['evolution','Problems with no formula','Good, not always best','A score'],
['bayes-net','Finding causes from clues','Gives probabilities','Causes and their odds']],
architectures:[['Design','Made for','How it sees the data','Strong point','Weak point'],
['mlp','Plain numbers','Everything at once','Simple','Too many weights for images'],
['cnn','Images','Small windows','Few weights, fast','Wider view needs depth'],
['resnet','Images, deep stacks','Small windows plus shortcuts','Trains when very deep','Heavier to run'],
['lstm','Sequences','One step at a time, two memories','Remembers for longer','Slow, step by step'],
['gru','Sequences','One step at a time, one memory','Lighter than LSTM','Slow, step by step'],
['transformer','Text and nearly anything','Every item looks at the others','Best quality with much data','Cost grows with the square of the length'],
['ssm','Very long sequences','One running summary','Cost grows in a straight line','Can lose exact details'],
['gnn','Networks of links','Neighbours','Uses the connections','Deep stacks blur'],
['vae','Creating, compressing','Through a narrow middle','Smooth and stable','Blurry'],
['gan','Creating images','Forger against detective','Sharp, one fast step','Hard to train'],
['diffusion','Creating images, video','From noise, step by step','Quality and variety','Many steps']],
'foundation-models':[['Model','Reads','Gives','Choose it for','Cost'],
['llm','Text','Text','Writing, coding, questions','Medium'],
['slm','Text','Text','Private, offline, narrow tasks','Low'],
['lrm','Text','Text, after longer thinking','Maths, planning, hard code','High'],
['multimodal','Text, images, sound','Mostly text','Questions about pictures or speech','Medium to high'],
['world-model','Situations and actions','What happens next','Safe practice for agents','High to train'],
['vla','Images and instructions','Movements','Robots','High to train']],
applications:[['Job','The question it answers','Output','Usual score'],
['nlp','What does this text say or mean?','Label, names, text','F1, or people’s ratings'],
['computer-vision','What is in this picture?','One label','Accuracy'],
['detection','What is where?','Boxes with names','Overlap (IoU) and mAP'],
['segmentation','Which pixels exactly?','Outlines','Overlap (IoU or Dice)'],
['asr','What was said?','Text','Word error rate'],
['tts','How would it sound?','A voice','Listeners’ ratings'],
['nerf','How does this place look in 3D?','New views, slow to draw','Likeness to real photos'],
['splatting','How does this place look in 3D?','New views in real time','Likeness to real photos'],
['recommender','What might you like?','A ranked list','Clicks in a fair test'],
['forecasting','What comes next?','Numbers with a range','Miss against a simple rival'],
['anomaly','Is this unusual?','An alarm','Caught cases and false alarms']]};
if(typeof module!=='undefined')module.exports={HOW,MLCODE,COMPARE};
