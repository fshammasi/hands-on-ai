'use strict';
/* Builds: whole models made in steps. Each step adds one piece to the same program.
   src holds solution and starter together: "answer  #@ starter" swaps the line, "#@-" drops it, a line starting "#~" exists only in the starter.
   u runs after the whole program when the learner uses the finished model: ARGS in, send(...) out. */
const BUILDS=(()=>{const S=String.raw,
cut=src=>{const a=[],c=[];for(const l of src.replace(/^\n/,'').split('\n')){const i=l.match(/^\s*/)[0];if(/^\s*#~ /.test(l)){c.push(i+l.trim().slice(3));continue}const k=l.indexOf('#@');if(k<0){a.push(l);c.push(l);continue}a.push(l.slice(0,k).trimEnd());const s=l.slice(k+2).trim();if(s!=='-')c.push(i+s)}return{a:a.join('\n'),c:c.join('\n')}};
const B=[
{id:'spam',t:'Spam detector',pic:'naive-bayes',lv:'Beginner',l:'rules-vs-learning',d:'Learns from 24 messages, judges any message you type, and shows which words gave it away.',ui:'spam',
u:'send([predict(ARGS), why(ARGS)])',steps:[
{t:'Turn messages into words',i:'A model cannot read. It needs clean, separate words to count.',s:['Make the text lower case, so "FREE" and "free" match.','Split it into words.','Press Run, then Check.'],
src:S`
DATA = [
    ("win a free prize now", "spam"), ("claim your free cash today", "spam"),
    ("you are a winner, click here", "spam"), ("cheap loans, apply now", "spam"),
    ("urgent! your account won money", "spam"), ("free gift card, click now", "spam"),
    ("limited offer, buy one get one free", "spam"), ("earn cash from home", "spam"),
    ("click to claim your prize money", "spam"), ("hot deal, cheap watches", "spam"),
    ("final notice: claim your reward", "spam"), ("congratulations, you won a phone", "spam"),
    ("are you home for dinner", "ok"), ("the meeting moved to monday", "ok"),
    ("can you send me the report", "ok"), ("happy birthday! see you tonight", "ok"),
    ("your order will arrive today", "ok"), ("lunch at noon tomorrow?", "ok"),
    ("the kids are at school", "ok"), ("call me when you get home", "ok"),
    ("thanks for the lovely photos", "ok"), ("i will be late, sorry", "ok"),
    ("did you finish the homework", "ok"), ("the doctor can see you on friday", "ok"),
]

def words(text):
    for mark in ",.!?:":
        text = text.replace(mark, " ")
    return text.lower().split()  #@ return [text]      # TODO: lower case, then split

print(words("You WON a prize!"))
`,h:['text.lower() gives small letters. .split() cuts at the spaces.','return text.lower().split()'],
x:[['Words are separate and lower case','assert words("You WON a prize")==["you","won","a","prize"], "You returned "+str(words("You WON a prize"))'],['Punctuation is gone','assert words("hi, there!")==["hi","there"], "You returned "+str(words("hi, there!"))']]},
{t:'Train: count the words',i:'This is the whole learning step. The model remembers how often each word appears in spam and in normal messages.',s:['For every word, add 1 to its count under the right label.','Run it. Which words belong to spam?'],
src:S`
def train(data):
    counts = {"spam": {}, "ok": {}}
    for text, label in data:
        for w in words(text):
            counts[label][w] = counts[label].get(w, 0) + 1  #@ pass      # TODO: add 1 to counts[label][w]
    return counts

counts = train(DATA)
for w in ["free", "claim", "home", "the"]:
    print(w.ljust(6), "spam:", counts["spam"].get(w, 0), " ok:", counts["ok"].get(w, 0))
`,h:['counts[label].get(w, 0) is the old count, or 0 for a new word.','counts[label][w] = counts[label].get(w, 0) + 1'],
x:[['Counts each word under its label','c=train([("a b a","spam"),("b","ok")])\nassert c=={"spam":{"a":2,"b":1},"ok":{"b":1}}, "You got "+str(c)'],['Learned from the real data','assert counts["spam"].get("free")==4, "free appears 4 times in spam, you have "+str(counts["spam"].get("free"))']]},
{t:'Turn counts into evidence',i:'Each word gets a weight: how much more common is it in spam? Above 0 points to spam, below 0 to a normal message.',s:['Finish <code>chance</code>. The +1 stops a word the model never saw from giving zero.','Finish <code>weight</code>: the log of spam chance divided by ok chance.'],
src:S`
import math

vocab = set(counts["spam"]) | set(counts["ok"])

def chance(word, label):
    total = sum(counts[label].values())
    return (counts[label].get(word, 0) + 1) / (total + len(vocab))  #@ return 1     # TODO: (count + 1) / (total + number of words in vocab)

def weight(word):
    return math.log(chance(word, "spam") / chance(word, "ok"))  #@ return 0     # TODO: math.log(spam chance / ok chance)

for w in ["free", "claim", "home", "the", "banana"]:
    print(w.ljust(7), round(weight(w), 2))
`,h:['The count is counts[label].get(word, 0).','math.log(chance(word, "spam") / chance(word, "ok"))'],
x:[['chance is right for a known word','assert abs(chance("free","spam")-5/(sum(counts["spam"].values())+len(vocab)))<1e-9, "Expected (4 + 1) / (total + vocabulary)"'],['"free" points to spam','assert weight("free")>.5, "weight(\'free\') is "+str(weight("free"))'],['"the" points to ok','assert weight("the")<-.5, "weight(\'the\') is "+str(weight("the"))'],['An unknown word has almost no pull','assert abs(weight("banana"))<.3 and chance("banana","ok")>0, "weight(\'banana\') is "+str(weight("banana"))']]},
{t:'Predict, and test honestly',i:'Add the weights of all the words. Then score the model on messages it has never seen.',s:['Finish <code>predict</code>: above 0 means spam.','Finish <code>accuracy</code>: the share of test messages it gets right.','Which one does it miss, and why?'],
src:S`
TEST = [("claim your free phone", "spam"), ("win cash now", "spam"), ("click for a cheap deal", "spam"),
        ("free money today", "spam"), ("see you at dinner", "ok"), ("can you call me", "ok"),
        ("the report is late", "ok"), ("are you free for lunch today", "ok")]

def predict(text):
    total = sum(weight(w) for w in words(text))
    return "spam" if total > 0 else "ok"  #@ return "ok"     # TODO: "spam" when total is above 0

def accuracy(test):
    right = 0
    for text, label in test:
        guess = predict(text)
        print("right" if guess == label else "WRONG", guess.ljust(5), text)
        if guess == label:  #@-
            right += 1  #@-
        #~ # TODO: if the guess equals the label, add 1 to right
    return right / len(test)

print("accuracy:", accuracy(TEST))
`,h:['return "spam" if total > 0 else "ok"','Inside the loop: if guess == label: right += 1'],
x:[['Catches spam','assert predict("claim your free prize")=="spam", "That should be spam"'],['Leaves normal messages alone','assert predict("see you at the meeting")=="ok", "That should be ok"'],['accuracy is a share from 0 to 1','assert accuracy([("free prize","spam"),("free prize","ok")])==.5, "One of two right should be 0.5"'],['At least 75% on new messages','assert accuracy(TEST)>=.75, "You have "+str(accuracy(TEST))']]},
{t:'Make it explain itself',i:'People trust a decision they can check. Your model can show which words pushed it.',s:['Return a list of <code>(word, weight)</code> pairs, with the strongest push towards spam first.','Then use your finished detector below.'],
src:S`
def why(text):
    pairs = [(w, round(weight(w), 2)) for w in words(text)]
    return sorted(pairs, key=lambda p: p[1], reverse=True)  #@ return pairs     # TODO: sort by weight, largest first

message = "Are you free to claim a prize?"
print(predict(message))
for w, score in why(message):
    print(w.ljust(6), score)
`,h:['sorted(pairs, key=...) sorts. The weight is p[1].','sorted(pairs, key=lambda p: p[1], reverse=True)'],
x:[['Strongest spam word first','r=why("the free report")\nassert r[0][0]=="free", "free should come first, you have "+str(r)'],['Every word is listed','assert len(why("the free report"))==3, "Expected 3 pairs"']]}]},

{id:'houses',t:'House price predictor',pic:'linear-logistic',lv:'Intermediate',l:'regression',d:'Trains on 240 homes, then prices any home you describe with three sliders.',ui:'houses',
u:'send(float(predict(*ARGS)))',steps:[
{t:'Split the data',i:'Keep some homes hidden until the end. That is the only honest exam for a model.',s:['The homes are in random order already. Train on the first 200.','Test on the remaining 40.'],
src:S`
import numpy as np
from lab import load_houses, plot

X, y = load_houses()
X, y = np.array(X), np.array(y)
print("first home: size, rooms, age =", X[0], " price =", y[0])

X_train, y_train = X[:200], y[:200]
X_test, y_test = X[200:], y[200:]  #@ X_test, y_test = X, y     # TODO: only the homes after the first 200
print("train:", X_train.shape, " test:", X_test.shape)
`,h:['X[:200] means up to 200. X[200:] means from 200 on.','X_test, y_test = X[200:], y[200:]'],
x:[['40 homes to test on','assert X_test.shape==(40,3) and len(y_test)==40, "X_test has shape "+str(X_test.shape)'],['They are the hidden ones','assert float(y_test[0])==float(y[200]), "Start at position 200"']]},
{t:'Set a score to beat',i:'Before any model, try the laziest guess: the average price. If your model cannot beat it, the model is useless.',s:['Write <code>mean_error</code>: the average size of the mistakes, ignoring plus and minus.'],
src:S`
def mean_error(guess, truth):
    return np.mean(np.abs(guess - truth))  #@ return 0     # TODO: the average of the absolute differences

average = y_train.mean()
baseline = mean_error(average, y_test)
print("always guessing", round(average), "is wrong by", round(baseline, 1), "on average")
`,h:['np.abs removes the minus signs.','np.mean(np.abs(guess - truth))'],
x:[['Mistakes do not cancel out','assert abs(mean_error(np.array([1.0,5.0]),np.array([3.0,3.0]))-2)<1e-9, "Guesses 1 and 5 for a truth of 3 are both wrong by 2"'],['The baseline is measured','assert baseline>20, "Your baseline is "+str(baseline)']]},
{t:'Put everything on one scale',i:'Size runs to 200 and rooms to 6. Without scaling, size would drown out the rest and training would blow up.',s:['Scale each column: subtract its average, then divide by its spread.','Use the averages from the training homes only. Peeking at the test homes is cheating.'],
src:S`
centre = X_train.mean(axis=0)
spread = X_train.std(axis=0)

def scale(X):
    return (X - centre) / spread  #@ return X     # TODO: subtract centre, divide by spread

print("before:", X_train[0])
print("after: ", scale(X_train)[0])
`,h:['numpy does it for every row at once.','return (X - centre) / spread'],
x:[['Every column is centred on 0','m=scale(X_train).mean(axis=0)\nassert np.abs(m).max()<1e-6, "The averages are "+str(m)'],['Every column has a spread of 1','s=scale(X_train).std(axis=0)\nassert np.abs(s-1).max()<1e-6, "The spreads are "+str(s)']]},
{t:'Train it',i:'Guess, measure, nudge, repeat. This loop is how almost every model learns, GPT included.',s:['Make the guess: <code>A @ w + b</code>. The <code>@</code> multiplies each column by its weight and adds up.','Step against both gradients.','Watch the error fall in the chart.'],
src:S`
def train(X, y, rate=0.1, steps=200):
    A = scale(X)
    w, b = np.zeros(3), 0.0
    history = []
    for step in range(steps):
        guess = A @ w + b  #@ guess = np.zeros(len(y))     # TODO: A @ w + b
        error = guess - y
        history.append(np.mean(error ** 2))
        w = w - rate * 2 * (A.T @ error) / len(y)  #@ # TODO: w = w - rate * 2 * (A.T @ error) / len(y)
        b = b - rate * 2 * error.mean()  #@ # TODO: the same idea for b, with error.mean()
    return w, b, history

w, b, history = train(X_train, y_train)
plot(history, "squared error")
print("weights for size, rooms, age:", w.round(1))
print("price of an average home:", round(b, 1))
`,h:['guess = A @ w + b','b = b - rate * 2 * error.mean()'],
x:[['The error falls a lot','assert history[-1]<history[0]/20, "It went from "+str(round(float(history[0])))+" to "+str(round(float(history[-1])))'],['Bigger homes cost more','assert w[0]>10, "The weight for size is "+str(w[0])'],['b is the average price','assert abs(b-y_train.mean())<1, "b should end near "+str(round(float(y_train.mean())))']]},
{t:'Test it and use it',i:'Now open the hidden homes. How close does the model get?',s:['Finish <code>predict</code> for one home: scale it, then use the weights.','Compare with the lazy guess from step 2.'],
src:S`
def predict(size, rooms, age):
    home = np.array([size, rooms, age])
    return scale(home) @ w + b  #@ return 0     # TODO: scale the home, multiply by w, add b

error = mean_error(scale(X_test) @ w + b, y_test)
print("lazy guess is wrong by ", round(baseline, 1))
print("your model is wrong by ", round(error, 1))
print("120 square metres, 4 rooms, 10 years:", round(predict(120, 4, 10)), "thousand")
`,h:['It is the same sum as in training, with scale(home) in place of A.','return scale(home) @ w + b'],
x:[['predict matches the training formula','assert abs(predict(*[float(v) for v in X_test[0]])-float(scale(X_test)[0]@w+b))<1e-6, "Scale the home, then @ w, then + b"'],['A bigger home costs more','assert predict(150,4,10)>predict(80,4,10)+10, "150 m² should cost more than 80 m²"'],['Beats the lazy guess three times over','assert error<baseline/3, "Model "+str(round(float(error),1))+", lazy guess "+str(round(float(baseline),1))']]}]},

{id:'digits',t:'Handwriting reader',pic:'cnn',lv:'Intermediate',l:'networks',d:'A neural network built from nothing but numpy. Draw a digit and your own network reads it.',ui:'digit',
u:'p=predict(np.array(ARGS))\nsend([float(v) for v in p])',steps:[
{t:'Look at the data',i:'1,200 real handwritten digits. Each one is 64 numbers: how dark each pixel is, from 0 to 16.',s:['Scale the pixels to run from 0 to 1.','Turn each answer into ten numbers, with a 1 in the right place. 3 becomes 0 0 0 1 0 0 0 0 0 0.'],
src:S`
import numpy as np
from lab import load_digits, show, plot

X, y = load_digits()
X, y = np.array(X), np.array(y)
X = X / 16  #@ # TODO: scale X to 0..1

def one_hot(y):
    out = np.zeros((len(y), 10))
    out[np.arange(len(y)), y] = 1  #@ # TODO: out[np.arange(len(y)), y] = 1
    return out

X_train, y_train = X[:1000], y[:1000]
X_test, y_test = X[1000:], y[1000:]
for i in range(3):
    show(X_train[i].reshape(8, 8), y_train[i])
print(y_train[0], "becomes", one_hot(y_train[:1])[0])
`,h:['X = X / 16 scales all 76,800 pixels at once.','out[rows, columns] = 1 sets one place in each row.'],
x:[['Pixels run from 0 to 1','assert X.max()==1 and X.min()==0, "The largest pixel is "+str(X.max())'],['one_hot puts the 1 in the right place','o=one_hot(np.array([3,0]))\nassert o[0].tolist()==[0,0,0,1,0,0,0,0,0,0] and o[1][0]==1, "3 became "+str(o[0])']]},
{t:'Build the network',i:'64 pixels go into 32 hidden neurons, then 10 outputs, one per digit. The weights start random, so it knows nothing yet.',s:['Finish the hidden layer: <code>X @ W1 + b1</code>, then ReLU, which turns negatives into 0.','Finish the output layer and pass it through <code>softmax</code>.'],
src:S`
rng = np.random.default_rng(0)
W1 = rng.normal(0, 0.1, (64, 32))
b1 = np.zeros(32)
W2 = rng.normal(0, 0.1, (32, 10))
b2 = np.zeros(10)

def softmax(z):
    e = np.exp(z - z.max(axis=1, keepdims=True))
    return e / e.sum(axis=1, keepdims=True)

def forward(X):
    hidden = np.maximum(0, X @ W1 + b1)  #@ hidden = np.zeros((len(X), 32))     # TODO: np.maximum(0, X @ W1 + b1)
    chances = softmax(hidden @ W2 + b2)  #@ chances = np.zeros((len(X), 10))    # TODO: softmax of hidden @ W2 + b2
    return hidden, chances

hidden, chances = forward(X_train[:1])
print("first digit is", y_train[0], "and the untrained network says:")
for d in range(10):
    print(d, round(chances[0][d] * 100), "%")
`,h:['hidden = np.maximum(0, X @ W1 + b1)','chances = softmax(hidden @ W2 + b2)'],
x:[['Hidden values are never negative','h,c=forward(X_train[:5])\nassert h.shape==(5,32) and h.min()>=0 and h.max()>0, "Use np.maximum(0, ...)"'],['The ten chances add up to 1','h,c=forward(X_train[:5])\nassert np.abs(c.sum(axis=1)-1).max()<1e-6, "They add up to "+str(c.sum(axis=1))'],['Both layers use their weights','h,c=forward(X_train[:5])\nassert np.abs(h-np.maximum(0,X_train[:5]@W1+b1)).max()<1e-9 and np.abs(c-softmax(h@W2+b2)).max()<1e-9, "Check both formulas"']]},
{t:'Find who is to blame',i:'Backpropagation: start with the mistake at the output, and pass it back through the weights.',s:['The mistake at the output is simply <code>chances - truth</code>.','Pass it back to the hidden layer: multiply by <code>W2.T</code>. Neurons that were off (0) get no blame.'],
src:S`
def gradients(X, truth):
    n = len(X)
    hidden, chances = forward(X)
    d_out = (chances - truth) / n  #@ d_out = np.zeros((n, 10))       # TODO: (chances - truth) / n
    d_hid = (d_out @ W2.T) * (hidden > 0)  #@ d_hid = np.zeros((n, 32))       # TODO: (d_out @ W2.T) * (hidden > 0)
    return X.T @ d_hid, d_hid.sum(axis=0), hidden.T @ d_out, d_out.sum(axis=0)

def loss(X, truth):
    return -np.mean(np.log(np.sum(forward(X)[1] * truth, axis=1) + 1e-9))

grads = gradients(X_train[:50], one_hot(y_train[:50]))
print("loss before any training:", round(loss(X_train, one_hot(y_train)), 2), "(pure guessing is 2.3)")
print("gradient shapes:", [g.shape for g in grads])
`,h:['d_out = (chances - truth) / n','d_hid = (d_out @ W2.T) * (hidden > 0)'],
x:[['Output gradient matches a tiny real nudge','t=one_hot(y_train[:20])\ng=gradients(X_train[:20],t)[2][3,4]\nW2[3,4]+=1e-4\nu=loss(X_train[:20],t)\nW2[3,4]-=2e-4\nd=loss(X_train[:20],t)\nW2[3,4]+=1e-4\nassert abs(g)>1e-9 and abs(g-(u-d)/2e-4)<1e-4, "Nudging one weight changes the loss by "+str((u-d)/2e-4)+", your gradient says "+str(g)'],['Hidden gradient matches too','t=one_hot(y_train[:20])\ng=gradients(X_train[:20],t)[0][20,5]\nW1[20,5]+=1e-4\nu=loss(X_train[:20],t)\nW1[20,5]-=2e-4\nd=loss(X_train[:20],t)\nW1[20,5]+=1e-4\nassert abs(g)>1e-9 and abs(g-(u-d)/2e-4)<1e-4, "Nudging one weight changes the loss by "+str((u-d)/2e-4)+", your gradient says "+str(g)']]},
{t:'Train the network',i:'Show it 50 digits at a time, 25 times through the pile. It takes a second or two.',s:['Get the gradients for the batch.','Move every weight a small step against its gradient. <code>-=</code> changes it in place.','Watch the loss fall.'],
src:S`
def train(rounds=25, rate=0.5, batch=50):
    truth = one_hot(y_train)
    history = []
    for r in range(rounds):
        order = rng.permutation(len(X_train))
        for i in range(0, len(order), batch):
            pick = order[i:i + batch]
            g = gradients(X_train[pick], truth[pick])
            for weights, grad in zip([W1, b1, W2, b2], g):
                weights -= rate * grad  #@ pass      # TODO: weights -= rate * grad
        history.append(loss(X_train, truth))
    return history

history = train()
plot(history, "loss")
print("loss went from", round(history[0], 2), "to", round(history[-1], 3))
`,h:['One line. Subtract, because the gradient points uphill.','weights -= rate * grad'],
x:[['The network learned','assert history[-1]<.2, "The loss ended at "+str(round(float(history[-1]),3))']]},
{t:'Give it the exam',i:'200 digits it has never seen. Then look at the ones it gets wrong. You may struggle with them too.',s:['The answer is the output with the highest chance: <code>argmax</code>.','Finish <code>predict</code>, which returns the ten chances for one digit.','Then draw your own digit below.'],
src:S`
def accuracy(X, y):
    guess = forward(X)[1].argmax(axis=1)  #@ guess = np.zeros(len(y))     # TODO: forward(X)[1].argmax(axis=1)
    return np.mean(guess == y)

def predict(pixels):
    return forward(pixels.reshape(1, 64))[1][0]  #@ return np.zeros(10)     # TODO: forward(pixels.reshape(1, 64))[1][0]

test_score = accuracy(X_test, y_test)
print("right on new digits:", round(test_score * 100, 1), "%")
shown = 0
for pixels, truth in zip(X_test, y_test):
    guess = predict(pixels).argmax()
    if guess != truth and shown < 4:
        show(pixels.reshape(8, 8), f"it is {truth}, network says {guess}")
        shown += 1
`,h:['argmax(axis=1) gives the position of the largest chance in each row.','forward wants a table, so turn 64 pixels into 1 row of 64.'],
x:[['Right on at least 90% of new digits','assert test_score>=.9, "You have "+str(round(float(test_score)*100,1))+"%"'],['predict returns ten chances','p=predict(X_test[0])\nassert p.shape==(10,) and abs(p.sum()-1)<1e-6, "Expected 10 chances that add up to 1"']]}]},

{id:'maze',t:'Robot that learns a maze',pic:'pathfinding',lv:'Intermediate',l:'reinforcement',d:'Nobody shows it the way. It bumps around, gets rewards, and finds the shortest path. Then you move the walls.',ui:'maze',
u:'WALLS = set(tuple(w) for w in ARGS)\nQ, lengths = train()\nsend([list(p) for p in path(Q)])',steps:[
{t:'Build the world',i:'The robot stands on a 6 by 6 grid. Every move costs a little, and the goal pays 10.',s:['Finish <code>step</code>: if the new square is off the grid or a wall, stay where you are.','Reaching the goal gives a reward of 10 and ends the round.'],
src:S`
SIZE = 6
START, GOAL = (0, 0), (5, 5)
WALLS = {(1, 1), (1, 2), (1, 3), (3, 2), (3, 3), (3, 4), (3, 5), (4, 0)}
MOVES = [(-1, 0), (0, 1), (1, 0), (0, -1)]      # up, right, down, left

def step(place, move):
    new = (place[0] + MOVES[move][0], place[1] + MOVES[move][1])
    inside = 0 <= new[0] < SIZE and 0 <= new[1] < SIZE
    if not inside or new in WALLS:  #@ if False:      # TODO: not inside, or new is in WALLS
        new = place
    if new == GOAL:
        return new, 10, True  #@ return new, -0.1, False     # TODO: reward 10, and True because it is done
    return new, -0.1, False

print("right from the start:", step(START, 1))
print("up from the start:   ", step(START, 0))
print("into the goal:       ", step((4, 5), 2))
`,h:['if not inside or new in WALLS:','return new, 10, True'],
x:[['Stays inside the grid','assert step((0,0),0)[0]==(0,0), "Going up from the top row should do nothing"'],['Walls block the way','assert step((0,1),2)[0]==(0,1), "(1, 1) is a wall"'],['Normal moves work','assert step((0,0),1)==((0,1),-0.1,False), "You returned "+str(step((0,0),1))'],['The goal pays 10 and ends the round','assert step((4,5),2)==((5,5),10,True), "You returned "+str(step((4,5),2))']]},
{t:'Explore or use what you know?',i:'<code>Q</code> holds a score for each move in each square. Always taking the best known move means never finding a better one.',s:['With chance <code>explore</code>, pick a random move from 0 to 3.','Otherwise pick the move with the highest score.'],
src:S`
import random

def new_table():
    return {(r, c): [0.0, 0.0, 0.0, 0.0] for r in range(SIZE) for c in range(SIZE)}

def choose(Q, place, explore):
    if random.random() < explore:
        return random.randint(0, 3)  #@ return 0     # TODO: a random move from 0 to 3
    best = max(Q[place])
    return Q[place].index(best)  #@ return 0         # TODO: the position of best in Q[place]

Q = new_table()
Q[(0, 0)] = [0, 5, 2, 0]
print("no exploring: ", [choose(Q, (0, 0), 0) for _ in range(10)])
print("half the time:", [choose(Q, (0, 0), 0.5) for _ in range(10)])
`,h:['random.randint(0, 3) includes both ends.','Q[place].index(best)'],
x:[['Uses the best move when not exploring','q=new_table()\nq[(2,2)]=[1,0,9,3]\nassert [choose(q,(2,2),0) for _ in range(5)]==[2]*5, "Move 2 has the highest score"'],['Explores every move','q=new_table()\nassert set(choose(q,(2,2),1) for _ in range(200))=={0,1,2,3}, "All four moves should turn up"']]},
{t:'Learn from one move',i:'The famous Q-learning rule. A move is worth its reward plus most of the best score you can get from where you land.',s:['Work out <code>target</code>: reward + 0.9 × the best score in the new square. If the round is done, only the reward counts.','Move the old score halfway towards the target.'],
src:S`
def learn(Q, place, move, reward, new, done, rate=0.5):
    if done:
        target = reward
    else:
        target = reward + 0.9 * max(Q[new])  #@ target = 0     # TODO: reward + 0.9 * max(Q[new])
    Q[place][move] += rate * (target - Q[place][move])  #@ # TODO: Q[place][move] += rate * (target - Q[place][move])

Q = new_table()
for i in range(4):
    learn(Q, (4, 5), 2, 10, GOAL, True)
    print("next to the goal, going down is worth", Q[(4, 5)][2])
learn(Q, (4, 4), 1, -0.1, (4, 5), False)
print("one square further back:", round(Q[(4, 4)][1], 2))
`,h:['max(Q[new]) is the best you can do from the new square.','The rate 0.5 moves the score half of the way.'],
x:[['The goal teaches the square before it','q=new_table()\nlearn(q,(4,5),2,10,(5,5),True)\nassert q[(4,5)][2]==5, "Halfway from 0 to 10 is 5, you have "+str(q[(4,5)][2])'],['Value flows backwards','q=new_table()\nq[(4,5)]=[0,0,10,0]\nlearn(q,(4,4),1,0,(4,5),False)\nassert abs(q[(4,4)][1]-4.5)<1e-9, "Half of 0.9 × 10 is 4.5, you have "+str(q[(4,4)][1])']]},
{t:'Let it practise',i:'300 rounds. It starts by stumbling for up to 100 moves and ends close to the shortest path.',s:['Inside the loop: choose a move, take the step, learn from it, then move to the new square.','Watch the number of moves per round fall.'],
src:S`
from lab import plot

def train(rounds=300):
    random.seed(1)
    Q, lengths = new_table(), []
    for r in range(rounds):
        place, done, moves = START, False, 0
        explore = max(0.05, 1 - r / 150)        # curious at first, then settled
        while not done and moves < 100:
            move = choose(Q, place, explore)
            new, reward, done = step(place, move)  #@ new, reward, done = place, 0, False     # TODO: use step(place, move)
            learn(Q, place, move, reward, new, done)  #@ # TODO: call learn(...)
            place = new
            moves += 1
        lengths.append(moves)
    return Q, lengths

Q, lengths = train()
plot(lengths, "moves per round")
print("first rounds:", lengths[:8])
print("last rounds: ", lengths[-8:])
`,h:['new, reward, done = step(place, move)','learn(Q, place, move, reward, new, done)'],
x:[['It learned to reach the goal','assert sum(lengths[-20:])/20<20, "The last rounds took "+str(sum(lengths[-20:])/20)+" moves on average"'],['It found the shortest way or close to it','assert min(lengths)<=12, "Its best round took "+str(min(lengths))+" moves"']]},
{t:'Follow the learned path',i:'No more exploring. Take the best move in every square and watch where it goes.',s:['Keep adding squares until the goal. Stop after 40 moves in case it goes in circles.','Then change the maze below. Your robot learns it again from nothing.'],
src:S`
def path(Q):
    place, done, squares = START, False, [START]
    while not done and len(squares) < 40:
        move = choose(Q, place, 0)
        place, reward, done = step(place, move)  #@ done = True     # TODO: place, reward, done = step(place, move)
        squares.append(place)
    return squares

route = path(Q)
for r in range(SIZE):
    print(" ".join("#" if (r, c) in WALLS else "o" if (r, c) in route else "." for c in range(SIZE)))
print(len(route) - 1, "moves")
`,h:['choose with explore = 0 gives the best known move.','place, reward, done = step(place, move)'],
x:[['The path ends at the goal','assert path(Q)[-1]==GOAL, "It ends at "+str(path(Q)[-1])'],['It takes the shortest way: 10 moves','assert len(path(Q))-1==10, "Yours takes "+str(len(path(Q))-1)']]}]},

{id:'films',t:'Film recommender',pic:'recommender',lv:'Intermediate',l:'embeddings',d:'Learns taste from star ratings alone, with no idea what any film is about. Rate a few and see what it picks for you.',ui:'films',
u:'send(recommend([tuple(r) for r in ARGS]))',steps:[
{t:'Set a score to beat',i:'Ratings come as (person, film, stars). Most people have not seen most films. The gaps are what we want to predict.',s:['Work out the average of all the stars.','The error shows how far off that one guess is for everybody.'],
src:S`
import numpy as np
from lab import load_ratings, plot

titles, ratings = load_ratings()
people = 1 + max(p for p, f, s in ratings)
films = len(titles)
print(people, "people,", films, "films,", len(ratings), "ratings")

average = sum(s for p, f, s in ratings) / len(ratings)  #@ average = 0     # TODO: add up all the stars, divide by len(ratings)

def error(guess):
    return np.sqrt(np.mean([(guess(p, f) - s) ** 2 for p, f, s in ratings]))

print("average:", round(average, 2))
print("always guessing it is wrong by about", round(error(lambda p, f: average), 2), "stars")
`,h:['sum(s for p, f, s in ratings) adds up the stars.','Then / len(ratings)'],
x:[['The average is right','assert abs(average-sum(r[2] for r in ratings)/len(ratings))<1e-9, "You have "+str(average)']]},
{t:'Give everyone a taste',i:'Each person gets 3 secret numbers, and so does each film. When they point the same way, the person will like the film. These are embeddings.',s:['The guess is the average plus the dot product of the two.','They start random, so the guesses are still poor.'],
src:S`
rng = np.random.default_rng(1)
P = rng.normal(0, 0.1, (people, 3))     # one row per person
F = rng.normal(0, 0.1, (films, 3))      # one row per film

def guess(p, f):
    return average + P[p] @ F[f]  #@ return average     # TODO: add P[p] @ F[f]

print("person 0 and", titles[0] + ":", round(guess(0, 0), 2))
print("error before training:", round(error(guess), 2))
`,h:['P[p] is the row for that person, F[f] the row for that film.','return average + P[p] @ F[f]'],
x:[['Uses both sets of numbers','assert abs(guess(2,3)-average-float(P[2]@F[3]))<1e-9, "Add the dot product of P[p] and F[f]"']]},
{t:'Learn from one rating',i:'Guessed too low? Pull the person and the film closer together. Too high? Push them apart.',s:['<code>miss</code> is the real stars minus the guess.','Move <code>P[p]</code> towards the film and <code>F[f]</code> towards the person, by <code>rate × miss</code>.'],
src:S`
def learn(p, f, stars, rate=0.05, keep_small=0.05):
    miss = stars - guess(p, f)
    old = P[p].copy()
    P[p] = P[p] + rate * (miss * F[f] - keep_small * P[p])  #@ # TODO: P[p] = P[p] + rate * (miss * F[f] - keep_small * P[p])
    F[f] = F[f] + rate * (miss * old - keep_small * F[f])  #@ # TODO: the same for F[f], using old in place of F[f]

p, f, stars = ratings[0]
print("real stars:", stars, " guess before:", round(guess(p, f), 2))
for i in range(200):
    learn(p, f, stars)
print("guess after 200 nudges:", round(guess(p, f), 2))
`,h:['keep_small pulls the numbers gently to zero, which stops memorising.','F[f] = F[f] + rate * (miss * old - keep_small * F[f])'],
x:[['Each nudge shrinks the miss','p,f,s=max(ratings,key=lambda r:abs(r[2]-guess(r[0],r[1])))\na=abs(s-guess(p,f))\nfor _ in range(300): learn(p,f,s)\nb=abs(s-guess(p,f))\nassert b<a*.7, "The miss went from "+str(round(float(a),2))+" to "+str(round(float(b),2))']]},
{t:'Train on every rating',i:'Go through all the ratings many times, in a new order each time.',s:['Call <code>learn</code> for each rating in the loop.','Compare the final error with step 1.'],
src:S`
def train(rounds=80):
    history = []
    for r in range(rounds):
        for i in rng.permutation(len(ratings)):
            p, f, stars = ratings[int(i)]
            learn(p, f, stars)  #@ pass      # TODO: learn from this rating
        history.append(error(guess))
    return history

history = train()
plot(history, "error in stars")
print("wrong by", round(history[-1], 2), "stars on average now")
`,h:['learn takes the person, the film and the stars.','learn(p, f, stars)'],
x:[['Beats the average by a wide margin','assert history[-1]<.6, "Your error is "+str(round(float(history[-1]),2))+" stars"']]},
{t:'Recommend to someone new',i:'A new person rates a few films. Keep the films fixed, learn only their taste, then rank everything they have not seen.',s:['Update <code>taste</code> the way <code>P[p]</code> was updated.','Sort by predicted stars, highest first. Then rate some films yourself below.'],
src:S`
def recommend(mine):
    """mine is a list of (film number, stars)"""
    taste = np.zeros(3)
    for r in range(200):
        for f, stars in mine:
            miss = stars - (average + taste @ F[f])
            taste = taste + 0.05 * (miss * F[f] - 0.05 * taste)  #@ # TODO: taste = taste + 0.05 * (miss * F[f] - 0.05 * taste)
    seen = [f for f, s in mine]
    scores = [(titles[f], round(min(5.0, float(average + taste @ F[f])), 1)) for f in range(films) if f not in seen]
    return sorted(scores, key=lambda x: x[1], reverse=True)  #@ return scores     # TODO: highest score first

print("likes", titles[0], "and hates", titles[4])
for title, stars in recommend([(0, 5), (4, 1)])[:4]:
    print(stars, title)
`,h:['It is the line from step 3 with taste in place of P[p].','sorted(scores, key=lambda x: x[1], reverse=True)'],
x:[['Space fans get space films','r=[t for t,s in recommend([(0,5),(1,5),(4,1)])]\nassert "The Last Signal" in r[:3], "The top three were "+str(r[:3])'],['Romance fans get something else','r=[t for t,s in recommend([(0,1),(4,5),(5,5)])]\nassert "The Tea House" in r[:3], "The top three were "+str(r[:3])'],['Never suggests a film you rated','assert len(recommend([(0,5)]))==films-1, "Leave out the films in mine"']]}]},

{id:'names',t:'Name inventor',pic:'distillation',lv:'Advanced',l:'next-word',d:'A neural language model that reads nearly 300 names letter by letter, then makes up new ones from your first letters.',ui:'names',
u:'send([invent(ARGS[0], ARGS[1]) for _ in range(8)])',steps:[
{t:'Make the examples',i:'The model sees 3 letters and must guess the next one. A dot marks the start and the end of a name.',s:['Give each letter a number.','For each letter, store the 3 before it in <code>X</code> and the letter itself in <code>Y</code>.'],
src:S`
import numpy as np
from lab import load_names, plot

names = load_names()
letters = sorted(set("".join(names)))
itos = ["."] + letters                        # number to letter
stoi = {c: i for i, c in enumerate(itos)}     # letter to number

def examples(names):
    X, Y = [], []
    for name in names:
        before = [0, 0, 0]
        for c in name + ".":
            X.append(before)  #@ # TODO: add before to X, and stoi[c] to Y
            Y.append(stoi[c])  #@-
            before = before[1:] + [stoi[c]]
    return X, Y

X, Y = examples(names)
for b, t in list(zip(X, Y))[:5]:
    print("".join(itos[i] for i in b), "->", itos[t])
X, Y = np.array(X), np.array(Y)
print(len(names), "names give", len(Y), "examples")
`,h:['X.append(before)','Y.append(stoi[c])'],
x:[['One example per letter, plus the end','a,b=examples(["ab"])\nassert len(a)==3 and len(b)==3, "ab should give 3 examples, you have "+str(len(a))'],['Each one holds the three letters before it','a,b=examples(["ab"])\nassert a==[[0,0,0],[0,0,stoi["a"]],[0,stoi["a"],stoi["b"]]] and b==[stoi["a"],stoi["b"],0], "X is "+str(a)']]},
{t:'Build the model',i:'Each letter becomes 8 numbers, its embedding. Three letters make 24 numbers, which go through a hidden layer to one score per letter.',s:['Look up the embeddings: <code>E[X]</code>, reshaped to rows of 24.','Pass them through the hidden layer with <code>np.tanh</code>.'],
src:S`
V, D, H = len(itos), 8, 64
rng = np.random.default_rng(2)
E  = rng.normal(0, 0.3, (V, D))
W1 = rng.normal(0, 0.2, (3 * D, H))
b1 = np.zeros(H)
W2 = rng.normal(0, 0.01, (H, V))
b2 = np.zeros(V)

def softmax(z):
    e = np.exp(z - z.max(axis=1, keepdims=True))
    return e / e.sum(axis=1, keepdims=True)

def forward(X):
    x = E[X].reshape(-1, 3 * D)  #@ x = np.zeros((len(X), 3 * D))     # TODO: E[X].reshape(-1, 3 * D)
    h = np.tanh(x @ W1 + b1)  #@ h = np.zeros((len(X), H))         # TODO: np.tanh(x @ W1 + b1)
    return x, h, softmax(h @ W2 + b2)

def loss(X, Y):
    p = forward(X)[2]
    return -np.mean(np.log(p[np.arange(len(Y)), Y]))

print("loss before training:", round(loss(X, Y), 2), " pure guessing:", round(np.log(V), 2))
`,h:['E[X] swaps every letter number for its row of 8 numbers.','h = np.tanh(x @ W1 + b1)'],
x:[['Embeddings are looked up','x,h,p=forward(X[:4])\nassert x.shape==(4,24) and np.abs(x[1][:8]-E[X[1][0]]).max()<1e-9, "Use E[X].reshape(-1, 3 * D)"'],['The hidden layer is right','x,h,p=forward(X[:4])\nassert np.abs(h-np.tanh(x@W1+b1)).max()<1e-9 and np.abs(h).max()>0, "Use np.tanh(x @ W1 + b1)"']]},
{t:'Pass the blame back',i:'Same idea as any network, with one extra stop: the embeddings learn too, so similar letters drift together.',s:['Start at the output: take 1 away from the chance of the right letter.','Pass the blame through tanh. Its slope is <code>1 - h ** 2</code>.'],
src:S`
def gradients(X, Y):
    n = len(Y)
    x, h, p = forward(X)
    d_out = p.copy()
    d_out[np.arange(n), Y] -= 1  #@ # TODO: d_out[np.arange(n), Y] -= 1
    d_out = d_out / n
    d_hid = (d_out @ W2.T) * (1 - h ** 2)  #@ d_hid = np.zeros((n, H))     # TODO: (d_out @ W2.T) * (1 - h ** 2)
    dE = np.zeros((V, D))
    np.add.at(dE, X, (d_hid @ W1.T).reshape(n, 3, D))     # add up the blame for each letter
    return dE, x.T @ d_hid, d_hid.sum(axis=0), h.T @ d_out, d_out.sum(axis=0)

print("gradient shapes:", [g.shape for g in gradients(X[:32], Y[:32])])
`,h:['d_out[np.arange(n), Y] -= 1','d_hid = (d_out @ W2.T) * (1 - h ** 2)'],
x:[['Output gradient matches a tiny real nudge','g=gradients(X[:40],Y[:40])[4][1]\nb2[1]+=1e-4\nu=loss(X[:40],Y[:40])\nb2[1]-=2e-4\nd=loss(X[:40],Y[:40])\nb2[1]+=1e-4\nassert abs(g-(u-d)/2e-4)<1e-4, "A real nudge gives "+str((u-d)/2e-4)+", your gradient says "+str(g)'],['Embedding gradient matches too','g=gradients(X[:40],Y[:40])[0][0,0]\nE[0,0]+=1e-3\nu=loss(X[:40],Y[:40])\nE[0,0]-=2e-3\nd=loss(X[:40],Y[:40])\nE[0,0]+=1e-3\nassert abs(g)>1e-12 and abs(g-(u-d)/2e-3)<1e-5, "A real nudge gives "+str((u-d)/2e-3)+", your gradient says "+str(g)']]},
{t:'Train it on the names',i:'2,000 small steps. Each uses 64 random examples, which is faster than using them all and works just as well.',s:['Pick 64 random positions with <code>rng.integers(0, len(Y), 64)</code>.','Update every weight.'],
src:S`
def train(steps=2000, rate=0.3):
    history = []
    for step in range(steps):
        pick = rng.integers(0, len(Y), 64)  #@ pick = np.arange(64)     # TODO: 64 random positions
        if step > steps * 0.7:
            rate = 0.1                      # smaller steps near the end
        for weights, g in zip([E, W1, b1, W2, b2], gradients(X[pick], Y[pick])):
            weights -= rate * g  #@ pass     # TODO: step against the gradient
        if step % 100 == 0:
            history.append(loss(X, Y))
    return history

history = train()
plot(history, "loss")
print("loss went from", round(history[0], 2), "to", round(history[-1], 2))
`,h:['rng.integers(0, len(Y), 64)','weights -= rate * g'],
x:[['The model learned the patterns','assert loss(X,Y)<2.2, "The loss is "+str(round(float(loss(X,Y)),2))+", aim below 2.2"']]},
{t:'Invent names',i:'Predict a letter, add it, predict again. ChatGPT and Claude write in the same loop, with word pieces in place of letters.',s:['Divide the log chances by the temperature. Low is careful, high is wild.','Pick the next letter by chance, and stop at the dot.'],
src:S`
def invent(start="", temperature=0.8):
    name = [stoi[c] for c in start.lower() if c in stoi]
    while len(name) < 12:
        before = ([0, 0, 0] + name)[-3:]
        p = forward(np.array([before]))[2]
        p = softmax(np.log(p) / temperature)[0]
        i = int(rng.choice(V, p=p))  #@ i = 0     # TODO: int(rng.choice(V, p=p))
        if i == 0:
            break
        name.append(i)  #@ # TODO: add i to name
    return "".join(itos[i] for i in name).capitalize()

for t in [0.5, 0.8, 1.3]:
    print("temperature", t, "->", ", ".join(invent("", t) for _ in range(6)))
`,h:['rng.choice(V, p=p) picks a number, with likely letters picked more often.','name.append(i)'],
x:[['Writes names of a sensible length','n=[invent() for _ in range(30)]\nassert 3<=sum(len(x) for x in n)/30<=10, "Some of yours: "+str(n[:4])'],['Starts with your letters','assert invent("Sa").startswith("Sa"), "invent(\'Sa\') gave "+invent("Sa")'],['Invents different names','assert len(set(invent() for _ in range(20)))>8, "They are all the same"']]}]},

{id:'minigpt',t:'Your own mini GPT',pic:'transformer',lv:'Expert',l:'attention',d:'A real transformer: embeddings, masked attention and a feed-forward layer, trained in your browser until it writes.',ui:'gpt',
u:'send(write(ARGS[0], 90, ARGS[1]))',steps:[
{t:'Cut the text into windows',i:'A GPT reads a window of text and, at every position, predicts the next character. One window gives 16 lessons at once.',s:['<code>y</code> is the same window as <code>x</code>, moved one character to the right.'],
src:S`
import numpy as np
from lab import load_story, plot, show

text = load_story()
chars = sorted(set(text))
stoi = {c: i for i, c in enumerate(chars)}
data = np.array([stoi[c] for c in text])
V, T = len(chars), 16                        # characters, window length
rng = np.random.default_rng(0)

def batch(n=24):
    starts = rng.integers(0, len(data) - T - 1, n)
    x = np.stack([data[s:s + T] for s in starts])
    y = np.stack([data[s + 1:s + T + 1] for s in starts])  #@ y = x     # TODO: the same windows, starting one later
    return x, y

x, y = batch(1)
print("reads:   ", repr("".join(chars[i] for i in x[0])))
print("predicts:", repr("".join(chars[i] for i in y[0])))
`,h:['x uses data[s:s + T]. Move both ends by 1.','np.stack([data[s + 1:s + T + 1] for s in starts])'],
x:[['y is x moved by one','a,b=batch(4)\nassert a.shape==(4,16) and b.shape==(4,16) and a[:,1:].tolist()==b[:,:-1].tolist(), "y[:, :-1] should equal x[:, 1:]"'],['The last answer is new','a,b=batch(40)\nassert a[:,-1].tolist()!=b[:,-1].tolist(), "The last y must come from after the window"']]},
{t:'Write masked attention',i:'Each position asks a question (Q), offers a label (K) and carries content (V). The mask hides the future. Otherwise it could copy the answer.',s:['Score every question against every label: <code>Q @ K.swapaxes(1, 2)</code>, divided by the square root of <code>D</code>.','Where the mask is 0, use -1e9, so softmax gives it nothing.'],
src:S`
D = 32
mask = np.tril(np.ones((T, T)))      # 1 for the past and present, 0 for the future

def softmax(z):
    e = np.exp(z - z.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

def attention(Q, K, Val):
    t = Q.shape[1]
    scores = Q @ K.swapaxes(1, 2) / np.sqrt(D)  #@ scores = np.zeros((Q.shape[0], t, t))     # TODO: Q @ K.swapaxes(1, 2) / np.sqrt(D)
    scores = np.where(mask[:t, :t] == 0, -1e9, scores)  #@ # TODO: scores = np.where(mask[:t, :t] == 0, -1e9, scores)
    A = softmax(scores)
    return A, A @ Val

q = rng.normal(size=(1, 6, D))
A, out = attention(q, q, q)
show(A[0], "who looks at whom")
print("the first position can only see itself:", A[0][0].round(2))
`,h:['swapaxes(1, 2) turns K on its side so the sizes fit.','scores = np.where(mask[:t, :t] == 0, -1e9, scores)'],
x:[['Nobody sees the future','q=rng.normal(size=(2,5,D))\na,o=attention(q,q,q)\nassert a[0][0][1:].max()<1e-6 and a[1][2][3:].max()<1e-6, "Future positions must get a weight of 0"'],['Each row of weights adds up to 1','q=rng.normal(size=(2,5,D))\na,o=attention(q,q,q)\nassert np.abs(a.sum(axis=-1)-1).max()<1e-6, "Use softmax on the scores"'],['Scores are scaled dot products','q=rng.normal(size=(1,2,D))\na,o=attention(q,q,q)\ns=np.array([float(q[0][1]@q[0][0]),float(q[0][1]@q[0][1])])/D**.5\nw=np.exp(s-s.max())\nassert np.abs(a[0][1]-w/w.sum()).max()<1e-6, "Check Q @ K.swapaxes(1, 2) / np.sqrt(D)"']]},
{t:'Assemble the transformer',i:'Look up the character and its position, let positions talk through attention, then let each one think in a small network.',s:['Add the two embeddings: what the character is, and where it stands.','Add each part\'s result to what came in. These shortcuts (residuals) keep the signal alive.'],
src:S`
def new_model(seed=1):
    r = np.random.default_rng(seed)
    m = {"tok": (V, D), "pos": (T, D), "q": (D, D), "k": (D, D), "v": (D, D),
         "up": (D, 4 * D), "down": (4 * D, D), "out": (D, V)}
    return {name: r.normal(0, 0.08, shape) for name, shape in m.items()}

def forward(m, x):
    t = x.shape[1]
    X = m["tok"][x] + m["pos"][:t]  #@ X = m["tok"][x]     # TODO: also add m["pos"][:t]
    Q, K, Val = X @ m["q"], X @ m["k"], X @ m["v"]
    A, mixed = attention(Q, K, Val)
    H = X + mixed  #@ H = X                  # TODO: X + mixed
    F = np.maximum(0, H @ m["up"])
    Z = H + F @ m["down"]  #@ Z = H                  # TODO: H + F @ m["down"]
    return X, Q, K, Val, A, H, F, Z, softmax(Z @ m["out"])

def loss(m, x, y):
    p = forward(m, x)[-1].reshape(-1, V)
    return -np.mean(np.log(p[np.arange(len(p)), y.reshape(-1)] + 1e-12))

model = new_model()
x, y = batch()
print("numbers to learn:", sum(w.size for w in model.values()))
print("loss before training:", round(loss(model, x, y), 2), " pure guessing:", round(np.log(V), 2))
`,h:['X = m["tok"][x] + m["pos"][:t]','H = X + mixed, then Z = H + F @ m["down"]'],
x:[['Positions are added','r=forward(model,x)\nassert np.abs(r[0]-model["tok"][x]-model["pos"][:16]).max()<1e-9, "X should be tok + pos"'],['Both shortcuts are in place','r=forward(model,x)\nassert np.abs(r[5]-r[0]-r[4]@r[3]).max()<1e-9, "H should be X + mixed"\nassert np.abs(r[7]-r[5]-r[6]@model["down"]).max()<1e-9, "Z should be H + F @ down"'],['The output is a chance for every character','p=forward(model,x)[-1]\nassert p.shape==(24,16,V) and np.abs(p.sum(axis=-1)-1).max()<1e-6, "Shape is "+str(p.shape)']]},
{t:'Backpropagate through attention',i:'Libraries do this for you, but here you can see it. The blame walks the same road backwards. The attention part is written, and you start it off.',s:['The output blame is <code>p - truth</code>, shared over all the predictions.','Blame reaches <code>H</code> by two roads: straight down the shortcut, and through the small network.'],
src:S`
def flat(a, b):
    """a.T @ b, added up over the whole batch"""
    return a.reshape(-1, a.shape[-1]).T @ b.reshape(-1, b.shape[-1])

def gradients(m, x, y):
    X, Q, K, Val, A, H, F, Z, p = forward(m, x)
    truth = np.eye(V)[y]
    d_out = (p - truth) / y.size  #@ d_out = np.zeros(p.shape)     # TODO: (p - truth) / y.size
    dZ = d_out @ m["out"].T
    dF = (dZ @ m["down"].T) * (F > 0)
    dH = dZ + dF @ m["up"].T  #@ dH = dZ                       # TODO: dZ + dF @ m["up"].T
    # through attention
    dA = dH @ Val.swapaxes(1, 2)
    dS = A * (dA - (dA * A).sum(axis=-1, keepdims=True)) / np.sqrt(D)
    dQ, dK, dV = dS @ K, dS.swapaxes(1, 2) @ Q, A.swapaxes(1, 2) @ dH
    dX = dH + dQ @ m["q"].T + dK @ m["k"].T + dV @ m["v"].T
    tok = np.zeros((V, D))
    np.add.at(tok, x, dX)
    return {"tok": tok, "pos": dX.sum(axis=0), "q": flat(X, dQ), "k": flat(X, dK), "v": flat(X, dV),
            "up": flat(H, dF), "down": flat(F, dZ), "out": flat(Z, d_out)}

def nudge_test(name):
    """Compare a gradient with what really happens when one weight moves a little."""
    w, g = model[name], gradients(model, x, y)[name]
    w[1, 2] += 1e-3
    up = loss(model, x, y)
    w[1, 2] -= 2e-3
    down = loss(model, x, y)
    w[1, 2] += 1e-3
    return g[1, 2], (up - down) / 2e-3

for name in model:
    mine, real = nudge_test(name)
    print(name.ljust(5), "gradient", round(mine, 6), " real", round(real, 6))
`,h:['d_out = (p - truth) / y.size','dH = dZ + dF @ m["up"].T'],
x:['out','down','q','tok'].map(n=>[`Gradient for "${n}" matches reality`,`a,b=nudge_test("${n}")\nassert abs(a-b)<1e-5 and abs(a)+abs(b)>1e-12, "Yours says "+str(a)+", a real nudge gives "+str(b)`])},
{t:'Train your GPT',i:'Adam is the method used to train real GPTs. It gives every weight its own step size. This takes about 10 seconds.',s:['Each step: get a batch, get its gradients, let Adam update the model.','Watch the loss. Below 1 it has learned the spelling, and below 0.5 whole phrases.'],
src:S`
def train(m, steps=700, rate=0.01):
    mean = {k: np.zeros(w.shape) for k, w in m.items()}
    size = {k: np.zeros(w.shape) for k, w in m.items()}
    history = []
    for step in range(1, steps + 1):
        x, y = batch()  #@ x, y = batch(1)     # TODO: a full batch: batch()
        g = gradients(m, x, y)  #@ g = {k: np.zeros(w.shape) for k, w in m.items()}     # TODO: gradients(m, x, y)
        speed = rate * min(1, 2 - 2 * step / steps)     # slow down in the second half
        for k in m:
            mean[k] = 0.9 * mean[k] + 0.1 * g[k]
            size[k] = 0.99 * size[k] + 0.01 * g[k] ** 2
            a, b = mean[k] / (1 - 0.9 ** step), size[k] / (1 - 0.99 ** step)
            m[k] -= speed * a / (np.sqrt(b) + 1e-8)
        if step % 25 == 0:
            history.append(loss(m, x, y))
    return history

model = new_model()
history = train(model)
plot(history, "loss")
print("loss went from", round(history[0], 2), "to", round(history[-1], 2))
`,h:['x, y = batch() gives 24 windows.','g = gradients(m, x, y)'],
x:[['Your GPT learned','a,b=batch(60)\nassert loss(model,a,b)<.8, "The loss is "+str(round(float(loss(model,a,b)),2))+", aim below 0.8"']]},
{t:'Let it write',i:'Feed in the last 16 characters, pick the next one, add it, repeat. You now have a working GPT, only millions of times smaller.',s:['Take the chances at the last position.','Pick the next character by chance and add it to the text.'],
src:S`
def write(start, length=80, temperature=0.5):
    out = [stoi[c] for c in start.lower() if c in stoi] or [stoi[" "]]
    for _ in range(length):
        window = np.array([out[-T:]])
        p = forward(model, window)[-1][0][-1]
        p = softmax(np.log(p + 1e-12) / temperature)
        out.append(int(rng.choice(V, p=p)))  #@ out.append(0)     # TODO: int(rng.choice(V, p=p))
    return "".join(chars[i] for i in out)

print(write("the cat"))
print(write("a small fish"))
`,h:['rng.choice(V, p=p) picks a character number by its chance.','out.append(int(rng.choice(V, p=p)))'],
x:[['Continues your text','w=write("the cat",60)\nassert w.startswith("the cat") and len(w)==67, "Got "+repr(w)'],['Writes mostly real words','w=write("the cat",300,.4).split()[:-1]\nk=set(text.split())\nr=sum(v in k for v in w)/len(w)\nassert len(w)>20 and r>.7, "Only "+str(round(r*100))+"% of its words are real"']]}]},

{id:'assistant',t:'Assistant that knows your documents',pic:'agentic',lv:'Intermediate',live:1,l:'rag-agents',d:'Connect a live AI to your own facts. It looks things up, names its source, remembers the chat and admits when it does not know.',ui:'chat',
u:'send(await chat(ARGS))',steps:[
{t:'Search your documents',i:'The AI has never seen these notes. First find the note that fits the question.',s:['Count how many question words each note shares.','Return the two best names, and skip notes that share nothing.'],
src:S`
DOCS = {
    "opening hours": "The library opens at 9 am and closes at 8 pm. On Friday it opens at 2 pm.",
    "borrowing": "You can borrow 5 books for 21 days. Renew a book online once.",
    "late fees": "A late book costs 1 riyal per day, up to 20 riyals.",
    "study rooms": "Study rooms are free for 2 hours. Book a room at the front desk.",
    "printing": "Printing costs half a riyal per page. The printer is on floor 2.",
}
SMALL = {"the", "a", "an", "is", "it", "to", "of", "at", "on", "for", "i", "you", "do", "does", "what", "how", "can", "my", "in"}

def words(text):
    for mark in ".,?!":
        text = text.replace(mark, " ")
    return set(text.lower().split()) - SMALL

def search(question, best=2):
    scored = []
    for name, text in DOCS.items():
        score = len(words(question) & words(name + " " + text))  #@ score = 0     # TODO: how many words do the question and the note share?
        if score > 0:
            scored.append((score, name))
    scored.sort(key=lambda s: -s[0])
    return [name for score, name in scored[:best]]

print(search("What does a late book cost per day?"))
print(search("Where is the printer?"))
print(search("Do you sell pizza?"))
`,h:['& gives the words that are in both sets. len counts them.','len(words(question) & words(name + " " + text))'],
x:[['Finds the right note','assert search("where is the printer")[:1]==["printing"], "You found "+str(search("where is the printer"))'],['Returns nothing when nothing fits','assert search("pizza toppings")==[], "Expected an empty list"'],['Returns at most two','assert len(search("book a room late friday"))==2, "You found "+str(search("book a room late friday"))']]},
{t:'Write the prompt',i:'A good prompt gives the AI its facts, its limits and a way to say no. That is what keeps it from making things up.',s:['Add the notes that were found, with their names.','Add the question at the end.'],
src:S`
RULES = """You are a library assistant. Answer in one or two short sentences.
Use only the notes below. End with the name of the note you used, in brackets.
If the notes do not contain the answer, say exactly: I don't know, please ask at the desk."""

def build_prompt(question, names):
    notes = "\n".join(f"[{n}] {DOCS[n]}" for n in names)  #@ notes = ""     # TODO: one line per name: [name] text
    return RULES + "\n\nNotes:\n" + notes + "\n\nQuestion: " + question  #@ return RULES     # TODO: add the notes and the question

q = "What does a late book cost?"
print(build_prompt(q, search(q)))
`,h:['"\\n".join(f"[{n}] {DOCS[n]}" for n in names)','return RULES + "\\n\\nNotes:\\n" + notes + "\\n\\nQuestion: " + question'],
x:[['Contains the notes and their names','p=build_prompt("Q?",["printing"])\nassert "[printing]" in p and "half a riyal" in p, "The note is missing"'],['Leaves out the other notes','assert "21 days" not in build_prompt("Q?",["printing"]), "Only add the names you were given"'],['Contains the rules and the question','p=build_prompt("Is it open?",[])\nassert "library assistant" in p and "Is it open?" in p, "Add RULES and the question"']]},
{t:'Ask the live AI',i:'Now join the parts: search, build, ask. <code>await</code> waits for the reply.',s:['Send the prompt with <code>await ask(...)</code>.','If no note was found, do not call the AI at all. It is faster, cheaper and cannot invent anything.'],
f:'def reply(p):\n    t=text_of(p)\n    return "21 days. [borrowing]" if "21 days" in t else "I don\'t know, please ask at the desk."\n',
src:S`
from ai import ask

DONT_KNOW = "I don't know, please ask at the desk."

async def answer(question):
    names = search(question)
    if not names:
        return DONT_KNOW  #@ pass     # TODO: return DONT_KNOW without calling the AI
    return await ask(build_prompt(question, names))  #@ return ""     # TODO: await ask(...) with your prompt

print(await answer("For how many days can I borrow books?"))
print(await answer("Do you sell pizza?"))
`,h:['return DONT_KNOW goes inside the if.','return await ask(build_prompt(question, names))'],
x:[['Answers from the notes','calls.clear()\nr=await answer("How long can I borrow books?")\nassert r=="21 days. [borrowing]", "You returned "+str(r)'],['Saves the call when nothing is found','calls.clear()\nr=await answer("pizza toppings")\nassert r==DONT_KNOW and len(calls)==0, "Made "+str(len(calls))+" calls and returned "+str(r)']]},
{t:'Remember the conversation',i:'"And on Friday?" only makes sense with memory. The AI keeps none, so your program sends the earlier messages each time.',s:['Search with the last question plus the new one, so short follow-ups work.','After each reply, save both messages in <code>history</code>.','Then talk to your assistant below.'],
f:'def reply(p):\n    return "reply "+str(len(calls))\n',
src:S`
history = []

async def chat(message):
    earlier = [m["content"] for m in history if m["role"] == "user"][-1:]
    names = search(" ".join(earlier + [message]))
    if not names:
        return DONT_KNOW
    prompt = {"role": "user", "content": build_prompt(message, names)}
    reply = await ask(history[-6:] + [prompt])  #@ reply = await ask([prompt])     # TODO: put history[-6:] in front
    history.append({"role": "user", "content": message})  #@ # TODO: append the user's message, then the assistant's reply
    history.append({"role": "assistant", "content": reply})  #@-
    return reply

for message in ["When does the library open?", "And on Friday?"]:
    print("You:", message)
    print("AI: ", await chat(message))
history.clear()      # start fresh for the next conversation
`,h:['history[-6:] + [prompt] joins the two lists.','history.append({"role": "user", "content": message}), and the same with "assistant" and reply.'],
x:[['Both messages are saved','history.clear()\ncalls.clear()\nawait chat("When does the library open?")\nassert [m["role"] for m in history]==["user","assistant"], "history has "+str([m["role"] for m in history])'],['The next call includes them','history.clear()\ncalls.clear()\nawait chat("When does the library open?")\nawait chat("And on Friday?")\nassert len(calls[-1])==3 and "reply 1" in text_of(calls[-1]), "The second call had "+str(len(calls[-1]))+" messages, expected 3"'],['Follow-ups find the right note','history.clear()\ncalls.clear()\nawait chat("How much is printing?")\nawait chat("And where?")\nassert "floor 2" in text_of(calls[-1]), "Search with the earlier question too"']]}]}
];
for(const b of B)for(const s of b.steps){const r=cut(s.src);s.a=r.a;s.c=r.c;delete s.src}
return B})();
if(typeof module!=='undefined')module.exports={BUILDS};
