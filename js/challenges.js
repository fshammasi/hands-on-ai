'use strict';
const R=String.raw;
const CPARTS=[['start','Python for AI','Never coded? Begin here. Three small programs.'],['ml','Machine learning from scratch','Build the algorithms yourself, then use the real library.'],['nn','Neural networks','From one neuron to a network that reads handwriting.'],['llm','Inside a language model','The three ideas behind every LLM, in a few lines each.'],['live','Build with a live AI','Write programs that call a real model: templates, data extraction, memory, documents, evaluation and an agent.']];
/* id, part, title, time, intro, steps, code, solution, hints, tests, fake, lesson, full (needs full Python) */
const CH=[
{id:'average',p:'start',t:'Your first program',l:'what-is-ai',i:'AI runs on numbers in lists. A function is a small machine: values go in, one value comes out.',
s:['Press Run and read the output.','Replace <code>0</code> so <code>average</code> returns the total divided by how many numbers there are.','Press Check my answer.'],
c:R`# A list of exam scores
scores = [70, 85, 90, 55]

def average(numbers):
    # sum(numbers) adds them up, len(numbers) counts them
    return 0

print("The average is", average(scores))
`,a:R`scores = [70, 85, 90, 55]

def average(numbers):
    return sum(numbers) / len(numbers)

print("The average is", average(scores))
`,h:['Division is written with a slash: 10 / 2.','The whole line is: return sum(numbers) / len(numbers)'],
x:[['average([2, 4]) is 3','assert average([2,4])==3, "You returned "+str(average([2,4]))'],['It works for other lists too','assert average([10,20,60])==30, "average([10,20,60]) should be 30, you returned "+str(average([10,20,60]))']]},
{id:'spam-rule',p:'start',t:'A spam filter with rules',l:'rules-vs-learning',i:'Before machines learned, people wrote rules. You will write one, and feel where it breaks.',
s:['Make <code>is_spam</code> return <code>True</code> when the message contains any word in <code>BAD</code>.','Capital letters should not matter.','Run it. Which message does your rule get wrong?'],
c:R`BAD = ["prize", "winner", "free"]

def is_spam(message):
    text = message.lower()      # "FREE" becomes "free"
    for word in BAD:
        # if word is in text, return True
        pass
    return False

print(is_spam("You are a WINNER"))
print(is_spam("Lunch at noon?"))
print(is_spam("Are you free for lunch?"))
`,a:R`BAD = ["prize", "winner", "free"]

def is_spam(message):
    text = message.lower()
    for word in BAD:
        if word in text:
            return True
    return False

print(is_spam("You are a WINNER"))
print(is_spam("Lunch at noon?"))
print(is_spam("Are you free for lunch?"))
`,h:['Replace pass with an if. It ends with a colon: if word in text:','Indent return True one step further than the if.'],
x:[['Finds a bad word','assert is_spam("claim your prize now")==True, "This contains prize, so it should be True"'],['Ignores capitals','assert is_spam("FREE money")==True, "FREE should count as free"'],['Leaves normal messages alone','assert is_spam("see you tomorrow")==False, "No bad word here, so it should be False"']]},
{id:'count-words',p:'start',t:'Count words',l:'tokens',i:'Language models start by counting. A dictionary stores a number for each word.',
s:['Complete <code>count_words</code> so it returns how often each word appears.','Use <code>counts.get(word, 0)</code>, which gives 0 for a word you have not seen yet.'],
c:R`def count_words(text):
    counts = {}
    for word in text.split():
        # add 1 to this word's count
        counts[word] = 0
    return counts

print(count_words("the cat and the dog and the bird"))
`,a:R`def count_words(text):
    counts = {}
    for word in text.split():
        counts[word] = counts.get(word, 0) + 1
    return counts

print(count_words("the cat and the dog and the bird"))
`,h:['The new count is the old count plus 1.','counts[word] = counts.get(word, 0) + 1'],
x:[['Counts repeats','r=count_words("a b a")\nassert r.get("a")==2, "a appears twice, you counted "+str(r.get("a"))'],['Counts single words','assert count_words("a b a").get("b")==1, "b appears once"'],['Empty text gives an empty dictionary','assert count_words("")=={}, "Expected {}"']]},

{id:'knn',p:'ml',t:'Nearest neighbours',l:'nearest-neighbours',i:'To name a new fruit, find the most similar ones you already know and let them vote.',
s:['Complete <code>distance</code>: the square root of the squared differences, added up.','Complete <code>predict</code>: sort the examples by distance, keep the closest <code>k</code>, return the most common label.'],
c:R`import math

# (weight in grams, sourness out of 10), label
fruit = [((120, 9), "lemon"), ((130, 8), "lemon"), ((115, 9), "lemon"),
         ((180, 3), "apple"), ((170, 4), "apple"), ((190, 2), "apple")]

def distance(p, q):
    # TODO: use math.sqrt
    return 0

def predict(examples, point, k=3):
    ranked = sorted(examples, key=lambda e: distance(e[0], point))
    labels = [label for features, label in ranked[:k]]
    # TODO: return the label that appears most often in labels
    return labels[0]

print(predict(fruit, (125, 7)))
print(predict(fruit, (175, 3)))
`,a:R`import math

fruit = [((120, 9), "lemon"), ((130, 8), "lemon"), ((115, 9), "lemon"),
         ((180, 3), "apple"), ((170, 4), "apple"), ((190, 2), "apple")]

def distance(p, q):
    return math.sqrt(sum((a - b) ** 2 for a, b in zip(p, q)))

def predict(examples, point, k=3):
    ranked = sorted(examples, key=lambda e: distance(e[0], point))
    labels = [label for features, label in ranked[:k]]
    return max(labels, key=labels.count)

print(predict(fruit, (125, 7)))
print(predict(fruit, (175, 3)))
`,h:['For two numbers: math.sqrt((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2)','max(labels, key=labels.count) picks the most common label.'],
x:[['distance((0, 0), (3, 4)) is 5','assert abs(distance((0,0),(3,4))-5)<1e-6, "You returned "+str(distance((0,0),(3,4)))'],['Finds the right fruit','assert predict(fruit,(178,3))=="apple", "(178, 3) sits among the apples"'],['The majority wins, not just the closest','e=[((0,0),"x"),((1,0),"y"),((2,0),"y")]\nassert predict(e,(0,0),3)=="y", "Two of the three neighbours say y"']]},
{id:'gradient',p:'ml',t:'Teach a line to fit',l:'gradient-descent',i:'This loop trains almost every modern AI: guess, measure the error, nudge, repeat.',
s:['The gradients are ready. Update <code>w</code> and <code>b</code> by stepping against them: subtract <code>rate * gradient</code>.','Run it. The true rule is y = 3x + 2.','Try <code>rate = 0.3</code> and see what breaks.'],
c:R`xs = [0, 1, 2, 3, 4]
ys = [2, 5, 8, 11, 14]          # secretly y = 3x + 2

def train(xs, ys, rate=0.05, steps=1000):
    w, b = 0.0, 0.0
    n = len(xs)
    for step in range(steps):
        errors = [w * x + b - y for x, y in zip(xs, ys)]
        grad_w = 2 * sum(e * x for e, x in zip(errors, xs)) / n
        grad_b = 2 * sum(errors) / n
        # TODO: move w and b a small step downhill
        if step % 200 == 0:
            print(step, "error", round(sum(e * e for e in errors) / n, 4))
    return w, b

w, b = train(xs, ys)
print("learned: y =", round(w, 2), "x +", round(b, 2))
`,a:R`xs = [0, 1, 2, 3, 4]
ys = [2, 5, 8, 11, 14]

def train(xs, ys, rate=0.05, steps=1000):
    w, b = 0.0, 0.0
    n = len(xs)
    for step in range(steps):
        errors = [w * x + b - y for x, y in zip(xs, ys)]
        grad_w = 2 * sum(e * x for e, x in zip(errors, xs)) / n
        grad_b = 2 * sum(errors) / n
        w = w - rate * grad_w
        b = b - rate * grad_b
        if step % 200 == 0:
            print(step, "error", round(sum(e * e for e in errors) / n, 4))
    return w, b

w, b = train(xs, ys)
print("learned: y =", round(w, 2), "x +", round(b, 2))
`,h:['The gradient points uphill, so go the other way.','w = w - rate * grad_w, and the same for b.'],
x:[['Finds the slope 3','r=train([0,1,2,3,4],[2,5,8,11,14],0.05,1000)\nassert abs(r[0]-3)<.05, "Your slope is "+str(round(r[0],3))'],['Finds the start 2','r=train([0,1,2,3,4],[2,5,8,11,14],0.05,1000)\nassert abs(r[1]-2)<.1, "Your b is "+str(round(r[1],3))'],['Learns a different line too','r=train([0,1,2],[5,4,3],0.1,1500)\nassert abs(r[0]+1)<.05, "For y = 5 - x the slope should be -1, yours is "+str(round(r[0],3))']]},
{id:'scores',p:'ml',t:'Is it any good?',l:'measuring',i:'A model that always says “healthy” can be 95% accurate and useless. Write the three scores that reveal it.',
s:['1 means ill, 0 means healthy.','Accuracy: share of all guesses that are right.','Precision: of those called ill, how many are ill.','Recall: of those really ill, how many were found.','Return 0 when you would divide by zero.'],
c:R`truth = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
guess = [1, 0, 0, 1, 0, 0, 0, 0, 0, 0]

def scores(truth, guess):
    caught = sum(1 for t, g in zip(truth, guess) if t == 1 and g == 1)
    called = sum(guess)          # everyone we called ill
    ill = sum(truth)             # everyone who really is ill
    accuracy = 0
    precision = 0
    recall = 0
    return accuracy, precision, recall

print("accuracy, precision, recall:", scores(truth, guess))
print("always healthy:", scores(truth, [0] * 10))
`,a:R`truth = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
guess = [1, 0, 0, 1, 0, 0, 0, 0, 0, 0]

def scores(truth, guess):
    caught = sum(1 for t, g in zip(truth, guess) if t == 1 and g == 1)
    called = sum(guess)
    ill = sum(truth)
    accuracy = sum(1 for t, g in zip(truth, guess) if t == g) / len(truth)
    precision = caught / called if called else 0
    recall = caught / ill if ill else 0
    return accuracy, precision, recall

print("accuracy, precision, recall:", scores(truth, guess))
print("always healthy:", scores(truth, [0] * 10))
`,h:['For accuracy, count the pairs where t == g, then divide by len(truth).','precision = caught / called if called else 0'],
x:[['Accuracy is right','assert abs(scores([1,1,0,0],[1,0,0,0])[0]-.75)<1e-6, "3 of 4 are right, so 0.75"'],['Precision is right','assert abs(scores([1,0,0,1],[1,1,0,1])[1]-2/3)<1e-6, "3 were called ill and 2 of them are, so 0.667"'],['Recall is right','assert abs(scores([1,1,1,1],[1,0,0,0])[2]-.25)<1e-6, "1 of 4 ill people found, so 0.25"'],['No crash when nobody is called ill','assert scores([1,0],[0,0])[1]==0, "Precision should be 0 here"']]},
{id:'kmeans',p:'ml',t:'Find the groups',l:'clustering',i:'No labels at all. K-means repeats two steps: join the nearest centre, then move each centre to the middle of its group.',
s:['Complete step 1: choose the index of the nearest centre for each number.','Complete step 2: move each centre to the average of its group.'],
c:R`ages = [18, 20, 22, 19, 45, 47, 50, 44, 71, 75, 78]

def kmeans(data, centres, rounds=10):
    centres = list(centres)
    for _ in range(rounds):
        groups = [[] for c in centres]
        for x in data:
            gaps = [abs(x - c) for c in centres]
            nearest = 0              # TODO: position of the smallest gap
            groups[nearest].append(x)
        for i, g in enumerate(groups):
            if g:
                pass                 # TODO: centres[i] becomes the average of g
    return centres, groups

centres, groups = kmeans(ages, [10, 30, 60])
for c, g in zip(centres, groups):
    print(round(c, 1), g)
`,a:R`ages = [18, 20, 22, 19, 45, 47, 50, 44, 71, 75, 78]

def kmeans(data, centres, rounds=10):
    centres = list(centres)
    for _ in range(rounds):
        groups = [[] for c in centres]
        for x in data:
            gaps = [abs(x - c) for c in centres]
            nearest = gaps.index(min(gaps))
            groups[nearest].append(x)
        for i, g in enumerate(groups):
            if g:
                centres[i] = sum(g) / len(g)
    return centres, groups

centres, groups = kmeans(ages, [10, 30, 60])
for c, g in zip(centres, groups):
    print(round(c, 1), g)
`,h:['gaps.index(min(gaps)) gives the position of the smallest gap.','centres[i] = sum(g) / len(g)'],
x:[['Two clear groups are found','c,g=kmeans([1,2,3,101,102,103],[0,50])\nassert sorted(len(q) for q in g)==[3,3], "Expected 3 and 3, got sizes "+str([len(q) for q in g])'],['Centres land in the middle','c,g=kmeans([1,2,3,101,102,103],[0,50])\nassert abs(c[0]-2)<1e-6 and abs(c[1]-102)<1e-6, "Expected 2 and 102, got "+str(c)'],['Works with three groups','c,g=kmeans([1,2,50,51,99,100],[0,40,90])\nassert [len(q) for q in g]==[2,2,2], "Got sizes "+str([len(q) for q in g])']]},
{id:'sklearn',p:'ml',full:1,t:'Use the professional tool',l:'overfitting',i:'scikit-learn is what people use at work. This is real medical data: 569 breast tumours, 30 measurements each.',
s:['Train on <code>X_train</code> only, then score on <code>X_test</code>.','Store the test score in <code>test_score</code>. Aim for at least 0.94.','Compare with the score on the training data. A big gap means memorising.'],
c:R`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=1)

model = RandomForestClassifier(n_estimators=100, random_state=1)
# TODO: model.fit(...) on the training data

test_score = 0      # TODO: model.score(...) on the test data
print("test score:", round(test_score, 3))
`,a:R`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=1)

model = RandomForestClassifier(n_estimators=100, random_state=1)
model.fit(X_train, y_train)

test_score = model.score(X_test, y_test)
print("test score:", round(test_score, 3))
print("training score:", round(model.score(X_train, y_train), 3))
`,h:['model.fit(X_train, y_train)','test_score = model.score(X_test, y_test)'],
x:[['The model is trained','assert hasattr(model,"classes_"), "Call model.fit with the training data"'],['test_score is the real test score','assert abs(test_score-model.score(X_test,y_test))<1e-9, "Score on X_test and y_test"'],['Scores at least 0.94','assert test_score>=.94, "You have "+str(round(test_score,3))']]},

{id:'neuron',p:'nn',t:'Build one neuron',l:'neuron',i:'Multiply each input by a weight, add a bias, and fire if the total is above zero.',
s:['Complete <code>neuron</code>.','Choose three numbers for <code>AND</code> so it fires only when both inputs are 1.','Do the same for <code>OR</code>: fire when at least one is 1.'],
c:R`def neuron(a, b, w1, w2, bias):
    # TODO: return 1 if the total is above 0, otherwise 0
    return 0

#      w1 w2 bias
AND = (0, 0, 0)
OR  = (0, 0, 0)

for a in [0, 1]:
    for b in [0, 1]:
        print(a, b, " AND:", neuron(a, b, *AND), " OR:", neuron(a, b, *OR))
`,a:R`def neuron(a, b, w1, w2, bias):
    return 1 if a * w1 + b * w2 + bias > 0 else 0

AND = (1, 1, -1.5)
OR  = (1, 1, -0.5)

for a in [0, 1]:
    for b in [0, 1]:
        print(a, b, " AND:", neuron(a, b, *AND), " OR:", neuron(a, b, *OR))
`,h:['total = a * w1 + b * w2 + bias','With both weights 1, the total is 0, 1 or 2 before the bias. Which bias lets only 2 through?'],
x:[['The neuron adds up correctly','assert neuron(1,1,2,3,-4)==1 and neuron(1,0,2,3,-4)==0, "2+3-4 is above 0, but 2-4 is not"'],['AND works','assert [neuron(a,b,*AND) for a in (0,1) for b in (0,1)]==[0,0,0,1], "Check the rows printed by Run"'],['OR works','assert [neuron(a,b,*OR) for a in (0,1) for b in (0,1)]==[0,1,1,1], "Check the rows printed by Run"']]},
{id:'backprop',p:'nn',t:'Train a network by hand',l:'networks',i:'One neuron cannot solve “exactly one is on”. Four hidden neurons can, and here you write the learning step yourself.',
s:['The forward pass and the blame for each neuron (<code>d_out</code>, <code>d_hid</code>) are ready.','Update the output weights <code>v</code> and the hidden weights <code>w</code>: subtract <code>rate × blame × the input that weight saw</code>.','Run it and watch the error fall.'],
c:R`import math, random

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def train(data, rate=0.8, rounds=5000, seed=3):
    random.seed(seed)
    H = 4
    w = [[random.uniform(-1, 1) for _ in range(3)] for _ in range(H)]   # inputs + bias
    v = [random.uniform(-1, 1) for _ in range(H + 1)]                   # hidden + bias

    def forward(a, b):
        x = [a, b, 1]
        h = [sigmoid(sum(wi * xi for wi, xi in zip(row, x))) for row in w] + [1]
        return x, h, sigmoid(sum(vi * hi for vi, hi in zip(v, h)))

    for r in range(rounds):
        loss = 0
        for a, b, target in data:
            x, h, out = forward(a, b)
            loss += (out - target) ** 2
            d_out = out - target
            d_hid = [d_out * v[j] * h[j] * (1 - h[j]) for j in range(H)]
            for j in range(H + 1):
                pass     # TODO: update v[j]. The input it saw is h[j]
            for j in range(H):
                for i in range(3):
                    pass # TODO: update w[j][i]. The input it saw is x[i]
        if r % 1000 == 0:
            print("round", r, "error", round(loss, 4))
    return lambda a, b: forward(a, b)[2]

XOR = [(0, 0, 0), (0, 1, 1), (1, 0, 1), (1, 1, 0)]
net = train(XOR)
for a, b, t in XOR:
    print(a, b, "->", round(net(a, b), 2), "wanted", t)
`,a:'',h:['v[j] -= rate * d_out * h[j]','w[j][i] -= rate * d_hid[j] * x[i]'],
x:[['Learns “exactly one is on”','net=train(XOR)\nassert all(abs(net(a,b)-t)<.2 for a,b,t in XOR), "Outputs: "+str([round(net(a,b),2) for a,b,t in XOR])'],['Learns “neither is on” too','D=[(0,0,1),(0,1,0),(1,0,0),(1,1,0)]\nn2=train(D)\nassert all(abs(n2(a,b)-t)<.2 for a,b,t in D), "Outputs: "+str([round(n2(a,b),2) for a,b,t in D])']]},
{id:'digits',p:'nn',full:1,t:'Read handwriting',l:'vision',i:'1,797 real handwritten digits, 8 × 8 pixels each. Train a network and look at its mistakes.',
s:['Choose the hidden layer sizes, for example <code>(32,)</code> for one layer of 32.','Train on the training set and store the test accuracy in <code>test_score</code>. Aim for 0.95 or more.','The chart shows test digits with your guess. Change the code to show only the wrong ones.'],
c:R`from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
import matplotlib.pyplot as plt

X, y = load_digits(return_X_y=True)
X = X / 16                      # pixels from 0 to 1
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)

net = MLPClassifier(hidden_layer_sizes=(2,), max_iter=400, random_state=0)
net.fit(X_train, y_train)

test_score = net.score(X_test, y_test)
print("test accuracy:", round(test_score, 3))

guess = net.predict(X_test)
for i in range(10):
    plt.subplot(2, 5, i + 1)
    plt.imshow(X_test[i].reshape(8, 8), cmap="gray_r")
    plt.title(f"says {guess[i]}")
    plt.axis("off")
plt.show()
`,a:'',h:['Two neurons cannot tell ten digits apart. Give it many more.','hidden_layer_sizes=(64,) is plenty.'],
x:[['test_score comes from the test set','assert abs(test_score-net.score(X_test,y_test))<1e-9, "Use X_test and y_test"'],['Test accuracy is at least 0.95','assert test_score>=.95, "You have "+str(round(test_score,3))+". Try more neurons."']]},

{id:'bigram',p:'llm',t:'A tiny language model',l:'next-word',i:'Count which word follows which, then write by picking a likely next word. ChatGPT and Claude do the same job with far more context.',
s:['Complete <code>learn</code>: add each next word to the list for the word before it.','Run it several times. Then paste in your own text.'],
c:R`import random

text = "the cat sat on the mat . the dog sat on the cat . the cat saw the dog ."

def learn(text):
    words = text.split()
    follows = {}
    for now, nxt in zip(words, words[1:]):
        # TODO: follows[now] should be a list of every word seen after it
        follows[now] = []
    return follows

def write(follows, word, n=12):
    out = [word]
    for _ in range(n):
        if not follows.get(word):
            break
        word = random.choice(follows[word])
        out.append(word)
    return " ".join(out)

model = learn(text)
print("after 'the':", model["the"])
print(write(model, "the"))
`,a:R`import random

text = "the cat sat on the mat . the dog sat on the cat . the cat saw the dog ."

def learn(text):
    words = text.split()
    follows = {}
    for now, nxt in zip(words, words[1:]):
        follows.setdefault(now, []).append(nxt)
    return follows

def write(follows, word, n=12):
    out = [word]
    for _ in range(n):
        if not follows.get(word):
            break
        word = random.choice(follows[word])
        out.append(word)
    return " ".join(out)

model = learn(text)
print("after 'the':", model["the"])
print(write(model, "the"))
`,h:['If now is not in follows yet, create an empty list. Then append nxt.','follows.setdefault(now, []).append(nxt) does both at once.'],
x:[['Remembers every follower','m=learn("a b a c a b")\nassert sorted(m["a"])==["b","b","c"], "After a came b, c and b. You have "+str(m.get("a"))'],['Keeps repeats, so common words stay likely','assert learn("x y x y x z")["x"].count("y")==2, "y followed x twice"'],['Writes a sentence','s=write(learn("a b c d"),"a",3)\nassert s=="a b c d", "Expected a b c d, got "+s']]},
{id:'temperature',p:'llm',t:'Turn the temperature dial',l:'next-word',i:'A model gives every word a score. Softmax turns scores into chances, and temperature decides how adventurous the choice is.',
s:['Complete <code>softmax</code>: divide each score by the temperature, take <code>math.exp</code>, then divide each by the total.','Compare the chances at 0.3, 1 and 3.'],
c:R`import math

words  = ["mat", "sofa", "moon", "spoon"]
scores = [3.0, 2.0, 0.5, -1.0]

def softmax(scores, temperature=1.0):
    # TODO
    return [0 for s in scores]

for t in [0.3, 1, 3]:
    chances = softmax(scores, t)
    print("temperature", t)
    for w, p in zip(words, chances):
        print("  ", w.ljust(6), "#" * round(p * 40), str(round(p * 100)) + "%")
`,a:R`import math

words  = ["mat", "sofa", "moon", "spoon"]
scores = [3.0, 2.0, 0.5, -1.0]

def softmax(scores, temperature=1.0):
    powers = [math.exp(s / temperature) for s in scores]
    total = sum(powers)
    return [p / total for p in powers]

for t in [0.3, 1, 3]:
    chances = softmax(scores, t)
    print("temperature", t)
    for w, p in zip(words, chances):
        print("  ", w.ljust(6), "#" * round(p * 40), str(round(p * 100)) + "%")
`,h:['First build a list: [math.exp(s / temperature) for s in scores]','Then divide every item by the sum of that list.'],
x:[['Chances add up to 1','assert abs(sum(softmax([1,2,3]))-1)<1e-6, "They add up to "+str(sum(softmax([1,2,3])))'],['Equal scores get equal chances','assert all(abs(p-.25)<1e-6 for p in softmax([5,5,5,5])), "Each should be 0.25"'],['Low temperature is more certain','assert max(softmax([1,2],.2))>max(softmax([1,2],2))+.1, "A low temperature should favour the top score"']]},
{id:'attention',p:'llm',t:'Write attention',l:'attention',i:'The idea behind transformers: score every word against a question, turn the scores into weights, and blend.',
s:['Complete <code>dot</code>: multiply matching numbers and add them up.','Complete <code>attend</code>: score each key against the query, divide by the square root of the length, apply softmax, and blend the values.'],
c:R`import math

def softmax(s):
    e = [math.exp(x) for x in s]
    return [x / sum(e) for x in e]

def dot(a, b):
    return 0        # TODO

def attend(query, keys, values):
    d = len(query)
    scores = [0 for k in keys]       # TODO: dot(query, k) / math.sqrt(d)
    weights = softmax(scores)
    # TODO: add up weight * value for each position
    mixed = [0 for i in range(len(values[0]))]
    return weights, mixed

words = ["cat", "mat", "tired"]
keys  = [[4, 0], [0, 4], [1, 1]]
values = [[1, 0], [0, 1], [0.5, 0.5]]
weights, mixed = attend([3, 0], keys, values)      # "it" asks: who is alive?
for w, p in zip(words, weights):
    print(w, round(p, 3))
print("blend:", [round(m, 3) for m in mixed])
`,a:R`import math

def softmax(s):
    e = [math.exp(x) for x in s]
    return [x / sum(e) for x in e]

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def attend(query, keys, values):
    d = len(query)
    scores = [dot(query, k) / math.sqrt(d) for k in keys]
    weights = softmax(scores)
    mixed = [sum(w * v[i] for w, v in zip(weights, values)) for i in range(len(values[0]))]
    return weights, mixed

words = ["cat", "mat", "tired"]
keys  = [[4, 0], [0, 4], [1, 1]]
values = [[1, 0], [0, 1], [0.5, 0.5]]
weights, mixed = attend([3, 0], keys, values)
for w, p in zip(words, weights):
    print(w, round(p, 3))
print("blend:", [round(m, 3) for m in mixed])
`,h:['dot: sum(x * y for x, y in zip(a, b))','One position of the blend: sum(w * v[i] for w, v in zip(weights, values))'],
x:[['dot([1, 2], [3, 4]) is 11','assert dot([1,2],[3,4])==11, "You returned "+str(dot([1,2],[3,4]))'],['Scores are divided by the square root of the length','w,m=attend([2,0,0,0],[[1,0,0,0],[0,0,0,0]],[[1],[0]])\nassert abs(w[0]-math.exp(1)/(math.exp(1)+1))<1e-6, "Divide each score by math.sqrt(d)"'],['The blend mixes the values','w,m=attend([1,0],[[1,0],[1,0]],[[2,4],[4,8]])\nassert abs(m[0]-3)<1e-6 and abs(m[1]-6)<1e-6, "Equal weights should give [3, 6], you have "+str(m)']]},

{id:'first-call',p:'live',t:'Your first AI call',l:'prompting',i:'<code>await ask(prompt)</code> sends text to a real AI and gives you its reply. Your job is the prompt around the user’s words.',
s:['Build a prompt that uses both <code>topic</code> and <code>audience</code>, and asks for at most two sentences.','Send it with <code>await ask(...)</code> and return the reply.','Run it with your own topics.'],
c:R`from ai import ask

async def explain(topic, audience):
    prompt = "Explain something."        # TODO: use topic and audience
    return await ask(prompt)

print(await explain("black holes", "a 7-year-old"))
print()
print(await explain("black holes", "a physics student"))
`,a:R`from ai import ask

async def explain(topic, audience):
    prompt = f"Explain {topic} to {audience}. Use at most two sentences."
    return await ask(prompt)

print(await explain("black holes", "a 7-year-old"))
print()
print(await explain("black holes", "a physics student"))
`,h:['An f-string drops values into text: f"Explain {topic}"','Say who it is for and how long it should be in the same string.'],
f:'def reply(p):\n    return "REPLY"\n',x:[['The prompt names the topic and the audience','calls.clear()\nr=await explain("tides","a sailor")\nassert "tides" in text_of(calls[-1]) and "a sailor" in text_of(calls[-1]), "Your prompt was: "+text_of(calls[-1])'],['The prompt asks for at most two sentences','r=await explain("tides","a sailor")\nassert "two sentence" in text_of(calls[-1]).lower() or "2 sentence" in text_of(calls[-1]).lower(), "Mention two sentences in the prompt"'],['It returns the AI’s reply','r=await explain("tides","a sailor")\nassert r=="REPLY", "Return what ask gives you"']]},
{id:'extract',p:'live',t:'Turn messy text into data',l:'prompting',i:'Programs need data, not prose. Ask the AI for JSON, then never trust it blindly: check before you use it.',
s:['Ask for only JSON with the keys <code>name</code>, <code>item</code> and <code>urgent</code> (true or false).','The reply may have words around the JSON. Cut from the first <code>{</code> to the last <code>}</code>, then use <code>json.loads</code>.','If that fails, return <code>None</code> instead of crashing.'],
c:R`import json
from ai import ask

async def extract(message):
    reply = await ask("Read this: " + message)     # TODO: ask for JSON with name, item, urgent
    # TODO: cut out the {...} part, turn it into a dictionary, return None if it fails
    return reply

order = "Hi, Sara here. My kettle arrived broken and I need a new one before Friday!"
data = await extract(order)
print(data)
`,a:R`import json
from ai import ask

async def extract(message):
    reply = await ask(
        "Reply with only a JSON object with the keys name (text), item (text) "
        "and urgent (true or false). Customer message:\n" + message)
    try:
        return json.loads(reply[reply.index("{"):reply.rindex("}") + 1])
    except ValueError:
        return None

order = "Hi, Sara here. My kettle arrived broken and I need a new one before Friday!"
data = await extract(order)
print(data)
`,h:['reply[reply.index("{"):reply.rindex("}") + 1] keeps only the JSON part.','Wrap it in try: and except ValueError: return None. That covers both a missing bracket and broken JSON.'],
f:'mode=["ok"]\ndef reply(p):\n    if mode[0]=="bad":\n        return "Sorry, I cannot do that."\n    if mode[0]=="broken":\n        return "{name: oops"+"}"\n    return "Sure! Here you go:\\n{\\"name\\": \\"Omar\\", \\"item\\": \\"lamp\\", \\"urgent\\": false}\\nAnything else?"\n',
x:[['The prompt asks for JSON and the three keys','calls.clear()\nr=await extract("hello")\np=text_of(calls[-1]).lower()\nassert all(k in p for k in ["json","name","item","urgent"]), "Name json, name, item and urgent in the prompt"'],['Finds JSON with chatter around it','mode[0]="ok"\nr=await extract("x")\nassert r=={"name":"Omar","item":"lamp","urgent":False}, "Got "+str(r)'],['Returns None when there is no JSON','mode[0]="bad"\nr=await extract("x")\nassert r is None, "Expected None, got "+str(r)'],['Returns None when the JSON is broken','mode[0]="broken"\nr=await extract("x")\nassert r is None, "Expected None, got "+str(r)']]},
{id:'memory',p:'live',t:'Give a chatbot memory',l:'training-llms',i:'The model remembers nothing between calls. A chat feels continuous only because your program sends the whole conversation every time.',
s:['A conversation is a list of <code>{"role": ..., "content": ...}</code>. Roles are <code>"user"</code> and <code>"assistant"</code>.','In <code>say</code>: add the user’s message, call <code>ask(self.messages)</code>, add the reply as assistant, return it.','Run it. Does it remember the name?'],
c:R`from ai import ask

class Chat:
    def __init__(self, rules):
        self.messages = [{"role": "user", "content": rules}]

    async def say(self, text):
        # TODO: remember the user's message and the reply
        return await ask(text)

bot = Chat("You are a friendly guide. Answer in one short sentence.")
print(await bot.say("Hi, my name is Noor."))
print(await bot.say("What is my name?"))
print(len(bot.messages), "messages in memory")
`,a:R`from ai import ask

class Chat:
    def __init__(self, rules):
        self.messages = [{"role": "user", "content": rules}]

    async def say(self, text):
        self.messages.append({"role": "user", "content": text})
        reply = await ask(self.messages)
        self.messages.append({"role": "assistant", "content": reply})
        return reply

bot = Chat("You are a friendly guide. Answer in one short sentence.")
print(await bot.say("Hi, my name is Noor."))
print(await bot.say("What is my name?"))
print(len(bot.messages), "messages in memory")
`,h:['self.messages.append({"role": "user", "content": text}) comes before the call.','After the call, append the reply with the role "assistant".'],
f:'def reply(p):\n    return "I heard: "+(p[-1]["content"] if isinstance(p,list) else p)\n',
x:[['The whole conversation is sent','calls.clear()\nb=Chat("RULES")\nr=await b.say("one")\nr=await b.say("two")\nt=text_of(calls[-1])\nassert "RULES" in t and "one" in t and "two" in t, "The second call should include the rules and the first message"'],['Replies are remembered as assistant','b=Chat("RULES")\nr=await b.say("one")\nassert b.messages[-1]["role"]=="assistant" and b.messages[-1]["content"]=="I heard: one", "Last message is "+str(b.messages[-1])'],['Roles are in the right order','b=Chat("R")\nr=await b.say("a")\nr=await b.say("b")\nassert [m["role"] for m in b.messages]==["user","user","assistant","user","assistant"], "Got "+str([m["role"] for m in b.messages])']]},
{id:'rag',p:'live',t:'Answer from your documents',l:'rag-agents',i:'This is RAG, the pattern behind most company assistants: find the right page first, then let the AI answer from it.',
s:['Complete <code>search</code>: score each page by how many question words it shares, and return the best page. Return <code>None</code> if nothing matches.','In <code>answer</code>, put the page in the prompt and tell the AI to use only that page.','Without a matching page, return <code>"I don\'t know."</code> and do not call the AI.'],
c:R`import re
from ai import ask

PAGES = ["Opening hours: the library opens at 9 am and closes at 8 pm on weekdays.",
         "Late fees: a late book costs 20 cents per day, up to 5 dollars.",
         "Study rooms: each room seats six people and is booked online."]
SMALL = {"the", "a", "is", "it", "at", "on", "for", "and", "to", "do", "you",
         "how", "what", "when", "does", "many", "much", "i", "in", "of"}

def words(text):
    return set(re.findall(r"[a-z0-9]+", text.lower())) - SMALL

def search(question):
    # TODO: len(words(question) & words(page)) counts shared words
    return PAGES[0]

async def answer(question):
    page = search(question)
    # TODO: no page? Answer "I don't know."
    return await ask(question)        # TODO: include the page and the rule

print(await answer("What does a late book cost?"))
print(await answer("How many people fit in study rooms?"))
print(await answer("Do you sell pizza?"))
`,a:R`import re
from ai import ask

PAGES = ["Opening hours: the library opens at 9 am and closes at 8 pm on weekdays.",
         "Late fees: a late book costs 20 cents per day, up to 5 dollars.",
         "Study rooms: each room seats six people and is booked online."]
SMALL = {"the", "a", "is", "it", "at", "on", "for", "and", "to", "do", "you",
         "how", "what", "when", "does", "many", "much", "i", "in", "of"}

def words(text):
    return set(re.findall(r"[a-z0-9]+", text.lower())) - SMALL

def search(question):
    best = max(PAGES, key=lambda page: len(words(question) & words(page)))
    return best if words(question) & words(best) else None

async def answer(question):
    page = search(question)
    if page is None:
        return "I don't know."
    return await ask("Answer in one sentence, using only this page. If the answer "
                     f"is not there, say you don't know.\n\nPage: {page}\n\nQuestion: {question}")

print(await answer("What does a late book cost?"))
print(await answer("How many people fit in study rooms?"))
print(await answer("Do you sell pizza?"))
`,h:['max(PAGES, key=lambda page: len(words(question) & words(page))) finds the best page.','Check it really shares a word before returning it, otherwise return None.'],
f:'def reply(p):\n    return "ANSWER"\n',
x:[['Finds the right page','r=search("how are study rooms booked?")\nassert r and "Study rooms" in r, "You returned: "+str(r)'],['Returns None when nothing matches','assert search("do you sell pizza?") is None, "No page mentions pizza"'],['The page goes into the prompt, with the rule','calls.clear()\nr=await answer("late book cost?")\nt=text_of(calls[-1]) if calls else ""\nassert "20 cents" in t and "late book cost?" in t and "only" in t.lower(), "The prompt needs the page, the question, and the word only"'],['Says so when it does not know','calls.clear()\nr=await answer("sell pizza?")\nassert r=="I don\'t know." and not calls, "Return I don\'t know. without calling the AI. You returned: "+str(r)']]},
{id:'evals',p:'live',t:'Which prompt is better?',l:'measuring',i:'Professionals do not guess, they measure. Run two prompts on the same labelled examples and compare the scores.',
s:['Complete <code>score</code>: ask about every example, and return the share answered correctly.','Accept answers with different capitals, spaces or a full stop.','Run it, then improve prompt B.'],
c:R`from ai import ask

TESTS = [("The battery died after one day.", "negative"),
         ("Great sound and a fair price.", "positive"),
         ("Oh wonderful, it broke again.", "negative"),
         ("It does what it says.", "positive")]

A = "Is this good? {text}"
B = "Label the review as positive or negative. Watch for sarcasm. Reply with one word only.\nReview: {text}"

async def score(prompt, tests):
    right = 0
    for text, label in tests:
        reply = await ask(prompt.replace("{text}", text))
        # TODO: tidy the reply, compare it with label, count it
    return right

print("prompt A:", await score(A, TESTS))
print("prompt B:", await score(B, TESTS))
`,a:R`from ai import ask

TESTS = [("The battery died after one day.", "negative"),
         ("Great sound and a fair price.", "positive"),
         ("Oh wonderful, it broke again.", "negative"),
         ("It does what it says.", "positive")]

A = "Is this good? {text}"
B = "Label the review as positive or negative. Watch for sarcasm. Reply with one word only.\nReview: {text}"

async def score(prompt, tests):
    right = 0
    for text, label in tests:
        reply = await ask(prompt.replace("{text}", text))
        if reply.strip().strip(".").lower() == label:
            right += 1
    return right / len(tests)

print("prompt A:", await score(A, TESTS))
print("prompt B:", await score(B, TESTS))
`,h:['reply.strip().strip(".").lower() removes spaces and full stops and makes it lower case.','Divide by len(tests) at the end to get a share from 0 to 1.'],
f:'def reply(p):\n    return " Positive.\\n" if "good" in text_of(p) else "negative"\n',
x:[['Every example is asked once','calls.clear()\nr=await score("Label: {text}",[("good one","positive"),("awful","negative"),("good two","negative")])\nassert len(calls)==3, "Expected 3 calls, got "+str(len(calls))'],['Two of three right gives 0.67','r=await score("Label: {text}",[("good one","positive"),("awful","negative"),("good two","negative")])\nassert abs(r-2/3)<1e-6, "You returned "+str(r)'],['All right gives 1','r=await score("{text}",[("good","positive")])\nassert r==1, "Positive with a full stop should match positive. You returned "+str(r)']]},
{id:'agent',p:'live',t:'Build an agent with a tool',l:'rag-agents',i:'Language models are weak at arithmetic. Give one a calculator and a loop, and it becomes an agent: it decides, your code acts, it sees the result.',
s:['The AI replies with <code>CALC: 12 * 7</code> to use the tool, or <code>ANSWER: ...</code> when done.','When you see <code>CALC:</code>, run <code>calculator</code> and add the result to the conversation as a user message.','When you see <code>ANSWER:</code>, return the text after it. Stop after <code>max_steps</code>.'],
c:R`import re
from ai import ask

RULES = """Solve the task step by step. You cannot do arithmetic yourself.
Reply with exactly one line, either
CALC: <numbers and + - * / only>
or
ANSWER: <final answer>"""

def calculator(expression):
    if not re.match(r"^[0-9+*/(). -]+$", expression):
        return "error: only numbers and + - * / are allowed"
    try:
        return str(eval(expression))       # safe here: only arithmetic gets through
    except Exception:
        return "error: could not work that out"

async def agent(task, max_steps=5):
    messages = [{"role": "user", "content": RULES + "\n\nTask: " + task}]
    for step in range(max_steps):
        reply = (await ask(messages)).strip()
        print("AI:", reply)
        messages.append({"role": "assistant", "content": reply})
        # TODO: ANSWER: -> return it.  CALC: -> run the tool and append "RESULT: ..."
        return reply
    return "Stopped: too many steps."

print(await agent("A class of 27 buys tickets at 14 dollars each, plus a 35 dollar bus. Total?"))
`,a:R`import re
from ai import ask

RULES = """Solve the task step by step. You cannot do arithmetic yourself.
Reply with exactly one line, either
CALC: <numbers and + - * / only>
or
ANSWER: <final answer>"""

def calculator(expression):
    if not re.match(r"^[0-9+*/(). -]+$", expression):
        return "error: only numbers and + - * / are allowed"
    try:
        return str(eval(expression))
    except Exception:
        return "error: could not work that out"

async def agent(task, max_steps=5):
    messages = [{"role": "user", "content": RULES + "\n\nTask: " + task}]
    for step in range(max_steps):
        reply = (await ask(messages)).strip()
        print("AI:", reply)
        messages.append({"role": "assistant", "content": reply})
        if "ANSWER:" in reply:
            return reply.split("ANSWER:")[1].strip()
        if "CALC:" in reply:
            result = calculator(reply.split("CALC:")[1].strip().split("\n")[0])
        else:
            result = "error: start your line with CALC: or ANSWER:"
        print("TOOL:", result)
        messages.append({"role": "user", "content": "RESULT: " + result})
    return "Stopped: too many steps."

print(await agent("A class of 27 buys tickets at 14 dollars each, plus a 35 dollar bus. Total?"))
`,h:['if "ANSWER:" in reply: return reply.split("ANSWER:")[1].strip()','For the tool: result = calculator(reply.split("CALC:")[1].strip()), then append {"role": "user", "content": "RESULT: " + result}.','Remove the last return inside the loop, or it stops after one step.'],
f:'stuck=[False]\ndef reply(p):\n    last=p[-1]["content"]\n    if stuck[0]:\n        return "CALC: 1 + 1"\n    if "RESULT" in last or "84" in last:\n        return "ANSWER: "+("84 eggs" if "84" in last else "unknown")\n    return "CALC: 12 * 7"\n',
x:[['Uses the tool and gets the answer','calls.clear()\nstuck[0]=False\nr=await agent("12 boxes of 7 eggs")\nassert r=="84 eggs", "Expected 84 eggs, got "+str(r)'],['The tool result is sent back to the AI','calls.clear()\nstuck[0]=False\nr=await agent("12 boxes of 7 eggs")\nassert len(calls)==2 and "84" in text_of(calls[-1]), "The second call should contain the result, 84"'],['Stops instead of looping for ever','calls.clear()\nstuck[0]=True\nr=await agent("loop",3)\nassert len(calls)==3 and "too many" in r, "Expected 3 calls and the stop message"']]}
];
{const b=CH.find(c=>c.id==='backprop');b.a=b.c.replace('pass     # TODO: update v[j]. The input it saw is h[j]','v[j] -= rate * d_out * h[j]').replace('pass # TODO: update w[j][i]. The input it saw is x[i]','w[j][i] -= rate * d_hid[j] * x[i]');const d=CH.find(c=>c.id==='digits');d.a=d.c.replace('(2,)','(64,)')}
const PLAY={'Blank page':'print("Hello, AI")\n','Draw a chart':R`import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 200)
for name, y in [("sigmoid", 1 / (1 + np.exp(-x))), ("tanh", np.tanh(x)), ("ReLU", np.maximum(0, x))]:
    plt.plot(x, y, label=name)
plt.legend()
plt.title("Activation functions")
plt.show()
`,'Compare models':R`from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.linear_model import LogisticRegression

X, y = load_wine(return_X_y=True)
for model in [KNeighborsClassifier(), DecisionTreeClassifier(random_state=0), LogisticRegression(max_iter=1000)]:
    score = cross_val_score(make_pipeline(StandardScaler(), model), X, y).mean()
    print(type(model).__name__.ljust(24), round(score, 3))
`,'Two AIs debate':R`from ai import ask

topic = "Should homework be banned?"
last = "Start the debate."
for turn in range(4):
    side = "for" if turn % 2 == 0 else "against"
    last = await ask(f"You argue {side}: {topic} Reply in one sentence to: {last}")
    print(side.upper() + ":", last, "\n")
`,'Improve its own draft':R`from ai import ask

draft = await ask("Write a two-sentence product description for a solar lamp.")
notes = await ask("List the two biggest weaknesses of this text, briefly:\n" + draft)
final = await ask(f"Rewrite the text and fix the weaknesses.\nText: {draft}\nWeaknesses: {notes}")
print("DRAFT\n" + draft, "\n\nNOTES\n" + notes, "\n\nFINAL\n" + final)
`};
if(typeof module!=='undefined')module.exports={CH,CPARTS,PLAY};
