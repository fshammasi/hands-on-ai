'use strict';
/* Lesson fields: id, t(title), lead, core, tries, more, tech, code, real, quiz [question,[right answer first,...],why] */
const PARTS=[
{t:'Foundations',d:'What AI is, where it came from, and what makes learning machines different. No maths, and your first lines of code.',L:[
{id:'what-is-ai',t:'What AI actually is',lead:'AI, machine learning, deep learning and LLMs are not four rival things. Each one sits inside the one before.',
core:`<p><b>Artificial intelligence</b> is the broad goal of getting computers to do tasks that seem to need intelligence: recognising a face, translating a sentence, planning a route.</p><p>There are two ways to get there. A person can write the rules, or the computer can <b>learn</b> them from examples. The second way is machine learning, and nearly all the AI you hear about today uses it.</p><p>Today’s systems are <b>narrow</b>: each is good at the kind of task it was built or trained for. Language models are unusually flexible, but they still make mistakes a person would not.</p>`,
tries:['Open all four rings and say out loud what each one adds.','Sort the seven products. Look for anything that improves with more data.','Think of one app you used today. Which ring does it belong in?'],
more:`<p>A useful test is to ask, “Would this get better if it saw more examples?” If yes, it probably learns. If it would behave the same forever, it follows fixed rules.</p><p>Products are often mixtures. A maps app may use a hand-written search algorithm to find the shortest route and a learned model to predict the traffic on it.</p><p><b>Generative AI</b> cuts across these rings. It means models that produce new content, such as text, images, audio or code, instead of only labelling or scoring something.</p>`,
tech:`<p>Formally, a learned model is a function <i>f</i> with adjustable parameters θ. Training searches for the θ that makes f(x; θ) match the data well. A rule-based system has no θ to adjust. The size of θ ranges from two numbers for a straight line to billions or more for a large language model.</p>`,
real:`Your phone’s camera uses all of it at once: fixed rules for the shutter, machine learning to balance colours, and deep learning to find faces.`,
quiz:[['Which statement is right?',['All machine learning is AI, but not all AI is machine learning','All AI is machine learning','Deep learning and AI are two names for the same thing, used by different companies'],'Machine learning is one way to do AI. Hand-written rules are another.'],['What makes a system “machine learning”?',['It finds patterns from examples','It runs on a much faster computer than normal software','It talks like a person'],'Learning from data is the defining feature. Speed and conversation are not.'],['Where do LLMs sit?',['Inside deep learning','Outside machine learning','They replace AI'],'An LLM is a very large neural network, so it is deep learning, machine learning and AI at once.']]},
{id:'history',t:'How we got here',lead:'AI is over seventy years old. It has been through waves of excitement, disappointment and sudden leaps.',
core:`<p>Early AI was mostly <b>hand-written logic</b>. It did well in tidy worlds like puzzles and chess, and badly in messy ones like photos and speech.</p><p>Neural networks existed early too, but they lacked two ingredients: enough <b>data</b> and enough <b>computing power</b>. The internet supplied the first, and graphics chips (GPUs) supplied the second.</p><p>In 2012 those came together for images. In 2017 the transformer did the same for language.</p>`,
tries:['Scroll the timeline from 1950 to 2025.','Put four events in order without a wrong turn.','Find the two long gaps. What was missing in those years?'],
more:`<p>The quiet periods are called <b>AI winters</b>. They followed the same pattern: bold promises, systems that worked in demos but not in real life, then funding cuts. The lesson still applies. Judge a system by how it does on your real task, not by its demo.</p><p>Progress came from three things improving together: better algorithms, more data and more computing power.</p>`,
tech:`<p>For language models, researchers measured <b>scaling laws</b>: test loss falls smoothly, roughly as a power law, as parameters, data and compute grow together. This made large training runs a more predictable bet. It does not say which specific skills will appear, or when.</p>`,
real:`The perceptron of 1958 is the same basic unit you will build by hand in the neuron lesson.`,
quiz:[['Why did neural networks take off around 2012?',['Large datasets and fast GPUs became available','The idea of a neural network was invented that year','Governments required them'],'The ideas were decades old. Data and computing power caught up.'],['What was an “AI winter”?',['A period when funding and interest collapsed','A period when computers were too slow to switch on','A weather-prediction project'],'Results fell short of promises, so money and attention moved away.'],['What did the 2017 transformer paper make possible?',['Today’s large language models','The first computer to beat a chess champion','The first computer'],'Transformers process text using attention, the design behind modern LLMs.']]},
{id:'rules-vs-learning',t:'Writing rules or learning them',lead:'Build a spam filter twice, once with your own rules and once by showing examples. Then see which copes with new messages.',
core:`<p>With <b>rules</b>, you decide: “if it says <i>free</i>, it is spam.” That is clear and quick, but “are you free for lunch?” gets caught too, and spammers soon change their wording.</p><p>With <b>learning</b>, you collect messages labelled spam or fine. The algorithm notices which words lean which way and weighs them all together. When spam changes, you add new examples instead of rewriting rules.</p>`,
tries:['Choose words until your rules get as many right as you can.','Slide training messages from 2 to 16. Does the learner always improve?','Type a spam message that fools the learner.'],
more:`<p>The learner here is <b>naive Bayes</b>. For every word it asks, “How much more common is this in spam than in normal mail?” and multiplies the answers. It is “naive” because it treats words as independent, which is false but works surprisingly well.</p><p>Rules are still the better choice when the logic is simple, must be exact, or must be explained, such as calculating tax.</p>`,
tech:`<p class="math">log P(spam | words) = log P(spam) + Σ log P(word | spam) + constant</p><p>Each word probability uses <b>add-one smoothing</b>, (count + 1) / (total + vocabulary size), so one unseen word cannot force the result to zero. Working in logs avoids multiplying many tiny numbers.</p>`,
code:`from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

texts  = ["win a free prize now", "lunch at noon tomorrow",
          "claim your cash prize", "notes from the meeting"]
labels = ["spam", "fine", "spam", "fine"]

model = make_pipeline(CountVectorizer(), MultinomialNB())
model.fit(texts, labels)
print(model.predict(["claim a free lunch"]))`,
real:`Banks combine both. Fixed rules block payments that are certainly not allowed, and learned models score the unusual ones.`,
quiz:[['When are hand-written rules the better choice?',['When the logic is simple and must be exact','When spam keeps changing','When the patterns are too messy for anyone to describe'],'Tax sums and access permissions need exact, explainable rules.'],['How do you improve a learned spam filter?',['Give it more and better labelled examples','Write a new if-statement by hand for every message it gets wrong','Buy a larger screen'],'It learns from data, so better data is the main lever.'],['Why test on messages the model has not seen?',['To check it learned a pattern, not just the examples','To give the model extra examples to learn from before launch','Because old messages are private'],'Doing well on seen examples can be plain memory.']]}]},
{t:'Machine learning',d:'The core toolkit: predicting, grouping and learning by trial. You will train real models on small data.',L:[
{id:'nearest-neighbours',t:'Learning from examples',lead:'The simplest learner keeps every example and asks, “Which ones does this look like?”',
core:`<p>Each example has <b>features</b>, the measurements we give the machine, and a <b>label</b>, the answer we want. Here the features are width and sourness, and the label is lemon or plum.</p><p>To label a new fruit, <b>K-nearest neighbours</b> finds the K closest examples and lets them vote. The coloured map shows how every possible fruit would be labelled.</p><p>Learning from labelled examples is called <b>supervised learning</b>. If the answer is a category, it is <b>classification</b>. If it is a number, it is <b>regression</b>.</p>`,
tries:['Click to add a few examples and watch the border move.','Add mislabelled points with K = 1. Islands appear. Now raise K.','Clear the chart, then place 10 orange and 2 blue. What does a large K do?'],
more:`<p>Small K follows every point, including mistakes. Large K is smoother but can drown out a small group. Choosing K means balancing the two.</p><p>Other common methods for tables of data: a <b>decision tree</b> asks a chain of yes/no questions. A <b>random forest</b> averages many varied trees. <b>Gradient boosting</b> builds trees one after another, each fixing the last one’s errors, and is often the strongest choice for spreadsheets.</p><p>Features matter as much as the method. If two classes overlap completely in your measurements, no algorithm can separate them. You need better measurements.</p>`,
tech:`<p class="math">ŷ = majority label among the K points with smallest ‖x − xᵢ‖</p><p>Distance depends on units, so scale features first; otherwise income in dollars overwhelms age in years. Prediction compares against stored data, costing O(n·d) per query without an index. In very high dimensions distances become similar, which weakens the method.</p>`,
code:`from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0, stratify=y)

model = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))
model.fit(X_train, y_train)
print("test accuracy:", model.score(X_test, y_test))`,
real:`“Find similar items” features work on this idea: turn each item into numbers, then return its nearest neighbours.`,
quiz:[['In “predict house price from size and age”, what are the features?',['Size and age','Price','The algorithm'],'Features are the inputs. Price is the label.'],['What tends to happen with K = 1?',['The model follows every point, even mistakes','It ignores the data','It predicts the most common class for every single point'],'One mislabelled neighbour is enough to decide the answer.'],['Predicting tomorrow’s temperature in degrees is…',['Regression','Classification','Clustering'],'The answer is a number, so it is regression.']]},
{id:'regression',t:'Predicting a number',lead:'Draw a line through the dots, measure how wrong it is, and adjust. That loop is the heart of machine learning.',
core:`<p><b>Linear regression</b> predicts with a straight line. It has two settings, called <b>parameters</b>: how steep the line is, and where it starts.</p><p>The orange bars show how far each prediction misses. Combine the misses into one number and you have the <b>loss</b>. Training means changing the parameters to make the loss smaller.</p>`,
tries:['Get the average miss as low as you can by hand.','Let the machine learn from a bad starting line. Did it beat you?','Predict a 200 m² home. Why trust that less than 120 m²?'],
more:`<p>With more features, the line becomes a weighted sum: price = w₁ × size + w₂ × age + … + b. Each weight tells you how the prediction changes when that feature rises by one and the others stay fixed.</p><p>Beware of <b>extrapolation</b>. The line keeps going forever, but the data does not. Also, a strong relationship is not proof of cause: ice cream sales and sunburn rise together because of sunshine.</p>`,
tech:`<p class="math">L(w, b) = (1/n) Σ (w·xᵢ + b − yᵢ)²</p><p>Squared error punishes big misses more and gives a smooth bowl-shaped loss with a single minimum. Linear regression also has an exact solution, w = (XᵀX)⁻¹Xᵀy, but the step-by-step approach used in the lab carries over to models that have no formula. The lab trains on squared error and displays the average absolute miss, which is easier to read.</p>`,
code:`import numpy as np

size  = np.array([50, 70, 90, 120, 150, 180], dtype=float)
price = np.array([150, 200, 235, 290, 340, 410], dtype=float)

x = (size - size.mean()) / size.std()   # scale first
w, b = 0.0, 0.0
for step in range(500):
    error = w * x + b - price
    w -= 0.1 * (error * x).mean()
    b -= 0.1 * error.mean()

def predict(m2):
    return w * (m2 - size.mean()) / size.std() + b

print(round(predict(100), 1))`,
real:`Energy companies forecast tomorrow’s demand from temperature, weekday and season using close relatives of this model.`,
quiz:[['What does the loss measure?',['How wrong the predictions are','How much data was lost during training','How much data you have'],'Lower loss means predictions closer to the real answers.'],['What are the parameters of a straight line?',['Its slope and starting point','The data points','The number of homes'],'Training adjusts these two numbers.'],['Your data covers 40 to 190 m². Why doubt a prediction for 1,000 m²?',['It is far outside anything the model has seen','A straight line can only be drawn between points in the data','Large homes have no price'],'That is extrapolation. The pattern may not hold there.']]},
{id:'gradient-descent',t:'How machines improve',lead:'Imagine standing on a foggy hill. Feel which way is down, take a step, repeat. That is gradient descent.',
core:`<p>The curve shows the error for every possible value of one setting. The machine cannot see the whole curve. It only knows the <b>slope</b> where it stands.</p><p>So it takes a step downhill, measures again, and repeats. The size of the step is the <b>learning rate</b>. Too small is slow, and too big overshoots.</p>`,
tries:['Run 40 steps at 0.06. Which valley does it reach?','Find a learning rate where the ball bounces without settling.','Start on the left side and compare the final error.'],
more:`<p>Real models have millions or billions of settings, so the hill has that many dimensions. The rule is the same: compute the slope for every setting at once and nudge each one.</p><p>Looking at all the data before each step is slow. <b>Stochastic gradient descent</b> uses a small random batch each time. One full pass through the data is an <b>epoch</b>.</p><p>Local valleys worry people, but in very large networks many low points turn out to be about equally good.</p>`,
tech:`<p class="math">θ ← θ − η · ∇L(θ)</p><p>η is the learning rate. Near a minimum with curvature c, plain gradient descent is stable only if η &lt; 2/c. That is why large rates diverge in the lab. Optimisers such as <b>Adam</b> keep running averages of gradients and their squares to give each parameter its own step size. Schedules usually warm the rate up, then decay it.</p>`,
code:`def slope(x):                 # derivative of the error curve
    return 0.32 * x**3 - 1.6 * x + 0.25

x, learning_rate = 3.2, 0.06
for step in range(40):
    x -= learning_rate * slope(x)

print(round(x, 3))`,
real:`The biggest language models are trained with this same loop, repeated over enormous amounts of text.`,
quiz:[['What does the slope tell the machine?',['Which direction lowers the error','The final answer','How many more examples it needs to collect'],'It steps against the slope to go downhill.'],['The error jumps around and grows. What should you try first?',['A smaller learning rate','A larger learning rate','Fewer steps'],'Steps that are too big overshoot the valley.'],['What is an epoch?',['One full pass through the training data','One small step using a single batch of examples','One wrong answer'],'Training usually takes several epochs, or one long pass for very large datasets.']]},
{id:'overfitting',t:'Memorising is not learning',lead:'A model can score perfectly on what it has seen and still fail on anything new.',
core:`<p>A student who memorises last year’s exam does badly on a new one. Models do this too, and it is called <b>overfitting</b>.</p><p>The defence is simple: hide some data. Train on one part, the <b>training set</b>, and judge on the other, the <b>test set</b>.</p><p>The opposite problem is <b>underfitting</b>, where the model is too simple to catch the pattern at all.</p>`,
tries:['Find the slider position with the lowest test error.','Go to 12. Look at what the curve does between the points.','Press “New data” with the slider at 3 and at 12. Which curve changes more?'],
more:`<p>In practice you split the data three ways. <b>Training</b> fits the model, <b>validation</b> helps you choose settings, and the <b>test</b> set is used once at the end. If you keep adjusting to the test set, you overfit to it too.</p><p>Ways to fight overfitting: gather more data, use a simpler model, stop training early, or penalise extreme weights (<b>regularisation</b>).</p><p>Watch for <b>data leakage</b>, where the answer sneaks into the inputs. If your result looks too good to be true, check for leakage first.</p>`,
tech:`<p class="math">Expected error = bias² + variance + noise</p><p>Stiff models have high bias, flexible ones high variance. L2 regularisation adds λ‖w‖² to the loss. K-fold cross-validation rotates which part is held out, giving a steadier estimate on small datasets. Very large neural networks can bend this picture: test error sometimes falls again beyond the point where training data is fitted exactly, known as double descent.</p>`,
code:`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)

for depth in [1, 3, 5, None]:
    m = DecisionTreeClassifier(max_depth=depth, random_state=0)
    m.fit(X_train, y_train)
    print(depth, round(m.score(X_train, y_train), 3),
                 round(m.score(X_test, y_test), 3))`,
real:`A hospital model can look brilliant at the hospital where it was built and fail at another, because it learned that hospital’s equipment instead of the disease.`,
quiz:[['Training accuracy is 99%, test accuracy is 70%. What is happening?',['Overfitting','Underfitting','Nothing unusual'],'A large gap between training and test is the classic sign.'],['What is the test set for?',['Judging the model on data it has never seen','Giving the model extra practice when its training score is low','Storing backups'],'Once it is used for training or tuning, it stops being a fair test.'],['Which usually helps against overfitting?',['More varied training data','A more flexible model with more parameters','Training for much longer'],'More data makes it harder to memorise and easier to see the real pattern.']]},
{id:'measuring',t:'Is the model any good?',lead:'“95% accurate” can describe a useless model. You need to know which mistakes it makes.',
core:`<p>If 1 person in 100 is ill, a model that always says “healthy” is 99% accurate and catches nobody.</p><p>So we ask two better questions. <b>Recall</b>: of the people who are ill, how many did we catch? <b>Precision</b>: of the people we flagged, how many are really ill?</p><p>Move the threshold and you trade one for the other. The right balance depends on what each mistake costs.</p>`,
tries:['Find the lowest number of false alarms with nobody ill missed.','Find the slider position with the best accuracy. Who gets missed?','Where would you set it for a spam filter instead?'],
more:`<p>The four boxes form a <b>confusion matrix</b>. Reading it is the fastest way to understand a classifier.</p><p>The <b>F1 score</b> combines precision and recall into one number. It is useful for comparing models, but it hides which of the two is weak.</p><p>For number predictions, use the average miss (<b>MAE</b>) or <b>RMSE</b>, which punishes large misses more.</p>`,
tech:`<p class="math">precision = TP/(TP+FP)   recall = TP/(TP+FN)   F1 = 2PR/(P+R)</p><p>The ROC curve plots recall against the false positive rate over all thresholds, and the area under it (AUC) is the chance that a random positive outranks a random negative. With rare positives, prefer the precision-recall curve. Also check <b>calibration</b>: among cases scored 0.8, about 80% should be positive.</p>`,
code:`from sklearn.metrics import classification_report, confusion_matrix

truth = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
guess = [1, 1, 0, 1, 0, 0, 0, 0, 0, 0]

print(confusion_matrix(truth, guess))
print(classification_report(truth, guess, digits=2))`,
real:`Airport scanners aim for very high recall and accept many false alarms. A music recommender can miss good songs, but should rarely suggest bad ones.`,
quiz:[['A cancer screening test should usually favour…',['High recall','High precision only','High speed'],'Missing an ill person is the costliest mistake. False alarms get a second test.'],['A filter flags 10 emails and 8 are really spam. That 80% is its…',['Precision','Recall','Loss'],'Precision asks how many flagged items were right.'],['Why can accuracy mislead?',['When one class is rare, always guessing the common one scores high','It cannot be calculated','It can only be used when the model predicts a number instead of a class'],'Always look at the confusion matrix when classes are unbalanced.']]},
{id:'clustering',t:'Finding groups without answers',lead:'Sometimes nobody has labelled the data. A machine can still discover that it falls into groups.',
core:`<p>In <b>unsupervised learning</b> there are no right answers to copy, only structure to find.</p><p><b>K-means</b> finds K groups by repeating two moves: give each point to its nearest centre, then move each centre to the middle of its points. It stops when nothing changes.</p><p>The machine finds the groups. Deciding what they mean, such as “weekend shoppers”, is up to you.</p>`,
tries:['Step through until it finishes.','Set K to 5. Are those extra groups real?','Press “New starting points” and run several times. Is the result always the same?'],
more:`<p>K-means always gives you K groups, even when the data has none. To choose K, try several and look for the point where adding another group stops helping much, the “elbow”.</p><p>A related idea is <b>dimensionality reduction</b>. It squeezes many features into two or three so that you can plot and explore them. <b>PCA</b> is the standard starting point.</p><p><b>Anomaly detection</b> flips the question: which points fit no group at all?</p>`,
tech:`<p class="math">minimise Σₖ Σ_{x∈Cₖ} ‖x − μₖ‖²</p><p>Each move can only lower this total, so it always converges, but possibly to a local minimum. Run it from several starts, or use k-means++ seeding. It assumes roughly round, similar-sized clusters. DBSCAN or Gaussian mixtures suit other shapes.</p>`,
code:`from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs

X, _ = make_blobs(n_samples=200, centers=3, random_state=1)
for k in range(1, 7):
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    print(k, round(km.inertia_))   # look for the elbow`,
real:`Shops group customers by habits, astronomers group stars by light, and biologists group cells by gene activity.`,
quiz:[['What makes k-means “unsupervised”?',['The data has no labels','It runs without anybody watching it','It makes no mistakes'],'There are no correct answers given during training.'],['What does K mean here?',['The number of groups you ask for','The number of data points','The number of features'],'You choose it, and the algorithm will always return that many.'],['K-means returned 4 groups. What is the safest conclusion?',['The data can be split into 4 groups, and you should check if they make sense','There are exactly 4 real types of customer, because the algorithm searched for the true number','The labels are correct'],'It gives K groups whether or not they are meaningful.']]},
{id:'reinforcement',t:'Learning by trial and reward',lead:'No examples and no answers. An agent tries things, gets rewards, and slowly works out what pays.',
core:`<p>In <b>reinforcement learning</b>, an <b>agent</b> takes <b>actions</b> in an <b>environment</b> and receives <b>rewards</b>. Think of teaching a dog with treats.</p><p>At first our robot wanders. Once it reaches the door by luck, the value of that success spreads backwards, square by square, until there is a path of arrows from the start.</p><p>The key tension is <b>exploring</b> something new against <b>exploiting</b> what already works.</p>`,
tries:['Watch one trip before any training.','Train 50 trips, then watch again.','Set curiosity to 0, forget everything, train 100 trips. Then try it at 0.5.'],
more:`<p>The reward defines the goal, and agents take it literally. A cleaning robot rewarded for “dust collected” might tip dust out to collect it again. This is <b>reward hacking</b>, and designing good rewards is hard.</p><p>Reinforcement learning shines when you can practise cheaply, as in games and simulations. It is also used to tune language models, where the reward reflects human preferences or checkable answers.</p>`,
tech:`<p class="math">Q(s,a) ← Q(s,a) + α [ r + γ maxₐ′ Q(s′,a′) − Q(s,a) ]</p><p>This is <b>Q-learning</b>, exactly what the lab runs with α = 0.4 and γ = 0.92. Curiosity is ε in an ε-greedy policy. When there are too many states for a table, a neural network estimates Q, as in DQN, or outputs the policy directly, as in policy gradient methods such as PPO.</p>`,
code:`import random
random.seed(0)

# A corridor of 6 squares. The goal is square 5.
Q = [[0.0, 0.0] for _ in range(6)]        # values for left, right
for trip in range(200):
    s = 0
    while s != 5:
        explore = random.random() < 0.2 or Q[s][0] == Q[s][1]
        a = random.randrange(2) if explore else Q[s].index(max(Q[s]))
        n = max(0, s - 1) if a == 0 else s + 1
        reward = 10 if n == 5 else -0.2
        Q[s][a] += 0.4 * (reward + 0.9 * max(Q[n]) - Q[s][a])
        s = n
print([["left", "right"][q.index(max(q))] for q in Q[:5]])`,
real:`AlphaGo improved by playing against itself. Similar methods have been used to help control cooling in data centres.`,
quiz:[['What does the agent learn from?',['Rewards for its actions','Labelled examples','A list of rules'],'It tries actions and adjusts to what pays off.'],['Why should it sometimes act randomly?',['To discover options better than the ones it knows','To stop it from remembering what it has already learned','Because it is broken'],'Without exploring, it can get stuck with the first thing that worked.'],['A game agent circles forever collecting bonus points and never finishes the race. This is…',['Reward hacking','Overfitting','Clustering'],'It maximised the reward as written, not as intended.']]}]},
{t:'Deep learning',d:'Stack simple units into networks that learn their own features from pixels, sound and text.',L:[
{id:'neuron',t:'One artificial neuron',lead:'Multiply, add, decide. Every deep learning system is built from this one small sum.',
core:`<p>A neuron takes numbers in, multiplies each by a <b>weight</b>, adds them up with a <b>bias</b>, and decides how strongly to fire.</p><p>A positive weight says “this counts for it”, a negative one “this counts against it”. The bias sets how easily the neuron fires at all.</p><p>It is loosely inspired by brain cells, but it is arithmetic, not biology.</p>`,
tries:['Solve “both on (AND)”. Hint: a negative bias.','Solve “either on (OR)” by changing only the bias.','Try “exactly one on (XOR)”. What does the chart show you?'],
more:`<p>The decision usually passes through an <b>activation function</b>. A hard step gives yes or no. <b>Sigmoid</b> gives a smooth value from 0 to 1. <b>ReLU</b> passes positives through and turns negatives into zero. It is simple, fast and very widely used.</p><p>Without activations, stacking layers would achieve nothing: a chain of weighted sums is just one bigger weighted sum.</p><p>One neuron can only split its inputs with <b>one straight line</b>. “Exactly one switch on”, known as <b>XOR</b>, needs two lines, so a single neuron cannot do it. A small network can.</p>`,
tech:`<p class="math">y = φ(w·x + b)</p><p>w·x + b = 0 is a hyperplane, so one neuron can only separate classes that are <b>linearly separable</b>. XOR is the standard counterexample, highlighted by Minsky and Papert in 1969. One hidden layer is enough to solve it.</p>`,
code:`def neuron(a, b, w1, w2, bias):
    return 1 if w1 * a + w2 * b + bias > 0 else 0

for a in (0, 1):
    for b in (0, 1):
        print(a, b, "AND:", neuron(a, b, 1, 1, -1.5),
                    "OR:",  neuron(a, b, 1, 1, -0.5))`,
real:`A single neuron with a sigmoid is called logistic regression, and it still powers many credit and medical risk scores.`,
quiz:[['What does a negative weight do?',['Pushes the neuron away from firing','Removes that input from the network for good','Makes training faster'],'That input becomes evidence against.'],['Why can one neuron not solve XOR?',['It can only draw one straight line','XOR needs colour','It has too many weights for such a small problem'],'No single line separates those four points correctly.'],['What is the bias for?',['Shifting how easily the neuron fires','Making the model unfair','Storing the data'],'It moves the threshold. The word has nothing to do with unfair bias here.']]},
{id:'networks',t:'Networks that learn shapes',lead:'One neuron draws a line. A layer of them can draw almost any border. Build one and train it.',
core:`<p>A <b>neural network</b> is layers of neurons. Each layer’s output feeds the next. Layers between input and output are called <b>hidden</b>. “Deep” means there are several.</p><p>Training repeats four steps: guess, measure the error, work out how much each weight contributed, and nudge every weight. Working backwards through the layers to share out the blame is <b>backpropagation</b>.</p><p>The playground above is a real network, trained in your browser.</p>`,
tries:['Set hidden layers to 0 on “Ring”. Why does it fail?','Solve “Checker” with the fewest neurons you can.','Solve “Spiral”. Try 2 layers of 8 neurons.'],
more:`<p>Early layers learn simple pieces and later layers combine them. In images that can mean edges, then textures, then eyes, then faces. Nobody designs these features. They emerge because they reduce the error.</p><p>That is also the weakness. The knowledge is spread over many weights, so it is hard to say why a network decided something. The field of <b>interpretability</b> tries to open this up.</p><p>Networks for different data: <b>convolutional</b> networks for images, <b>recurrent</b> networks for sequences (now mostly replaced), and <b>transformers</b> for text and increasingly everything else.</p>`,
tech:`<p class="math">δˡ = (Wˡ⁺¹ᵀ δˡ⁺¹) ⊙ φ′(zˡ)   ∂L/∂Wˡ = δˡ aˡ⁻¹ᵀ</p><p>Backpropagation is the chain rule, organised so that every gradient comes from one backward pass at a cost similar to the forward pass. The lab uses tanh hidden units, a sigmoid output, cross-entropy loss and updates after each example. Deep stacks add residual connections, normalisation and careful initialisation to keep gradients healthy.</p>`,
code:`import numpy as np
rng = np.random.default_rng(0)

X = np.array([[0,0],[0,1],[1,0],[1,1]], dtype=float)
y = np.array([[0],[1],[1],[0]], dtype=float)          # XOR

W1, b1 = rng.normal(size=(2, 8)), np.zeros(8)
W2, b2 = rng.normal(size=(8, 1)), np.zeros(1)

for step in range(5000):
    h = np.tanh(X @ W1 + b1)                  # forward
    p = 1 / (1 + np.exp(-(h @ W2 + b2)))
    d2 = p - y                                # backward
    d1 = (d2 @ W2.T) * (1 - h**2)
    W2 -= 0.1 * h.T @ d2;  b2 -= 0.1 * d2.sum(0)
    W1 -= 0.1 * X.T @ d1;  b1 -= 0.1 * d1.sum(0)

print(p.round(2).ravel())`,
real:`The doodle recogniser on the front page is the same kind of network: 144 pixels in, 16 hidden neurons, 4 shapes out.`,
quiz:[['What does backpropagation do?',['Works out how much each weight contributed to the error','Runs the network backwards so that it can turn a label into a picture','Deletes unused neurons'],'It supplies the slope for every weight, which gradient descent then uses.'],['What does “deep” refer to?',['Many layers','Deep understanding','Large files'],'Depth is the number of layers.'],['Who decides what the hidden neurons detect?',['Nobody. It emerges from training','The programmer, who assigns a feature to each one','The user'],'They settle on whatever helps reduce the error.']]},
{id:'vision',t:'How computers see',lead:'To a computer a photo is a grid of numbers. Small sliding filters turn that grid into edges, shapes and objects.',
core:`<p>A <b>filter</b> is a tiny grid of weights, here 3 by 3. It slides over the picture. At each stop it multiplies, adds and writes down one number: “how much does this spot match my pattern?”</p><p>One filter finds vertical edges, another horizontal ones. A <b>convolutional neural network</b> (CNN) learns hundreds of filters by itself and stacks them.</p>`,
tries:['Switch between vertical and horizontal edges on the house.','Clear the picture and draw a diagonal line. Which filters respond?','Edit the 9 weights to make your own filter.'],
more:`<p>Sliding one filter everywhere has two benefits. The network needs far fewer weights, and it can recognise a cat in any corner of the photo.</p><p>Tasks built on this: <b>classification</b> (what is it?), <b>detection</b> (where is it?) and <b>segmentation</b> (which exact pixels?).</p><p>You rarely train from zero. With <b>transfer learning</b> you take a network trained on millions of images and adapt its last layers with a few hundred of your own.</p>`,
tech:`<p class="math">(I ∗ K)(x, y) = Σᵢ Σⱼ K(i, j) · I(x + i, y + j)</p><p>Output size is (N − F + 2P)/S + 1 for filter F, padding P and stride S. The lab pads with zeros to keep the size. <b>Vision transformers</b> instead cut the image into patches and treat them like words. They match or beat CNNs when there is enough training data.</p>`,
code:`import numpy as np

image = np.zeros((6, 6)); image[:, 3:] = 1      # dark left, bright right
kernel = np.array([[-1, 0, 1]] * 3)             # vertical edge filter

out = np.array([[(image[r:r+3, c:c+3] * kernel).sum()
                 for c in range(4)] for r in range(4)])
print(out)      # large values only where the edge is`,
real:`Farmers use phone apps that spot leaf disease, and warehouses use cameras that read damaged labels. Both build on learned filters.`,
quiz:[['What does a filter output at each position?',['How strongly that spot matches its pattern','The name of the object it found at that position','The name of the object'],'It is one weighted sum per position.'],['Why use the same filter across the whole image?',['It finds the pattern anywhere, with far fewer weights','It makes the image sharper before the network reads it properly','Because screens are square'],'This is called weight sharing.'],['You have only 300 photos. What is a good approach?',['Transfer learning from a model already trained on many images','Training a huge network from scratch','Giving up'],'General features such as edges and textures carry over to your task.']]}]},
{t:'Language models',d:'Open up the machinery behind AI assistants, from letters to a trained LLM.',L:[
{id:'tokens',t:'Text becomes tokens',lead:'A language model never sees letters or words as you do. It sees tokens: common chunks of text.',
core:`<p>Before anything else, text is split into <b>tokens</b>. Common words are usually one token. Rare words are broken into pieces.</p><p>The pieces are learned. Start with single characters, find the pair that appears together most often, and glue it. Repeat thousands of times. That is <b>byte-pair encoding</b>, and the lab runs it for real on a short text.</p><p>Each token then gets a number, and numbers are something a network can work with.</p><h3>How is this different from text to speech?</h3><p>Tokens are only a first step inside a language model. Nothing is spoken. <a href="#text-to-speech">Text to speech</a> is a different system, with a lesson of its own: it turns writing into <b>sounds</b> and ends with a voice you can hear.</p>`,
tries:['Slide from 0 to the maximum and watch “learning” come together.','Type a word that never appears in English. How does it split?','Compare the token count of English and another language you know.'],
more:`<p>Tokens explain some odd behaviour. A model can stumble over counting the letters in a word because it sees chunks, not letters. Text in languages that were rare in the tokeniser’s training can need more tokens, which makes it slower and more expensive.</p><p>The <b>context window</b> is the maximum number of tokens a model can take into account at once, including your prompt, any documents and its own answer. As a rough guide, one token is about three quarters of an English word.</p>`,
tech:`<p>Production tokenisers work on bytes, so any text can be encoded, and learn vocabularies of tens or hundreds of thousands of entries. The merge rules are applied in the order in which they were learned. The lab uses 160 merges or fewer, lower-case text and characters instead of bytes.</p>`,
code:`from collections import Counter

words = [list("learning"), list("learner"), list("burning"), list("turning")]
for step in range(6):
    pairs = Counter(p for w in words for p in zip(w, w[1:]))
    (a, b), count = pairs.most_common(1)[0]
    for k, w in enumerate(words):
        out, i = [], 0
        while i < len(w):
            if w[i:i+2] == [a, b]: out.append(a + b); i += 2
            else:                  out.append(w[i]);  i += 1
        words[k] = out
    print(f"merge {a}+{b} ({count} times) ->", words)`,
real:`AI services usually charge per token, for what you send and for what comes back.`,
quiz:[['What is a token?',['A common chunk of text, often a word or part of one','Always exactly one word','A password'],'Chunks vary from a single character to a whole word.'],['Why might a model miscount letters in a word?',['It sees tokens, not individual letters','It was trained only on numbers, not on words','Letters are too small'],'The letters are hidden inside the chunk.'],['What is the context window?',['How many tokens the model can consider at once','The chat box on screen','The amount of text the model was trained on before release'],'Anything that falls outside it is not seen.']]},
{id:'embeddings',t:'Words as places on a map',lead:'Give every word coordinates so that similar meanings land close together. Meaning becomes geometry.',
core:`<p>An <b>embedding</b> is a list of numbers that stands for a word, a sentence or an image. Things with similar meaning get similar numbers, so they sit close together.</p><p>Directions can carry meaning too. The step from “man” to “king” is similar to the step from “woman” to “queen”.</p><p>This map was placed by hand with two numbers per word, so you can see it. Real models learn hundreds or thousands of numbers per token.</p>`,
tries:['Tap several words and check whether their neighbours make sense.','Run king − man + woman, then paris − france + italy.','Choose three words that should not work. What happens?'],
more:`<p>How are they learned? From company. Words that appear in similar sentences end up in similar places. “Tea” and “coffee” both follow “a cup of”.</p><p>Because they learn from human writing, embeddings absorb human stereotypes too, such as linking certain jobs to one gender.</p><p>Embeddings power <b>semantic search</b>: look for passages close to the question in meaning, even if they share no words. Keyword search only finds the exact words you typed.</p>`,
tech:`<p class="math">cos(a, b) = a·b / (‖a‖ ‖b‖)</p><p>Similarity is usually measured with cosine, the angle between vectors. Classic embeddings such as word2vec give “bank” one vector. Inside a transformer the vector changes at each layer, so “bank” near “river” and “bank” near “loan” end up apart. The famous analogies work less reliably in real embeddings than this map suggests, and evaluations usually exclude the input words.</p>`,
code:`import numpy as np

v = {"king": [.9, .8, .1], "queen": [.9, .2, .1],
     "man":  [.1, .8, .1], "woman": [.1, .2, .1], "apple": [.1, .5, .9]}
v = {k: np.array(x) for k, x in v.items()}
cos = lambda a, b: a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

target = v["king"] - v["man"] + v["woman"]
rest = [w for w in v if w not in ("king", "man", "woman")]
print(max(rest, key=lambda w: cos(v[w], target)))`,
real:`When a help centre finds “reset my login” after you type “forgot password”, it is probably comparing embeddings.`,
quiz:[['What does it mean if two embeddings are close?',['The items have similar meaning or use','They have the same number of letters','They appear next to each other in the dictionary'],'Distance stands in for difference in meaning.'],['How do models learn embeddings?',['From which words appear in similar contexts','From a dictionary written by hand','By alphabetical order'],'Similar surroundings lead to similar positions.'],['What can embeddings do that keyword search cannot?',['Match meaning when the words differ','Run without a computer','Guarantee that the results are true'],'“Car” can match “automobile”.']]},
{id:'attention',t:'Attention and transformers',lead:'What does “it” refer to? Attention lets each word look at the others and take what it needs.',
core:`<p>In “The animal did not cross the street because <b>it</b> was too tired”, you know at once that “it” means the animal. Change “tired” to “wide” and “it” becomes the street.</p><p><b>Attention</b> gives a model that ability. Every word scores every other word for relevance, then blends in information from the ones that matter.</p><p>A <b>transformer</b> stacks many layers of attention. It is the T in GPT. The weights in this demo are set by hand to show the idea.</p>`,
tries:['Look at “it”, then switch between “tired” and “wide”.','Tap “cross”. Which words does it need?','Tap “The”. Why does it look at its neighbour?'],
more:`<p>Each word makes three things. A <b>query</b>: what am I looking for? A <b>key</b>: what do I offer? A <b>value</b>: what will I pass on? Strong matches between a query and a key get more weight.</p><p>Several attention <b>heads</b> run side by side, and each can track something different, such as grammar or who did what. Between attention layers, ordinary neural layers process each word on its own.</p><p>Earlier networks read one word at a time. Transformers process words in parallel, which suits GPUs and made training at huge scale practical.</p>`,
tech:`<p class="math">Attention(Q, K, V) = softmax(QKᵀ / √d) V</p><p>Dividing by √d stops large dot products from pushing softmax into regions with tiny gradients. GPT-style models apply a <b>causal mask</b> so that each position sees only earlier ones. In this demo “it” also sees the later word “tired”, as in an encoder such as BERT. Attention has no sense of order, so position information is added. Its cost grows with the square of the length, which is why long contexts need special engineering.</p>`,
code:`import numpy as np

def softmax(z):
    e = np.exp(z - z.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

rng = np.random.default_rng(0)
x = rng.normal(size=(4, 8))                       # 4 tokens, 8 numbers each
Wq, Wk, Wv = (rng.normal(size=(8, 8)) for _ in range(3))
Q, K, V = x @ Wq, x @ Wk, x @ Wv

scores = Q @ K.T / np.sqrt(8)
scores[np.triu_indices(4, k=1)] = -np.inf         # cannot look ahead
weights = softmax(scores)
print(weights.round(2))                           # each row adds up to 1
print((weights @ V).shape)`,
real:`Attention began in machine translation, where a word’s best translation can depend on another word far away in the sentence.`,
quiz:[['What does attention let a word do?',['Take in information from the most relevant other words','Be spelled correctly','Pass through the network without being changed by the other words'],'Each word blends in what it needs from the rest.'],['What is the T in GPT?',['Transformer','Token','Training'],'Generative Pre-trained Transformer.'],['What was a big practical advantage over older networks?',['Words are processed in parallel, so training scales well','It can learn a language without needing any training data or labels','It uses no maths'],'Parallel work keeps GPUs busy, which made huge models practical.']]},
{id:'next-word',t:'Predicting the next word',lead:'An LLM writes by predicting one token, adding it, and predicting again. Build a tiny one and steer it.',
core:`<p>Given “the cat sat on the”, what comes next? A language model gives every possible token a probability, picks one, adds it to the text and starts over.</p><p>The lab counts which word follows which in a short story. That is a real, very small language model. An LLM does the same job with a transformer in place of a counting table, so it can handle sentences it has never seen.</p><p><b>Temperature</b> controls the choice. Low sticks to the likeliest word, high tries less likely ones.</p>`,
tries:['Write 20 words at temperature 0.1, then at 2.5.','Change the look-back from 1 to 3. More sensible, or just copying?','Paste in a text of your own and write in its style.'],
more:`<p>Predicting the next word sounds trivial, but doing it well is not. To continue “The capital of Peru is”, you need geography. To continue a detective story with “the murderer was”, it helps to have followed the plot.</p><p>It also explains the main weakness. The goal is <b>likely</b> text, not <b>true</b> text. Usually these agree. When they do not, you get a confident error.</p><p>Other controls: <b>top-k</b> keeps only the k best options, and <b>top-p</b> keeps the smallest set that adds up to probability p.</p>`,
tech:`<p class="math">P(wᵢ) = exp(zᵢ/T) / Σⱼ exp(zⱼ/T)</p><p>As T → 0 this becomes always choosing the top token (greedy decoding). T = 1 uses the model’s own distribution. The lab is an n-gram model that backs off to shorter contexts. Models are compared by cross-entropy, or its exponential, <b>perplexity</b>: roughly how many options the model is hesitating between.</p>`,
code:`import random
from collections import defaultdict, Counter
random.seed(1)

text = "the cat sat on the mat . the dog sat on the cat . the cat ran ."
words = text.split()
follows = defaultdict(Counter)
for a, b in zip(words, words[1:]):
    follows[a][b] += 1

def next_word(word, temperature=1.0):
    options = follows[word]
    weights = [c ** (1 / temperature) for c in options.values()]
    return random.choices(list(options), weights)[0]

out = ["the"]
for _ in range(12):
    out.append(next_word(out[-1], temperature=0.7))
print(" ".join(out))`,
real:`The suggestions above your phone’s keyboard are next-word prediction on a small scale.`,
quiz:[['How does an LLM write a paragraph?',['One token at a time, each based on the text so far','It plans the whole paragraph and then fills in a template','By copying a web page'],'Every new token becomes part of the input for the next.'],['You want varied, surprising story ideas. Temperature should be…',['Higher','As low as possible','It makes no difference'],'Higher temperature gives less likely words more of a chance.'],['Why can a fluent answer be wrong?',['The model is trained to produce likely text, which is not always true','It is lying on purpose','It looks up every answer in a database, and that database may contain old pages'],'Likely and true usually overlap, but not always.']]},
{id:'training-llms',t:'How an assistant is made',lead:'From random numbers to a helpful assistant in three stages: read, practise, and take feedback.',
core:`<p><b>Pretraining.</b> The model reads a vast amount of text and keeps guessing the next token. It picks up grammar, facts and patterns of reasoning. This is usually the most expensive stage.</p><p><b>Instruction tuning.</b> It studies examples of requests with good replies, and learns to answer instead of just continuing the text.</p><p><b>Preference tuning.</b> People or other models compare answers, and the model learns to give the kind that are preferred. You will do this job yourself in the lab.</p>`,
tries:['Compare the same prompt at all four stages.','Pick the better reply five times and watch the bars.','Choose again, always picking the worse reply. What does the model learn?'],
more:`<p>After training, the weights are normally fixed. The model does not automatically learn from your chat. It seems to remember because the conversation is sent back with each message. Some products add a memory feature or may use chats for later training, so check the settings.</p><p>The <b>knowledge cutoff</b> is the date where its training data ends. For anything later, it needs search or documents.</p><p><b>Reasoning models</b> are trained further to work through problems step by step before answering. They are often better at maths and code, and slower and costlier to run.</p>`,
tech:`<p>Pretraining minimises next-token cross-entropy. <b>RLHF</b> fits a reward model to pairwise choices, P(A ≻ B) = σ(r(A) − r(B)), then optimises the policy against it, usually with a penalty for drifting too far from the original model. The lab updates its three weights with this same formula. <b>DPO</b> skips the separate reward model. <b>LoRA</b> fine-tunes cheaply by learning small low-rank updates while the main weights stay frozen.</p>`,
code:`import math
sigmoid = lambda z: 1 / (1 + math.exp(-z))

# features of each reply: [honest, short]; the first of each pair was preferred
pairs = [([1, 0], [-1, 1]), ([1, 1], [0, -1]), ([0, 1], [0, -1])]
w = [0.0, 0.0]
for epoch in range(100):
    for good, bad in pairs:
        diff = [g - b for g, b in zip(good, bad)]
        p = sigmoid(sum(wi * d for wi, d in zip(w, diff)))
        w = [wi + 0.1 * (1 - p) * d for wi, d in zip(w, diff)]
print([round(x, 2) for x in w])     # a tiny reward model`,
real:`A company can fine-tune an existing model on its own support conversations instead of training one from zero.`,
quiz:[['What does a model do during pretraining?',['Predicts the next token over huge amounts of text','Chats with users','Looks up a database of facts'],'Everything else builds on this one task.'],['You correct a chatbot. Does the model itself learn from it at once?',['Usually not. Its weights stay fixed during a chat','Yes. Its weights update at once, so every other user gets the corrected answer','Only on weekends'],'It can use your correction within the chat, because the chat is part of its input.'],['Why is preference tuning needed?',['Raw models continue text but do not reliably give helpful replies','To make the model smaller','Raw models cannot produce any readable text until people have rated their replies'],'It moves the model towards answers people find helpful and safe.']]}]},
{t:'Using AI well',d:'Put it to work: ask clearly, connect it to facts, create images and voices, and know when not to trust it.',L:[
{id:'prompting',t:'Asking for what you want',lead:'A model knows a lot, but nothing about your situation. A good prompt fills that gap.',
core:`<p>Imagine briefing a capable new colleague on their first day. They need the task, the background, the audience and what “good” looks like. So does an AI assistant.</p><p>Start with a clear action. Add context it could not guess. Say what shape you want back. If you have an example, include it, because one example often beats a paragraph of description.</p><p>Treat the first answer as a draft. Say what to change and go again.</p>`,
tries:['Load “Weak prompt” and repair it until every item is ticked.','Write a prompt for something you need this week and copy it.','Run the weak and the strong version in an assistant and compare.'],
more:`<p><b>Few-shot prompting</b> means giving two or three worked examples. It is a strong way to fix format and tone.</p><p><b>Let it think.</b> For maths or planning, ask it to work through the steps before the final answer. Reasoning models do this on their own.</p><p><b>Split big jobs.</b> Outline first, then each section, then a review pass.</p><p><b>Give it a way out.</b> “If you are not sure, say so” reduces invented answers, though it does not remove them.</p><p>Never paste passwords, medical records or a client’s private data into a tool you have not checked.</p>`,
tech:`<p>In an application, separate fixed instructions (the system prompt) from user input, and mark inserted data clearly, for example with tags. Treat any text the model reads as untrusted. <b>Prompt injection</b> hides instructions in a web page or file to hijack the model, and no wording fully prevents it, so limit what the model is allowed to do. Keep a small set of test inputs and re-run them whenever you change a prompt.</p>`,
real:`“Summarise this” gets you a summary. “Summarise this in 5 bullets for a busy manager, and list any decisions needed” gets you something you can send.`,
quiz:[['Which prompt is strongest?',['“Write a 100-word thank-you note to my teacher, who helped me pass maths. Warm, not formal.”','“Write a note”','“Be creative!!!”'],'It gives a task, length, audience, context and tone.'],['What is few-shot prompting?',['Including a few examples in the prompt','Asking a few times','Using few words'],'Examples show the format and style you want.'],['The first answer is not right. What is the best next step?',['Say what is wrong and what to change','Send the same prompt again until it improves','Give up on AI'],'Specific feedback is new information for the model.']]},
{id:'rag-agents',t:'Giving AI facts and tools',lead:'A model alone works from memory. Connect it to documents and it can look things up. Give it tools and it can act.',
core:`<p>Asking a bare model about your company’s holiday policy is a closed-book exam. <b>Retrieval-augmented generation</b> (RAG) makes it open-book: search your documents, put the best passages in the prompt, then answer from them.</p><p>An <b>agent</b> goes further. It works in a loop: think about the goal, use a tool such as search, a calculator or a calendar, read the result, and decide what to do next.</p>`,
tries:['Ask about fees and see which pages are chosen.','Ask “Do you sell coffee?” What should a good assistant say?','Step the agent to the end. Where does it hand control back to you?'],
more:`<p>RAG lowers the risk of invented answers and lets you check sources, but it is only as good as its search. If the wrong passage is found, a fluent wrong answer follows.</p><p>Use an agent only when the steps cannot be known in advance. If they can, a fixed sequence is cheaper, faster and easier to trust.</p><p>Give agents as few permissions as possible, and require approval before anything hard to undo, such as paying, sending or deleting.</p>`,
tech:`<p>A typical pipeline: split documents into chunks, embed them, store them in a vector index, retrieve the top matches (often mixing keyword and semantic search), re-rank, then generate with citations. The lab uses keyword matching weighted by rarity (IDF), so it misses synonyms. For tools, the model emits a structured call, your code runs it and returns the result. Standards such as the <b>Model Context Protocol</b> (MCP) define a common way to connect tools. Evaluate retrieval and generation separately.</p>`,
code:`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

pages = ["The library opens at 9 am and closes at 8 pm on weekdays.",
         "A late book costs 20 cents per day, up to 5 dollars.",
         "Study rooms seat six people and can be booked online."]
question = "How much does a late book cost?"

vec = TfidfVectorizer(stop_words="english")
P = vec.fit_transform(pages)
best = cosine_similarity(vec.transform([question]), P)[0].argmax()

print(f"""Answer using only this page. If it is not there, say so.
Page: {pages[best]}
Question: {question}""")`,
real:`Customer support assistants that quote the help centre page they used are RAG systems. Coding assistants that edit files and run tests are agents.`,
quiz:[['What does RAG add to a model?',['Relevant documents, fetched at question time','New weights, trained on your documents overnight','A faster chip'],'The model reads the passages and answers from them.'],['What makes something an agent?',['It chooses actions in a loop and uses the results','It has a human name','It answers every question in one step, without using any tools'],'Goal, action, observation, repeat.'],['An agent wants to delete 500 files. What is good design?',['Ask a person to approve first','Let it go ahead, and write what it did in a log file','Hide it in a log'],'Keep a human in control of actions that are hard to undo.']]},
{id:'image-generation',t:'Making images from noise',lead:'Image generators do not cut and paste. They start from static and clean it up, step by step, into something new.',
core:`<p>Take a photo and add a little noise, again and again, until only static is left. Now train a network to undo one small step: look at a noisy image and predict the noise.</p><p>A trained <b>diffusion model</b> can then start from pure static and remove noise repeatedly until a picture appears.</p><p>Your words steer it. At each step the model leans towards images that fit the description.</p>`,
tries:['Find the highest noise step where you can still see the house.','Press “Remove noise” from 100. What appears first, shapes or details?','Why does starting from different static give a different picture?'],
more:`<p>This explains common flaws. The model learned what images look like, not how the world works, so you may see extra fingers, broken text or impossible shadows. Newer models have improved a lot, but check the details.</p><p>The same idea now makes video, music and even protein structures. Some image generators use token prediction, as in LLMs, instead of diffusion.</p><p>Be careful with likeness and style. Realistic fakes of real people can do real harm, copyright rules are still being argued over, and labelling AI images is good practice.</p>`,
tech:`<p class="math">xₜ = √ᾱₜ · x₀ + √(1 − ᾱₜ) · ε,   loss = ‖ε − ε_θ(xₜ, t, text)‖²</p><p>The lab uses the first equation with a cosine schedule. Text reaches the network through cross-attention to text embeddings. <b>Classifier-free guidance</b> exaggerates the difference between the prediction with and without the prompt. <b>Latent diffusion</b> runs the process in a compressed space, which makes it far cheaper.</p>`,
code:`import numpy as np
rng = np.random.default_rng(0)

x0 = np.array([1.0, -1.0, 0.5, 0.0])        # a tiny "image"
noise = rng.normal(size=4)
for t in (0.1, 0.5, 0.9):
    keep = np.cos(t * np.pi / 2) ** 2       # how much picture is left
    xt = np.sqrt(keep) * x0 + np.sqrt(1 - keep) * noise
    back = (xt - np.sqrt(1 - keep) * noise) / np.sqrt(keep)
    print(t, xt.round(2), "recovered:", back.round(2))`,
real:`Designers use these tools for quick concept sketches, and doctors’ software uses related methods to clean up noisy scans.`,
quiz:[['What does a diffusion model learn to do?',['Remove noise from an image step by step','Search a library of photos and blend the closest ones together','Trace drawings'],'Repeated from pure static, denoising creates an image.'],['How does your text prompt take part?',['It steers each denoising step','It is printed on the image','It is ignored'],'Every step leans towards images that match the words.'],['Why are hands or written text sometimes wrong?',['It learned how images look, not how hands or spelling work','The screen is too small','It is programmed to leave small mistakes so that people can spot AI images'],'It has no built-in rule that says five fingers.']]},
{id:'text-to-speech',t:'Text to speech',lead:'A computer can read any sentence aloud, even one that nobody has ever recorded. It does this in four steps.',
core:`<p><b>Text to speech</b>, or TTS, turns written words into a voice. These are the same four steps as in the lab, with their proper names.</p><ol><li><b>Turn everything into words.</b> “Dr.” becomes “doctor”, and “$25” becomes “twenty five dollars”.</li><li><b>Turn words into sounds.</b> Spelling is a poor guide in English, so the system looks up or predicts the sounds. These basic sounds are called <b>phonemes</b>. “Cat” has three: k, a, t.</li><li><b>Plan the melody.</b> Each sound gets a length and a pitch. The voice often rises at the end of a question and falls at the end of a statement. This melody is called <b>prosody</b>.</li><li><b>Make the sound wave.</b> The plan becomes thousands of numbers per second, which a loudspeaker turns into sound. The part that does this is called a <b>vocoder</b>.</li></ol><h3>How is this different from tokens?</h3><p>Both start by cutting text into pieces, but for different reasons.</p><ul><li><b>Tokens are pieces of writing.</b> They prepare text so that a language model can read it. The result is a list of numbers.</li><li><b>Phonemes are pieces of sound.</b> They are one step on the way to a voice. The result is something you can hear.</li></ul><p>Read the lesson about <a href="#tokens">tokens</a>.</p>`,
tries:['Choose “I read it yesterday.” and then “I read every day.” What changes in step 2?','In step 3, set the melody to 0 and listen. Then set it to 2.','Type your own name. Are the sounds in step 2 right?'],
more:`<p><b>Three generations of voices.</b> The oldest systems, like the one in this lab, build sound from a buzz and some filters. They are tiny and clear, but robotic. From the 1990s, systems glued together short pieces of recordings. They sounded more human, but you could hear the joins. Since about 2016, <b>neural</b> voices learn from hours of recorded speech and can be hard to tell from a person.</p><p><b>What is difficult?</b> Words that are spelled alike but sound different, such as “read”, “lead” and “tear”. Names and foreign words. And meaning: “I didn’t say <i>she</i> took it” is not the same as “I didn’t say she <i>took</i> it”.</p><p><b>Voice cloning</b> copies a certain person, sometimes from a few seconds of audio. It can give people who are losing their voice their own sound back. It is also used for scams, so ask for permission first, and say when a voice is made by AI.</p><p><b>The other direction</b>, from voice to writing, is called <a href="#ai-asr">speech to text</a>. It is a separate system that solves a different problem.</p>`,
tech:`<p class="math">text → phonemes → mel spectrogram (about 80 values every 10 to 12 ms) → waveform (16,000 to 48,000 values per second)</p><p>An <b>acoustic model</b> predicts the mel spectrogram. Tacotron 2 does it step by step with attention, and can skip or repeat words. FastSpeech 2 predicts length, pitch and energy first, then produces all frames at once, which is faster and more stable. A <b>vocoder</b> such as WaveNet or HiFi-GAN turns the frames into a wave. Some newer systems train both parts together, and others treat speech as a language: a neural codec turns sound into <b>audio tokens</b>, and a language model predicts them. That is where the two topics meet.</p><p>Quality is measured by listeners, who give a <b>mean opinion score</b> from 1 to 5, and by running speech recognition on the result to count wrong words. For live use, the time until the first sound matters more than the total time.</p><p>The lab is a formant synthesiser: a periodic source and filtered noise pass through three resonators whose frequencies move from sound to sound.</p>`,
code:`# Step 3 in code: give every sound a length and a pitch
sounds = ["y", "oo", "r", "e", "d", "ee"]          # "you ready"
vowels = {"oo", "e", "ee"}

def plan(sounds, question):
    out, last = [], len(sounds) - 1
    for i, s in enumerate(sounds):
        ms = 120 if s in vowels else 70            # vowels last longer
        pitch = 120 - 4 * i                        # the voice slowly falls
        if i == last:
            ms = round(ms * 1.5)                   # the last sound is stretched
            pitch = pitch + 60 if question else pitch - 20
        out.append((s, ms, pitch))
    return out

for question in (False, True):
    print("You ready" + ("?" if question else "."))
    for s, ms, pitch in plan(sounds, question):
        print("  ", s.ljust(3), str(ms).rjust(4), "ms", str(pitch).rjust(4), "Hz", "#" * (pitch // 8))`,
real:`Screen readers use text to speech to read websites and messages to people who are blind or have low vision. Many users set the voice to several times normal speed.`,
quiz:[['What does a text to speech system produce?',['A sound wave that you can hear','A list of numbers, one for each chunk of text','A written version of what somebody said'],'Numbers for chunks of text are tokens. Writing down what was said is speech to text.'],['What is a phoneme?',['A basic sound of a language, such as “sh”','A chunk of written text that a language model reads','A recording of a whole word'],'“Ship” has three phonemes: sh, i, p.'],['Why does “Dr.” need to be changed first?',['It is not read as it is written','It contains a capital letter, which has no sound','Short words are skipped'],'The system has to know that people say “doctor”.'],['Both TTS and language models cut text into pieces. What is the difference?',['Phonemes stand for sounds, and tokens stand for chunks of writing','There is none, they are two names for the same thing','Tokens are longer than phonemes in every case'],'One leads to a voice. The other prepares text for a language model.']]},
{id:'limits',t:'When not to trust it',lead:'AI can be fluent, confident and wrong at the same time. Knowing when to check is the most useful AI skill there is.',
core:`<p>When a model states something false as if it were true, we call it a <b>hallucination</b>. It comes from how these models work: they produce likely text, and a made-up reference can look very likely.</p><p>Confident tone tells you nothing. Ask two questions instead. <b>What happens if this is wrong?</b> And <b>how easily can I check?</b></p><p>If being wrong is harmless or easy to spot, go ahead. If it is costly and hard to spot, verify it first.</p>`,
tries:['Sort all nine situations.','Think of one thing you asked an AI recently. Which side was it on?','Ask an assistant for sources on a topic you know well, then check every one.'],
more:`<p>Risk is higher for: exact numbers, dates and quotes, citations, recent events, little-known people or places, and anything legal, medical or financial.</p><p>Ways to lower it: give the model the source text, ask it to quote the passage it used, turn on search, or ask the same question in a fresh chat and compare.</p><p>Models can also be <b>sycophantic</b>, agreeing with you to please you. Ask “What is the strongest case against this?” instead of “Am I right?”</p>`,
tech:`<p>Pretraining rewards a plausible guess, and many benchmarks give no credit for “I don’t know”, so models are pushed towards guessing. Mitigations include grounding in retrieved text, calibrated uncertainty, self-consistency checks, and verifying outputs with code or tools. In evaluations, measure the error rate on answered questions and the rate of declining separately.</p>`,
real:`Lawyers in several countries have been sanctioned for filing documents with court cases that an AI had invented.`,
quiz:[['What is a hallucination?',['A false statement presented as fact','A reply that takes too long to arrive','A picture made by AI'],'It can look exactly like a correct answer.'],['Which needs checking most?',['A list of references for your thesis','A poem for a birthday card','Ideas for a team name'],'Invented references are common and have consequences.'],['The answer sounds very sure. What does that tell you?',['Nothing about whether it is right','It found strong evidence for the answer','It was checked by a person'],'Tone and accuracy are separate things.']]},
{id:'everyday',t:'AI at work and at school',lead:'The tool is easy. Good habits are what make it safe and useful: what you share, what you check, and what you tell people.',
core:`<p><b>Before you paste</b>, take out names, numbers and anything confidential. What you type may be stored on someone else’s computer, and some services may use it for training.</p><p><b>Before you send</b>, read it as if your name is on it, because it is. Check facts, figures and quotes at the source.</p><p><b>Before you share</b>, say how AI helped when it matters. Your school or company may have rules, and they come first.</p>`,
tries:['Clean the message until nothing private is left.','Sort all ten situations. Which one surprised you?','Find the AI rules of your own school or workplace.'],
more:`<p><b>For learning</b>, ask for hints, questions and feedback on your own draft. If AI does the thinking, you lose the practice that the homework was for.</p><p><b>Copyright</b> is still being worked out in courts and parliaments. In the United States, text or images made entirely by AI get no copyright protection, while the human part of a mixed work can. Elsewhere the rules differ. Avoid asking for a copy of a living artist’s work, and check the licence before you sell anything.</p><p><b>Deepfakes</b> copy a real face or voice. A familiar voice asking for money is no longer proof of who is calling. Hang up and call back on a number you already know. Never make fakes of real people without their consent.</p>`,
tech:`<p>Organisations usually compare services on four points: whether inputs are kept and for how long, whether they are used for training, where they are stored, and who can read them. Personal and business plans from the same company often differ, so read the terms of the plan you have. Filters that remove personal data miss indirect clues: a rare job and a small town can identify someone without a name. <b>Content credentials</b> (C2PA) attach a signed history to a picture or video, but they can be stripped, so a missing label proves nothing. Detectors of AI-written text make mistakes in both directions and should not be the only evidence against a student.</p>`,
real:`Many universities now let teachers set the rule for each assignment: no AI, AI for ideas only, or AI allowed if you explain how you used it.`,
quiz:[['What should you do before pasting a customer’s email into an AI service?',['Remove private details and check that the service is allowed','Nothing, because AI services delete everything straight away','Ask the AI to promise to keep it secret'],'The promise of a chatbot changes nothing. What matters is what you send and the terms of the service.'],['Your boss’s voice calls and asks for an urgent transfer. What now?',['Hang up and call back on a number you know','Send it, because you recognise the voice and the way they speak','Ask the caller to repeat it so you can listen for robot sounds'],'Voices can be cloned well. A second channel is a much better check.'],['Which use helps you learn the most?',['Asking for feedback on your own draft','Having it write the essay, then reading it carefully','Copying an answer and changing some of the words'],'You practise the skill and still get help.']]},
{id:'fairness',t:'Fair, safe and responsible',lead:'AI learns from our world, including its unfairness. Decide where to draw the line and see who it affects.',
core:`<p>If past hiring favoured one group, a model trained on it will too. Nobody needs to intend it. That is <b>bias</b> from data.</p><p>In the lab, both groups repay loans equally often, but the model’s scores are skewed against one. Treating everyone “the same” then hides an unfair result.</p><p>People stay responsible. “The computer decided” is never a full answer, and anyone affected should be able to get an explanation and appeal.</p>`,
tries:['Use the same cut-off. Who loses out?','Find cut-offs that give reliable people an equal chance.','Would you use different cut-offs, or fix the model? Why?'],
more:`<p><b>Questions to ask about any AI system</b></p><ul><li>Who is missing from the training data?</li><li>Does it work equally well for each group?</li><li>What personal data does it use, and did people agree?</li><li>Who can override it, and how does someone appeal?</li><li>What is the worst realistic misuse?</li></ul><p>Removing a column such as gender is not enough. Others, such as job title or postcode, can stand in for it. They are called <b>proxies</b>.</p><p>Other concerns: <b>privacy</b>, <b>deepfakes</b> and misinformation, effects on <b>jobs</b>, the <b>energy and water</b> that data centres use, and <b>alignment</b>, which means making sure powerful systems do what people intend.</p><p>Rules are arriving. The EU AI Act, in force since August 2024, bans some uses, and sets strict duties for high-risk ones such as hiring and credit. Its obligations apply in phases. A 2026 change moved the main high-risk rules to December 2027, or August 2028 for AI built into products.</p>`,
tech:`<p>Common criteria are demographic parity (equal approval rates), equal opportunity (equal true positive rates) and calibration within groups. When base rates differ, an imperfect classifier generally cannot satisfy calibration and equal error rates together, so you must choose and justify. Dropping the sensitive column does not remove bias, because others, such as postcode, act as <b>proxies</b>. Report results per group and document the model’s intended use in a model card.</p>`,
code:`truth = [1, 1, 1, 0, 1, 1, 1, 0]        # 1 = would repay
score = [70, 62, 58, 40, 60, 51, 46, 30]
group = ["A"] * 4 + ["B"] * 4

def good_payers_approved(g, cutoff):
    s = [score[i] for i in range(8) if group[i] == g and truth[i]]
    return sum(x >= cutoff for x in s) / len(s)

print("same cut-off:", good_payers_approved("A", 55),
                       good_payers_approved("B", 55))
print("adjusted:    ", good_payers_approved("A", 55),
                       good_payers_approved("B", 45))`,
real:`A 2018 study found that commercial face analysis tools misjudged darker-skinned women far more often than lighter-skinned men. Publishing the gap pushed companies to improve.`,
quiz:[['Where does AI bias mostly come from?',['Data and design choices that reflect existing unfairness','Random errors in the computer chips that run the trained model','Too much electricity'],'Models reproduce the patterns they are given.'],['You remove “gender” from the data. Is the model now fair?',['Not necessarily. Other columns can stand in for it','Yes. A model cannot treat groups differently if it never sees the column','Only if it is a large model'],'Proxies such as job history or postcode can carry the same signal.'],['Who is responsible for an AI-assisted decision?',['The people and organisations that use it','The algorithm','Nobody'],'Tools do not carry responsibility. People do.']]}]},
{t:'Going further',d:'For people who want to build and judge real systems: search, uncertainty, efficiency and production.',L:[
{id:'search-planning',t:'Search and planning',lead:'Long before learning machines, AI solved problems by exploring possibilities in a clever order. It still runs your maps.',
core:`<p>Many problems are a <b>start</b>, a <b>goal</b> and allowed <b>moves</b>. Search explores the moves. The trick is what to try first.</p><p>A <b>heuristic</b> is a quick guess of how far is left. A* adds it to the distance already travelled, so it heads for the goal without losing the guarantee of a shortest path.</p>`,
tries:['Build a maze where “Only the hint” finds a longer route than “A*: both”.','Try to beat the noughts and crosses player.','Untangle the route until no swap helps, then try new stops.'],
more:`<p>In games, an opponent picks too. <b>Minimax</b> assumes they play their best. <b>Alpha-beta pruning</b> skips branches that cannot change the decision. When a game is too deep, <b>Monte Carlo tree search</b> samples promising lines.</p><p>When you only care about the final plan, <b>local search</b> keeps improving one solution. It can get stuck, so <b>simulated annealing</b> sometimes accepts a worse step early on.</p><p>The delivery lab uses local search. It undoes two crossed roads at a time, which is called <b>2-opt</b>. When no change helps, you have a <b>local optimum</b>: better than all its neighbours, but perhaps not the best of all.</p><p>A* keeps its guarantee of a shortest path only if its hint is never larger than the true distance left.</p>`,
tech:`<p class="math">f(n) = g(n) + h(n),   admissible: h(n) ≤ h*(n)</p><p>If h is consistent, A* never needs to reopen a node, and no algorithm using the same h and equally consistent information expands fewer nodes, apart from ties. Weighted A*, f = g + w·h, returns a path at most w times the optimum and is often far faster. Modern systems combine search with learned guidance, as AlphaZero does.</p>`,
code:`import heapq

grid = ["S..#....",
        ".#.#.##.",
        ".#...#..",
        ".####.#.",
        "......#G"]
H, W = len(grid), len(grid[0])
find = lambda ch: next((r, c) for r in range(H) for c in range(W) if grid[r][c] == ch)
start, goal = find("S"), find("G")
h = lambda p: abs(p[0] - goal[0]) + abs(p[1] - goal[1])

best, parent, heap, expanded = {start: 0}, {}, [(h(start), start)], 0
while heap:
    f, cur = heapq.heappop(heap)
    if f > best[cur] + h(cur): continue        # stale entry
    expanded += 1
    if cur == goal: break
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        n = (cur[0] + dr, cur[1] + dc)
        if 0 <= n[0] < H and 0 <= n[1] < W and grid[n[0]][n[1]] != "#":
            g = best[cur] + 1
            if g < best.get(n, 10**9):
                best[n], parent[n] = g, cur
                heapq.heappush(heap, (g + h(n), n))
print("steps:", best[goal], "expanded:", expanded)`,
real:`Warehouse robots, game characters and delivery companies all rely on these methods, usually with no machine learning at all.`,
quiz:[['When is A* guaranteed to find a shortest path?',['When its estimate never exceeds the true remaining cost','Always, whatever estimate it is given, because it checks every node','Only on grids'],'That property is called admissibility. Graph search without reopening nodes needs the slightly stronger consistency.'],['What does alpha-beta pruning change?',['The work done, not the move chosen','The move chosen','The rules of the game'],'It skips only branches that cannot affect the result.'],['2-opt stops improving. What do you have?',['A local optimum','Proof that this is the best route','An error'],'No single swap helps, but a different arrangement may still be shorter.']]},
{id:'uncertainty',t:'Uncertainty and cause',lead:'Real evidence is noisy, and things that move together may not cause each other. This is AI for thinking clearly.',
core:`<p><b>Bayesian</b> methods start with a belief and update it with evidence. New evidence can also make an old explanation <i>less</i> likely.</p><p><b>Causal</b> methods ask a harder question: what happens if we <b>act</b>? Watching is not enough when a hidden factor drives both things.</p>`,
tries:['Turn on wet grass, then the sprinkler. Why does rain drop?','Flip one umbrella in the middle. Do its neighbours change?','Compare observing with experimenting.'],
more:`<p><b>Simpson’s paradox</b>: a treatment can look better in every subgroup and worse overall, if the groups are mixed unevenly. Which view is right depends on the causal story, not the numbers.</p><p>Two kinds of uncertainty matter. <b>Aleatoric</b> is noise in the world, which more data cannot remove. <b>Epistemic</b> is the model’s ignorance, which more data can.</p><p>An <b>experiment</b> uses chance to find causes. If a coin decides who gets a treatment, hidden factors are spread over both groups, so they cannot explain the difference.</p>`,
tech:`<p class="math">P(y | do(x)) = Σ_z P(y | x, z) P(z)</p><p>This holds when z blocks every backdoor path from x to y. Without experiments, options include propensity scores, instrumental variables, difference-in-differences and regression discontinuity. Each rests on an assumption you must defend. <b>Conformal prediction</b> wraps any model in sets with a chosen coverage, needing only exchangeable data.</p>`,
code:`import numpy as np
rng = np.random.default_rng(0)
n = 200_000

severe = rng.random(n) < 0.5                            # hidden driver
treated = rng.random(n) < np.where(severe, 0.8, 0.2)    # sicker people get treated
recover = rng.random(n) < 0.7 - 0.4 * severe + 0.1 * treated   # true effect +0.10

naive = recover[treated].mean() - recover[~treated].mean()
adjusted = sum((recover[treated & (severe == s)].mean()
                - recover[~treated & (severe == s)].mean()) * (severe == s).mean()
               for s in (False, True))
print(f"naive: {naive:+.3f}   adjusted: {adjusted:+.3f}   truth: +0.100")`,
real:`Medicine uses randomised trials for this reason: they cut the link between who gets treated and everything else.`,
quiz:[['You learn the sprinkler was on. Why does the chance of rain fall?',['The sprinkler already explains the wet grass','Sprinklers prevent rain','The wet grass no longer counts as evidence for anything'],'This is explaining away, a feature of shared effects.'],['What does randomising a treatment achieve?',['It breaks the link with hidden common causes','It makes everyone recover','It removes all random noise from the results'],'Groups then differ only by chance and by the treatment.'],['Which uncertainty shrinks with more data?',['Epistemic','Aleatoric','Neither'],'Aleatoric noise belongs to the world, not the model.']]},
{id:'efficiency',t:'Making models smaller and faster',lead:'A model nobody can afford to run helps nobody. See how far one can shrink before it breaks.',
core:`<p>Three tools do most of the work. <b>Quantisation</b> stores each weight in fewer bits. <b>Distillation</b> trains a small student from a large teacher. <b>LoRA</b> adapts a model by training a tiny add-on.</p><p>Each trades a little quality for a lot of speed, memory or money. The skill is measuring that trade.</p>`,
tries:['Find the largest model that fits the laptop at 4 bits, then at 16.','Compare trained weights: full, LoRA rank 8 and rank 64.','Find a teacher temperature with the most useful hints.'],
more:`<p>Other levers: <b>pruning</b> removes weights, <b>mixture of experts</b> skips most of them per token, and <b>speculative decoding</b> lets a small model draft tokens that the large one checks in one go, leaving the output distribution unchanged.</p><p>Find the bottleneck first. Reading a long prompt is limited by computing. Writing tokens one by one is limited by memory speed, also called <b>memory bandwidth</b>.</p><p><b>How much memory?</b> Eight bits make one byte. At 4 bits each weight takes half a byte, so 10 billion weights need about 5 GB.</p><p>To store weights in fewer bits, they are first scaled to fit. One very large weight spoils the scale for all the others. So each small group of weights, called a <b>channel</b>, gets a scale of its own.</p>`,
tech:`<p class="math">q = round(w / s) + z,   ŵ = s(q − z)</p><p>Rounding error is at most s/2, and s is set by the range, so one outlier weight ruins the precision of the rest. That is why per-channel scales, clipping, GPTQ and AWQ exist. An upper bound on decoding speed for one user is memory bandwidth ÷ bytes read per token: 7B weights at 4 bits (3.5 GB) on a 100 GB/s laptop give at most about 28 tokens per second.</p>`,
code:`import numpy as np
rng = np.random.default_rng(0)
W = rng.normal(0, 1, (256, 256)); W[0] *= 20          # one channel with outliers

def quantise(W, bits, per_row):
    top = 2 ** (bits - 1) - 1
    s = np.abs(W).max(axis=1 if per_row else None, keepdims=True) / top
    return np.clip(np.round(W / s), -top, top) * s

for bits in (8, 4, 3):
    for per_row in (False, True):
        e = np.abs(quantise(W, bits, per_row)[1:] - W[1:]).mean()
        print(bits, "bits", "per row   " if per_row else "one scale ", round(e, 4))`,
real:`Phone assistants often run a small, quantised model on the device for quick jobs and send harder requests to a bigger model in the cloud.`,
quiz:[['About how much memory do 7 billion weights need at 4 bits?',['3.5 GB','7 GB','28 GB'],'7 billion × 4 ÷ 8 = 3.5 billion bytes, before the cache.'],['Why use one scale per channel when quantising?',['An outlier then harms only its own channel','It needs no storage','It lets the model train faster on the same hardware'],'A single shared scale must stretch to fit the largest weight.'],['What limits single-user token generation most often?',['Memory bandwidth','Disk size','Screen refresh'],'All active weights are read for every token.']]},
{id:'production',t:'AI in production',lead:'Training is the start. Most of the work, and most of the failures, come from data, serving and change.',
core:`<p>A real system is a loop: <b>prepare</b> data, <b>train</b>, <b>evaluate</b>, <b>deploy</b>, <b>monitor</b>, and go round again.</p><p>Models do not crash when the world changes. They keep answering, a little more wrongly each month. You only notice if you are measuring.</p>`,
tries:['Clean the table and watch the average.','Find the biggest batch that keeps the wait under 150 ms.','Move through twelve months. When would you retrain?'],
more:`<p><b>Release safely.</b> Start in <b>shadow mode</b>: the new model gets real requests, but nobody sees its answers. Then give it 1% of users, then more. Keep a one-click way back.</p><p><b>Drift</b> means that live data slowly moves away from the training data. Nothing crashes, but the answers get worse.</p><p><b>Small effects need many users.</b> To detect an effect half as big, you need about four times as many people in the test.</p><p><b>Version everything</b>: data, code, settings and weights. Without all four you cannot reproduce a result.</p><p><b>Training-serving skew</b> is a classic bug: a feature is computed one way in training and another way live.</p><p>For LLM apps, keep a test set of real tasks, grade outputs with clear rubrics, and check your automatic judge against people.</p>`,
tech:`<p class="math">n per arm ≈ 16 · p(1 − p) / δ²   (80% power, 5% significance)</p><p>Detecting a lift from 5% to 5.5% therefore needs about 30,000 users per arm. Peeking at results and stopping early inflates false positives, unless you use sequential tests. Offline gains often fail online because logged data reflects the old policy.</p>`,
code:`import numpy as np
rng = np.random.default_rng(0)

def psi(train, live, bins=10):
    edges = np.quantile(train, np.linspace(0, 1, bins + 1))[1:-1]
    p = np.bincount(np.searchsorted(edges, train), minlength=bins) / len(train)
    q = np.bincount(np.searchsorted(edges, live),  minlength=bins) / len(live)
    p, q = np.clip(p, 1e-4, None), np.clip(q, 1e-4, None)
    return ((q - p) * np.log(q / p)).sum()

train = rng.normal(50, 10, 20_000)
for month, shift in enumerate([0, 1, 3, 6]):
    score = psi(train, rng.normal(50 + shift, 10, 5_000))
    print(month, round(score, 3), "ALERT" if score > 0.25 else "ok")`,
real:`Fraud models age quickly, because the people they try to catch are adapting to them.`,
quiz:[['Accuracy falls slowly with no errors in the logs. What is likely?',['The live data has drifted','The model forgot its weights','The GPU is too fast'],'Weights do not change by themselves. The world does.'],['What is shadow mode?',['The new model runs on real traffic, but its answers are not used','The new model answers a small share of users, and the old one answers the rest','A dark theme'],'You compare it with the old one at no risk to users.'],['You halve the effect you want to detect. How many more users do you need?',['Four times as many','Twice as many','The same'],'Sample size grows with 1/δ².']]}]}];
const LESSONS=PARTS.flatMap(p=>p.L.map(l=>Object.assign(l,{part:p.t})));
if(typeof module!=='undefined')module.exports={LESSONS,PARTS};
