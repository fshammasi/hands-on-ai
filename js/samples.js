'use strict';
/* Short working Python for the other AI types. Each one is a small, real version of the idea */
Object.assign(MLCODE,{
symbolic:[`facts = {"has feathers", "swims"}
rules = [({"has feathers"}, "is a bird"),
         ({"is a bird", "swims"}, "is a penguin or a duck"),
         ({"has fur"}, "is a mammal")]

changed = True
while changed:                       # repeat until nothing new follows
    changed = False
    for needs, result in rules:
        if needs <= facts and result not in facts:
            facts.add(result)
            changed = True
            print("because", sorted(needs), "->", result)`],
agentic:[`# A tiny agent. A real one asks a language model to choose the next action
tools = {"price": lambda city: {"Rome": 120, "Lima": 340}[city],
         "budget": lambda _: 200}

def choose(goal, notes):             # this stands in for the model
    if "budget" not in notes: return "budget", None
    for city in goal:
        if city not in notes: return "price", city
    return "finish", [c for c in goal if notes[c] <= notes["budget"]]

goal, notes = ["Rome", "Lima"], {}
for step in range(10):               # always set a limit
    tool, value = choose(goal, notes)
    if tool == "finish":
        print("answer: you can afford", value)
        break
    notes[value or tool] = tools[tool](value)
    print("step", step + 1, tool, value or "", "->", notes[value or tool])`],
embodied:[`import random
random.seed(1)

place, goal = 0.0, 10.0
for step in range(12):
    seen = place + random.gauss(0, 0.2)      # sense: the sensor is noisy
    speed = max(-2, min(2, 0.5 * (goal - seen)))   # decide
    place += speed + random.gauss(0, 0.1)    # act: the wheels slip a little
    print("step", step + 1, " place", round(place, 1))`],
supervised:[MLD+`from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

X1, X2, y1, y2 = train_test_split(X / 16, y, random_state=0)
model = LogisticRegression(max_iter=500).fit(X1, y1)     # examples with answers
print("right on new pictures:", round(model.score(X2, y2), 3))`],
unsupervised:[MLD+`from sklearn.cluster import KMeans

groups = KMeans(10, n_init=5, random_state=0).fit_predict(X)    # y is never used
for g in range(4):
    inside = y[groups == g]          # now look at what each group holds
    top = max(set(inside.tolist()), key=inside.tolist().count)
    print("group", g, ":", len(inside), "pictures, mostly the digit", top)`],
'self-supervised':[`from collections import Counter, defaultdict

text = "the cat sat on the mat. the dog sat on the rug. the cat saw the dog."
words = text.replace(".", " .").split()
seen = defaultdict(Counter)
for left, hidden, right in zip(words, words[1:], words[2:]):
    seen[left, right][hidden] += 1       # the text supplies its own answers

print("the ___ sat :", seen["the", "sat"].most_common())
print("on ___ mat  :", seen["on", "mat"].most_common())`],
'semi-supervised':[MLD+`import numpy as np
from sklearn.semi_supervised import LabelSpreading

rng = np.random.default_rng(0)
known = np.full(len(y), -1)          # -1 means "no label"
few = rng.choice(len(y), 60, replace=False)
known[few] = y[few]

model = LabelSpreading(kernel="knn", n_neighbors=7).fit(X, known)
rest = known == -1
print("labels given:", len(few), "of", len(y))
print("right on the others:", round((model.transduction_[rest] == y[rest]).mean(), 3))`],
rl:[`import random
random.seed(0)

# Five rooms in a row. Room 4 holds the reward. Actions: 0 = left, 1 = right
Q = [[0.0, 0.0] for _ in range(5)]
for game in range(200):
    room = 0
    while room != 4:
        explore = random.random() < 0.2 or Q[room][0] == Q[room][1]
        a = random.randrange(2) if explore else Q[room].index(max(Q[room]))
        new = max(0, room - 1) if a == 0 else room + 1
        reward = 1 if new == 4 else 0
        Q[room][a] += 0.5 * (reward + 0.9 * max(Q[new]) - Q[room][a])
        room = new
for room in range(4):
    print("room", room, "left", round(Q[room][0], 2), "right", round(Q[room][1], 2))`],
rlhf:[`import numpy as np

# Each reply is described by: correct, polite, length
A = np.array([[1, 0, .2], [1, 1, .5], [0, 1, .9], [1, 1, .3], [1, 0, .9]])
B = np.array([[0, 1, .8], [1, 0, .5], [0, 0, .2], [0, 1, .3], [0, 0, .9]])
# In every pair a person preferred A. Learn a reward that agrees
w = np.zeros(3)
for step in range(500):
    p = 1 / (1 + np.exp(-(A - B) @ w))       # chance that A wins
    w += 0.1 * ((1 - p)[:, None] * (A - B)).mean(axis=0)
print("reward for correct, polite, length:", w.round(2))
print("agrees with the person:", int(((A - B) @ w > 0).sum()), "of", len(A))`],
transfer:[MLD+`import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.neural_network import MLPClassifier

X = X / 16
old, new = y < 5, y >= 5
base = MLPClassifier((32,), max_iter=400, random_state=0).fit(X[old], y[old])   # learn 0 to 4
layer = lambda x: np.maximum(0, x @ base.coefs_[0] + base.intercepts_[0])       # frozen

Xn, yn, few = X[new], y[new], 25         # only 25 pictures of 5 to 9
head = LogisticRegression(max_iter=1000).fit(layer(Xn[:few]), yn[:few])
print("new digits, old layer, 25 pictures:", round(head.score(layer(Xn[few:]), yn[few:]), 3))
print("guessing would give: 0.2")`],
lora:[`import numpy as np
rng = np.random.default_rng(0)

d, r = 64, 2
W = rng.normal(size=(d, d))                              # frozen
goal = W + rng.normal(size=(d, r)) @ rng.normal(size=(r, d)) * 0.3
A, B = rng.normal(size=(r, d)) * 0.1, np.zeros((d, r))   # the only trained weights
for step in range(100):
    x = rng.normal(size=(32, d))
    miss = x @ (W + B @ A).T - x @ goal.T
    gB, gA = miss.T @ (x @ A.T) / 32, (miss @ B).T @ x / 32
    B -= 0.02 * gB
    A -= 0.02 * gA
    if step % 10 == 0 and step <= 50: print("step", step, "error", round((miss ** 2).mean(), 4))
print("trained", A.size + B.size, "weights instead of", W.size)`],
federated:[`import numpy as np
rng = np.random.default_rng(0)

true = np.array([2.0, -1.0])
phones = []
for _ in range(5):                       # each phone keeps its own data
    x = rng.normal(size=(20, 2))
    phones.append((x, x @ true + rng.normal(size=20) * 0.1))

w = np.zeros(2)
for round_ in range(5):
    updates = []
    for x, y in phones:
        local = w.copy()
        for _ in range(5): local -= 0.2 * x.T @ (x @ local - y) / len(y)
        updates.append(local)            # only weights leave the phone
    w = np.mean(updates, axis=0)
    print("round", round_ + 1, "shared model:", w.round(2))
print("true answer:   ", true)`],
'active-learning':[MLT+`import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler

s = StandardScaler().fit(X1)
X1, X2 = s.transform(X1), s.transform(X2)
start = [int(i) for c in (0, 1) for i in np.where(y1 == c)[0][:3]]
for how in ("random", "least sure"):
    rng, known = np.random.default_rng(0), list(start)
    while len(known) < 26:
        model = LogisticRegression().fit(X1[known], y1[known])
        rest = np.setdiff1d(np.arange(len(y1)), known)
        doubt = abs(model.predict_proba(X1[rest])[:, 1] - 0.5)
        known.append(int(rng.choice(rest) if how == "random" else rest[doubt.argmin()]))
    model = LogisticRegression().fit(X1[known], y1[known])
    print(how.ljust(10), "26 labels, accuracy:", round(model.score(X2, y2), 3))`],
'online-learning':[`import random
random.seed(0)

guess, rate = 50.0, 0.1
for day in range(1, 61):
    truth = 50 if day <= 30 else 80          # the world changes on day 31
    seen = truth + random.gauss(0, 3)
    guess += rate * (seen - guess)           # one small correction, nothing stored
    if day % 10 == 0: print("day", day, " truth", truth, " guess", round(guess, 1))`],
'meta-learning':[`import numpy as np
rng = np.random.default_rng(0)

def task():                                  # every task is a slightly different line
    a, b = rng.normal([3, -2], 0.3)
    x = rng.uniform(-1, 1, 5)
    return np.c_[x, np.ones(5)], a * x + b

def adapt(w, X, y, steps=3):
    for _ in range(steps): w = w - 0.2 * X.T @ (X @ w - y) / len(y)
    return w

start = np.zeros(2)
for _ in range(500):                         # Reptile: move the start towards each result
    X, y = task()
    start += 0.1 * (adapt(start, X, y) - start)
def test(w0):
    out = []
    for _ in range(200):
        X, y = task()
        out.append(((X @ adapt(w0, X, y) - y) ** 2).mean())
    return round(float(np.mean(out)), 3)
print("error after 3 steps, from zero:         ", test(np.zeros(2)))
print("error after 3 steps, from learned start:", test(start))`],
distillation:[MLD+`from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor

X1, X2, y1, y2 = train_test_split(X, y, random_state=0)
few = 300                                    # only 300 pictures have labels
teacher = RandomForestClassifier(200, random_state=0).fit(X1[:few], y1[:few])
alone = DecisionTreeClassifier(random_state=0).fit(X1[:few], y1[:few])
soft = teacher.predict_proba(X1)             # the teacher answers all pictures: "80% a 3, 15% an 8"
student = DecisionTreeRegressor(random_state=0).fit(X1, soft)
print("teacher, 200 trees:", round(teacher.score(X2, y2), 3))
print("one tree, alone:   ", round(alone.score(X2, y2), 3))
print("one tree, taught:  ", round((student.predict(X2).argmax(1) == y2).mean(), 3))`],
dijkstra:[`import heapq

roads = {"Home": {"Park": 4, "Shop": 2}, "Shop": {"Park": 1, "School": 7},
         "Park": {"School": 3}, "School": {}}
best, queue = {"Home": 0}, [(0, "Home")]
while queue:
    cost, town = heapq.heappop(queue)        # always the nearest open town
    if cost > best[town]: continue
    print("settled", town, "at", cost, "km")
    for other, km in roads[town].items():
        if cost + km < best.get(other, 1e9):
            best[other] = cost + km
            heapq.heappush(queue, (cost + km, other))`],
pathfinding:[`import heapq

grid = ["S..#....",
        ".#.#.##.",
        ".#...#..",
        ".####.#.",
        ".......G"]
def find(ch): return next((r, row.index(ch)) for r, row in enumerate(grid) if ch in row)
start, goal = find("S"), find("G")

def search(use_hint):
    hint = lambda p: use_hint * (abs(p[0] - goal[0]) + abs(p[1] - goal[1]))
    cost, queue, opened = {start: 0}, [(hint(start), 0, start)], 0
    while queue:
        _, g, p = heapq.heappop(queue)
        opened += 1
        if p == goal: return g, opened
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            q = (p[0] + dr, p[1] + dc)
            if 0 <= q[0] < 5 and 0 <= q[1] < 8 and grid[q[0]][q[1]] != "#" and g + 1 < cost.get(q, 99):
                cost[q] = g + 1
                heapq.heappush(queue, (g + 1 + hint(q), g + 1, q))
print("Dijkstra: steps, squares opened =", search(0))
print("A*:       steps, squares opened =", search(1))`],
'game-search':[`from functools import lru_cache

# Take 1, 2 or 3 sticks in turn. Whoever takes the last stick wins
@lru_cache(None)
def best(sticks, mine):
    if sticks == 0: return (-1 if mine else 1), None     # the other side just won
    moves = [(best(sticks - n, not mine)[0], n) for n in (1, 2, 3) if n <= sticks]
    return max(moves) if mine else min(moves)

for sticks in range(1, 10):
    score, move = best(sticks, True)
    print(sticks, "sticks:", "take " + str(move) if score > 0 else "you lose against perfect play")`],
mcts:[`import math, random
random.seed(0)

# Take 1, 2 or 3 sticks in turn. Whoever takes the last stick wins
def playout(sticks, mine):                   # finish the game with random moves
    while sticks:
        sticks -= random.randint(1, min(3, sticks))
        mine = not mine
    return not mine                          # the side that moved last has won

wins, games = {1: 0, 2: 0, 3: 0}, {1: 0, 2: 0, 3: 0}
for n in range(1, 2001):                     # 6 sticks, our move
    score = lambda m: 1e9 if not games[m] else wins[m] / games[m] + math.sqrt(2 * math.log(n) / games[m])
    move = max(games, key=score)
    games[move] += 1
    wins[move] += playout(6 - move, False)
for m in games: print("take", m, " games", games[m], " won", round(wins[m] / games[m], 2))
print("It plays: take", max(games, key=games.get))`],
optimisation:[`import math, random
random.seed(3)

stops = [(random.random(), random.random()) for _ in range(25)]
length = lambda r: sum(math.dist(stops[a], stops[b]) for a, b in zip(r, r[1:] + r[:1]))
route = list(range(25))
now, heat = length(route), 0.5
print("start:", round(now, 2))
for step in range(20000):
    i, j = sorted(random.sample(range(25), 2))
    new = route[:i] + route[i:j + 1][::-1] + route[j + 1:]   # reverse a stretch
    change = length(new) - now
    if change < 0 or random.random() < math.exp(-change / heat):
        route, now = new, now + change
    heat = max(heat * 0.9995, 1e-4)          # accept worse steps less and less
print("after annealing:", round(now, 2))`],
'linear-programming':[`from scipy.optimize import linprog

# Profit: 8 per cake, 4 per loaf. linprog minimises, so use minus signs
plan = linprog(c=[-8, -4],
               A_ub=[[1, 1],       # oven: one space each, 10 spaces
                     [3, 1]],      # flour: 3 kg per cake, 1 kg per loaf, 18 kg
               b_ub=[10, 18])
print("cakes, loaves:", plan.x.round(2))
print("profit:", round(-plan.fun, 2))
print("one more of each limit is worth:", (-plan.ineqlin.marginals).round(2))`],
constraints:[`near = {"WA": ["NT", "SA"], "NT": ["WA", "SA", "Q"], "SA": ["WA", "NT", "Q", "NSW", "V"],
        "Q": ["NT", "SA", "NSW"], "NSW": ["Q", "SA", "V"], "V": ["SA", "NSW"], "T": []}

def solve(done, options):
    if len(done) == len(near): return done
    place = min((p for p in near if p not in done), key=lambda p: len(options[p]))
    for colour in options[place]:
        left = {p: [c for c in o if not (c == colour and p in near[place])] for p, o in options.items()}
        if all(left[p] for p in near if p not in done and p != place):
            found = solve({**done, place: colour}, left)
            if found: return found
    return None                              # dead end: go back and try another

print(solve({}, {p: ["red", "green", "blue"] for p in near}))`],
evolution:[`import random
random.seed(0)

goal = "hello world"
letters = "abcdefghijklmnopqrstuvwxyz "
score = lambda s: sum(a == b for a, b in zip(s, goal))
group = ["".join(random.choice(letters) for _ in goal) for _ in range(200)]
for gen in range(200):
    group.sort(key=score, reverse=True)
    if gen % 10 == 0 or group[0] == goal: print("generation", gen, repr(group[0]))
    if group[0] == goal: break
    parents = group[:40]
    group = parents[:2] + ["".join(random.choice(letters) if random.random() < 0.03 else random.choice(p)
             for p in zip(*random.sample(parents, 2))) for _ in range(198)]`],
'bayes-net':[`from itertools import product

# Rain and the sprinkler both make the grass wet
P_rain, P_spr = 0.2, 0.3
P_wet = {(1, 1): 0.99, (1, 0): 0.9, (0, 1): 0.8, (0, 0): 0.02}

def rain_given(**seen):
    total = {0: 0.0, 1: 0.0}
    for rain, spr in product((0, 1), repeat=2):
        if seen.get("spr", spr) != spr: continue
        p = (P_rain if rain else 1 - P_rain) * (P_spr if spr else 1 - P_spr) * P_wet[rain, spr]
        total[rain] += p
    return round(total[1] / sum(total.values()), 2)
print("chance of rain:                          ", P_rain)
print("after seeing wet grass:                  ", rain_given())
print("after learning that the sprinkler was on:", rain_given(spr=1))`],
hmm:[`import numpy as np

states = ["sunny", "rainy"]
move = np.array([[0.8, 0.2], [0.3, 0.7]])            # today -> tomorrow
sign = {"walk": np.array([0.7, 0.2]), "umbrella": np.array([0.1, 0.7])}
seen = ["walk", "walk", "umbrella", "umbrella", "walk"]

best, back = np.array([0.5, 0.5]) * sign[seen[0]], []
for s in seen[1:]:                                    # Viterbi: the likeliest path
    ways = best[:, None] * move
    back.append(ways.argmax(0))
    best = ways.max(0) * sign[s]
path = [int(best.argmax())]
for b in reversed(back): path.insert(0, int(b[path[0]]))
for s, p in zip(seen, path): print(s.ljust(9), "->", states[p])`],
fuzzy:[`def slope(x, a, b): return max(0, min(1, (x - a) / (b - a)))

def fan(temp):
    cool = 1 - slope(temp, 16, 22)
    hot = slope(temp, 24, 32)
    warm = min(slope(temp, 16, 22), 1 - hot)
    # rules: cool -> 0% speed, warm -> 40%, hot -> 100%
    return (cool * 0 + warm * 40 + hot * 100) / (cool + warm + hot)

for t in range(14, 36, 3): print(t, "degrees -> fan at", round(fan(t)), "%")`],
causal:[`import numpy as np
rng = np.random.default_rng(0)

n = 20000
ill = rng.random(n) < 0.5                                  # the hidden common cause
drug = rng.random(n) < np.where(ill, 0.8, 0.2)             # ill people get the drug more
well = rng.random(n) < np.where(ill, 0.3, 0.8) + 0.1 * drug    # the drug adds 10 points

print("simple comparison:", round(well[drug].mean() - well[~drug].mean(), 3))
gap = [well[drug & (ill == s)].mean() - well[~drug & (ill == s)].mean() for s in (True, False)]
print("comparing like with like:", round(np.dot(gap, [ill.mean(), 1 - ill.mean()]), 3))
print("true effect: 0.1")`],
perceptron:[`data = {"AND": [0, 0, 0, 1], "OR": [0, 1, 1, 1], "XOR": [0, 1, 1, 0]}
inputs = [(0, 0), (0, 1), (1, 0), (1, 1)]

for name, answers in data.items():
    w1 = w2 = b = 0
    for round_ in range(20):
        wrong = 0
        for (x1, x2), y in zip(inputs, answers):
            guess = int(w1 * x1 + w2 * x2 + b > 0)
            w1 += (y - guess) * x1           # change only after a mistake
            w2 += (y - guess) * x2
            b += y - guess
            wrong += guess != y
        if not wrong: break
    print(name.ljust(4), "learned in round " + str(round_ + 1) if not wrong else "never learned: no straight line works")`],
mlp:[`from sklearn.datasets import make_moons
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

X, y = make_moons(600, noise=0.15, random_state=0)       # two curved shapes
X1, X2, y1, y2 = train_test_split(X, y, random_state=0)
print("one straight line:", round(LogisticRegression().fit(X1, y1).score(X2, y2), 3))
net = MLPClassifier((16, 16), max_iter=2000, random_state=0).fit(X1, y1)
print("two hidden layers:", round(net.score(X2, y2), 3))
print("weights:", sum(w.size for w in net.coefs_ + net.intercepts_))`],
cnn:[`import numpy as np

picture = np.zeros((6, 8))
picture[:, 4:] = 1                       # dark on the left, bright on the right
edge = np.array([[-1, 0, 1]] * 3)        # a filter that looks for vertical edges

out = np.array([[(picture[r:r + 3, c:c + 3] * edge).sum() for c in range(6)] for r in range(4)])
print("where the filter found its pattern:")
print(out.astype(int))
small = out[:, :].reshape(2, 2, 3, 2).max(axis=(1, 3))     # pooling: keep the strongest
print("after pooling:")
print(small.astype(int))`],
resnet:[`import numpy as np
rng = np.random.default_rng(0)

def signal(layers, skip):
    x = rng.normal(size=64)
    start = np.linalg.norm(x)
    for _ in range(layers):
        W = rng.normal(size=(64, 64)) / 8 * 0.5
        y = np.tanh(W @ x)
        x = x + y * 0.2 if skip else y       # the shortcut adds the input back
    return np.linalg.norm(x) / start

for layers in (2, 10, 50):
    print(layers, "layers: plain", format(signal(layers, False), ".1e"),
          " with shortcuts", round(signal(layers, True), 2))`],
rnn:[`import numpy as np
rng = np.random.default_rng(0)

W, U = rng.normal(size=(8, 8)) * 0.25, rng.normal(size=(8, 3))
def read(seq):
    h = np.zeros(8)
    for x in seq: h = np.tanh(W @ h + U @ x)     # old memory + new item
    return h

seq = rng.normal(size=(12, 3))
base = read(seq)
for i in (0, 6, 11):                             # change one item, see what remains
    other = seq.copy()
    other[i] += 1
    print("changing item", i + 1, "moves the final memory by", format(np.linalg.norm(read(other) - base), ".1e"))`],
lstm:[`import numpy as np
sig = lambda z: 1 / (1 + np.exp(-z))

# One memory cell with hand-set gates. Input: (value, "remember this" flag)
def lstm(seq):
    c = h = 0.0
    for value, flag in seq:
        forget = sig(6 - 12 * flag)      # wipe the old memory when the flag is on
        write = sig(-6 + 12 * flag)      # store the new value when the flag is on
        c = forget * c + write * value
        h = np.tanh(c)
        print("value", value, " flag", flag, " memory", round(c, 2))
    return h

lstm([(0.9, 1), (0.1, 0), (-0.5, 0), (0.7, 0), (-0.8, 1), (0.3, 0)])`],
gru:[`import numpy as np
sig = lambda z: 1 / (1 + np.exp(-z))
rng = np.random.default_rng(0)

n_in, n = 3, 5
Wz, Wr, Wh = (rng.normal(size=(n, n_in + n)) for _ in range(3))
def step(h, x):
    both = np.r_[x, h]
    z, r = sig(Wz @ both), sig(Wr @ both)            # update gate, reset gate
    new = np.tanh(Wh @ np.r_[x, r * h])
    return (1 - z) * h + z * new                     # blend old and new

h = np.zeros(n)
for x in rng.normal(size=(4, n_in)):
    h = step(h, x)
    print(h.round(2))
print("weights: GRU", 3 * n * (n_in + n + 1), " LSTM", 4 * n * (n_in + n + 1))`],
autoencoder:[MLD+`from sklearn.neural_network import MLPRegressor

X = X / 16
for middle in (2, 8, 32):                    # the network must rebuild its own input
    net = MLPRegressor(hidden_layer_sizes=(middle,), max_iter=300, random_state=0).fit(X[:1500], X[:1500])
    error = ((net.predict(X[1500:]) - X[1500:]) ** 2).mean()
    print("64 numbers through", middle, "-> error", round(error, 4))
print("always the average picture -> error", round(((X[1500:] - X[:1500].mean(0)) ** 2).mean(), 4))`],
vae:[MLD+`import numpy as np
from sklearn.decomposition import PCA

# A very simple linear stand-in for a VAE: code = centre + width * noise
threes = X[y == 3] / 16
pca = PCA(8).fit(threes)
codes = pca.transform(threes)
centre, width = codes.mean(0), codes.std(0)
rng = np.random.default_rng(1)
new = pca.inverse_transform(centre + width * rng.normal(size=(1, 8))).reshape(8, 8)
for row in new: print("".join(" .:*#"[int(np.clip(v * 5, 0, 4))] * 2 for v in row))
print("A new 3 that nobody drew")`],
gan:[`import numpy as np
rng = np.random.default_rng(0)
sig = lambda z: 1 / (1 + np.exp(-z))

# Real data: numbers around 4. The forger starts around 0 and may only shift
shift, w, b = 0.0, 0.0, 0.0
for step in range(3001):
    real, fake = rng.normal(4, 1, 64), rng.normal(0, 1, 64) + shift
    pr, pf = sig(w * real + b), sig(w * fake + b)            # detective: chance of real
    w += 0.05 * (((1 - pr) * real).mean() - (pf * fake).mean() - 0.1 * w)
    b += 0.05 * ((1 - pr).mean() - pf.mean() - 0.1 * b)
    shift += 0.05 * ((1 - pf) * w).mean()                    # forger: look more real
    if step % 500 == 0: print("step", step, " forger makes numbers around", round(shift, 2))`],
transformer:[`import numpy as np
rng = np.random.default_rng(0)

words = "the cat sat down".split()
X = rng.normal(size=(4, 8)) * 0.25                   # one row of numbers per word
Wq, Wk, Wv = (rng.normal(size=(8, 8)) for _ in range(3))
Q, K, V = X @ Wq, X @ Wk, X @ Wv

score = Q @ K.T / np.sqrt(8)
score[np.triu_indices(4, 1)] = -np.inf               # no looking ahead
weight = np.exp(score - score.max(1, keepdims=True))
weight /= weight.sum(1, keepdims=True)
for w, row in zip(words, weight): print(w.ljust(5), row.round(2))
print("new numbers per word:", (weight @ V).shape)`],
moe:[`import numpy as np
rng = np.random.default_rng(0)

experts = [rng.normal(size=(16, 16)) for _ in range(8)]
router = rng.normal(size=(8, 16))

def layer(x, top=2):
    score = router @ x
    best = np.argsort(score)[-top:]                  # wake only the best two
    share = np.exp(score[best] - score[best].max())
    share /= share.sum()
    print("experts", best.tolist(), "with shares", share.round(2))
    return sum(s * np.tanh(experts[i] @ x) for s, i in zip(share, best))

for token in rng.normal(size=(4, 16)): layer(token)
print("weights used per token: 2 of 8 experts, or", 2 / 8)`],
diffusion:[`import numpy as np
rng = np.random.default_rng(0)

data = np.array([-2.0, 1.0, 3.0])                    # the "real images": three numbers
keep = np.cos(np.linspace(0.02, 1.55, 40)) ** 2      # how much signal is left at each step

def clean(x, a):        # the best possible denoiser, known exactly for this tiny data
    p = np.exp(-(x[:, None] - np.sqrt(a) * data) ** 2 / (2 * (1 - a)))
    return (p @ data) / p.sum(1)

x = rng.normal(size=1000)                            # start from pure noise
for t in range(39, 0, -1):
    x0 = clean(x, keep[t])
    noise = (x - np.sqrt(keep[t]) * x0) / np.sqrt(1 - keep[t])
    x = np.sqrt(keep[t - 1]) * x0 + np.sqrt(1 - keep[t - 1]) * noise
near = data[abs(x[:, None] - data).argmin(1)]
for d in data: print("samples near", d, ":", int((near == d).sum()))
print("average distance to a real value:", round(abs(x - near).mean(), 3))`],
gnn:[`import numpy as np

# Six people. 1 = friends. Only persons 0 and 5 told us their hobby
A = np.array([[0, 1, 1, 0, 0, 0], [1, 0, 1, 0, 0, 0], [1, 1, 0, 1, 0, 0],
              [0, 0, 1, 0, 1, 1], [0, 0, 0, 1, 0, 1], [0, 0, 0, 1, 1, 0]])
h = np.zeros((6, 2))
h[0], h[5] = [1, 0], [0, 1]                          # chess, football
A = A + np.eye(6)                                    # each node also keeps itself
for round_ in range(3):
    h = A @ h / A.sum(1, keepdims=True)              # average the neighbours
    print("round", round_ + 1, "chess scores", h[:, 0].round(2))
print("guess:", ["chess" if a > b else "football" for a, b in h])`],
ssm:[`import numpy as np

def run(keep, seq):                  # one number of memory, however long the text
    h, out = 0.0, []
    for x in seq:
        h = keep * h + (1 - keep) * x
        out.append(h)
    return out

seq = [1.0] + [0.0] * 9              # one event, then silence
for keep in (0.5, 0.9, 0.99):
    print("keep", keep, " left after 9 steps:", round(run(keep, seq)[-1] / run(keep, seq)[0], 3))
print("work per token: the same for 10 or 10 million tokens")`],
snn:[`def neuron(current, leak=0.9, limit=1.0):
    charge, pulses = 0.0, ""
    for _ in range(40):
        charge = leak * charge + current     # collect, and leak a little
        if charge >= limit:
            pulses, charge = pulses + "|", 0.0
        else:
            pulses += "."
    return pulses

for current in (0.05, 0.12, 0.2, 0.4):
    p = neuron(current)
    print("input", current, p, p.count("|"), "pulses")`],
'neuro-symbolic':[MLD+`from sklearn.linear_model import LogisticRegression

eye = LogisticRegression(max_iter=500).fit(X[:1200] / 16, y[:1200])     # the network sees

def read_sum(i, j):
    a, b = eye.predict(X[[i, j]] / 16)
    return int(a), int(b), int(a) + int(b)                              # exact logic adds

right = 0
for k in range(1200, 1790, 2):
    a, b, total = read_sum(k, k + 1)
    right += total == y[k] + y[k + 1]
print("example:", "%d + %d = %d" % read_sum(1200, 1201))
print("sums right:", right, "of", len(range(1200, 1790, 2)))`],
llm:[`import random
from collections import Counter, defaultdict
random.seed(2)

text = ("the sun rises in the east . the moon rises at night . the sun sets in the west . "
        "birds sing in the morning . the moon shines at night . ") * 3
words = text.split()
nexts = defaultdict(Counter)
for a, b, c in zip(words, words[1:], words[2:]): nexts[a, b][c] += 1

out = ["the", "moon"]
while len(out) < 16:
    options = nexts[out[-2], out[-1]]
    out.append(random.choices(list(options), list(options.values()))[0])   # pick, add, repeat
print(" ".join(out))
print("after 'in the':", dict(nexts["in", "the"]))`],
slm:[`import numpy as np
rng = np.random.default_rng(0)

for name, billions in (("small", 3), ("large", 70)):
    print(name, {bits: str(round(billions * bits / 8, 1)) + " GB" for bits in (16, 8, 4)})

w = rng.normal(size=10000)                   # what rounding does to the weights
for bits in (8, 4, 2):
    levels = 2 ** (bits - 1) - 1
    step = abs(w).max() / levels
    print(bits, "bits: average rounding error", round(abs(np.round(w / step) * step - w).mean(), 3))`],
lrm:[`import random
from collections import Counter
random.seed(0)

def think(right=0.6):                        # one attempt, right 60% of the time
    return 42 if random.random() < right else random.choice([40, 41, 43, 44])

for tries in (1, 5, 25):                     # more thinking: try often, then vote
    good = 0
    for question in range(1000):
        votes = Counter(think() for _ in range(tries))
        good += votes.most_common(1)[0][0] == 42
    print(tries, "attempts per question: right", good / 10, "%")`],
multimodal:[`import numpy as np

# Pretend encoders have placed pictures and texts in one shared space
pictures = {"beach.jpg": [.9, .1, .2], "dog.jpg": [.1, .9, .1], "city.jpg": [.1, .2, .9]}
texts = {"a puppy playing": [.2, .8, .1], "waves and sand": [.8, .2, .1], "tall buildings": [0, .1, 1]}

def cos(a, b):
    a, b = np.array(a), np.array(b)
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

for text, t in texts.items():
    scores = {name: round(float(cos(t, p)), 2) for name, p in pictures.items()}
    print(text.ljust(16), "->", max(scores, key=scores.get), scores)`],
'world-model':[`import numpy as np
rng = np.random.default_rng(0)

def world(s, a):                             # the real world: a cart with friction
    return np.array([s[0] + 0.1 * s[1], 0.95 * s[1] + 0.1 * a])

S, N = [], []
for _ in range(300):                         # watch random experience
    s, a = rng.normal(size=2), rng.normal()
    S.append([*s, a])
    N.append(world(s, a) + rng.normal(size=2) * 0.01)
M, *_ = np.linalg.lstsq(np.array(S), np.array(N), rcond=None)    # learn to predict

real = dream = np.array([0.0, 0.0])
for t in range(1, 41):                       # imagine 40 steps ahead
    real, dream = world(real, 1.0), np.array([*dream, 1.0]) @ M
    if t % 10 == 0: print("step", t, " real", real.round(3), " imagined", dream.round(3))`],
vla:[`# A toy version: picture (a grid) + instruction -> moves
picture = ["....R",
           ".H...",
           "...B."]
names = {"red": "R", "blue": "B"}

def find(ch): return next((r, row.index(ch)) for r, row in enumerate(picture) if ch in row)

def policy(instruction):                     # a real VLA learns this from examples
    colour = next(c for c in names if c in instruction)          # language
    (r, c), (gr, gc) = find("H"), find(names[colour])            # vision
    moves = ["down" if gr > r else "up"] * abs(gr - r) + ["right" if gc > c else "left"] * abs(gc - c)
    return moves + ["grab"]                                      # action

for text in ("pick up the red block", "bring me the blue one"): print(text, "->", policy(text))`],
nlp:[`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

texts = ["great food and kind staff", "lovely room, great view", "the best trip ever",
         "dirty room and rude staff", "awful food, never again", "the worst trip ever"]
mood = ["good", "good", "good", "bad", "bad", "bad"]
model = make_pipeline(TfidfVectorizer(), LogisticRegression()).fit(texts, mood)
for t in ("kind people and a lovely trip", "rude and dirty", "not great"):
    print(t.ljust(30), "->", model.predict([t])[0])
print("The last one is wrong: counting words misses 'not'.")`],
'computer-vision':[MLD+`from sklearn.model_selection import train_test_split
from sklearn.svm import SVC

X1, X2, y1, y2 = train_test_split(X, y, random_state=0)
model = SVC().fit(X1, y1)
print("one label per picture, accuracy:", round(model.score(X2, y2), 3))
for row in X2[0].reshape(8, 8): print("".join(" .:*#"[int(v // 4)] * 2 for v in row))
print("the model says:", model.predict(X2[:1])[0], " truth:", y2[0])`],
detection:[`def iou(a, b):                       # boxes: left, top, right, bottom
    w = max(0, min(a[2], b[2]) - max(a[0], b[0]))
    h = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    area = lambda r: (r[2] - r[0]) * (r[3] - r[1])
    return w * h / (area(a) + area(b) - w * h)

found = [(0.95, (10, 10, 50, 40)), (0.80, (12, 12, 52, 42)), (0.70, (80, 20, 110, 60)),
         (0.40, (14, 8, 49, 38))]
keep = []
for score, box in sorted(found, reverse=True):       # remove boxes on the same object
    if all(iou(box, k) < 0.5 for _, k in keep): keep.append((score, box))
print(len(found), "boxes found,", len(keep), "objects:")
for score, box in keep: print(score, box)`],
segmentation:[`import numpy as np
from scipy import ndimage

rng = np.random.default_rng(0)
truth = np.zeros((10, 24), bool)
truth[2:7, 3:9] = truth[4:9, 14:21] = True
photo = truth * 1.0 + rng.normal(size=truth.shape) * 0.3       # a noisy picture

mask = ndimage.gaussian_filter(photo, 0.8) > 0.5               # every pixel: object or not?
for row in mask: print("".join("#" if v else "." for v in row))
parts, n = ndimage.label(mask)
print("objects:", n, " overlap with the truth:", round((mask & truth).sum() / (mask | truth).sum(), 2))`],
asr:[`from itertools import groupby

# The network gives one letter per slice of sound. "_" means "nothing new"
slices = "hh_eee_l_lll__oo"
merged = "".join(letter for letter, _ in groupby(slices))
print("per slice:     ", slices)
print("merge repeats: ", merged)
print("remove blanks: ", merged.replace("_", ""))

def wer(truth, heard):               # word error rate: fewest edits per true word
    a, b = truth.split(), heard.split()
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        last, d[0] = d[0], i
        for j, y in enumerate(b, 1):
            last, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, last + (x != y))
    return d[-1] / len(a)
print("word errors:", wer("turn on the kitchen light", "turn on a kitchen light"))`],
tts:[`import matplotlib.pyplot as plt
import numpy as np

# Vowels are a buzz from the throat, shaped by the mouth into strong bands
rate = 8000
t = np.arange(0, 0.3, 1 / rate)
def vowel(bands, pitch=120):
    wave = np.zeros_like(t)
    for k in range(1, 30):
        f = k * pitch
        loud = sum(np.exp(-((f - b) / 120) ** 2) for b in bands) + 0.02
        wave += loud * np.sin(2 * np.pi * f * t)
    return wave / abs(wave).max()

sound = np.concatenate([vowel([730, 1090]), vowel([270, 2290]), vowel([300, 870])])   # ah ee oo
plt.specgram(sound, Fs=rate, NFFT=256, noverlap=200)
plt.title("ah, ee, oo: the bands move, and you hear another vowel")
plt.show()`],
music:[`import random
random.seed(5)

tune = "C D E C C D E C E F G E F G G A G F E C G A G F E C C G C C G C".split()
after = {}
for a, b in zip(tune, tune[1:]): after.setdefault(a, []).append(b)     # what follows what?

note, new = "C", ["C"]
while len(new) < 24:
    note = random.choice(after[note])
    new.append(note)
print("new tune:", " ".join(new))
print("after G usually comes:", max(set(after["G"]), key=after["G"].count))`],
'video-3d':[`import numpy as np
rng = np.random.default_rng(0)

path = np.linspace(0, 10, 24)                    # where the ball should be in 24 frames
alone = path + rng.normal(size=24) * 0.8         # each frame made by itself
together = np.convolve(np.pad(alone, 3, mode="reflect", reflect_type="odd"), np.ones(7) / 7, "valid")

def jitter(p): return round(float(abs(np.diff(p, 2)).mean()), 3)
print("shaking, frames made alone:      ", jitter(alone))
print("shaking, frames made to agree:   ", jitter(together))
print("distance from the true path:", round(abs(alone - path).mean(), 2), "->", round(abs(together - path).mean(), 2))`],
nerf:[`import numpy as np

# One camera ray passes through fog, then hits a red wall
depth = np.linspace(0, 5, 50)
dense = np.where(depth > 3, 8.0, np.where(depth > 1.5, 0.15, 0.0))
colour = np.where(depth[:, None] > 3, [1.0, 0.1, 0.1], [0.7, 0.7, 0.7])

step = depth[1] - depth[0]
stop = 1 - np.exp(-dense * step)                             # chance the ray stops here
arrive = np.cumprod(np.r_[1, 1 - stop[:-1]])                 # chance it got this far
weight = arrive * stop
print("pixel colour (red, green, blue):", (weight[:, None] * colour).sum(0).round(2))
print("depth of the surface:", round((weight * depth).sum() / weight.sum(), 2))`],
splatting:[`import numpy as np

# Blobs: x, y, distance, size, opacity, brightness
blobs = [(6, 4, 1, 2.0, .9, 1.0), (12, 5, 2, 3.0, .8, .5), (18, 4, 3, 2.5, .9, .8)]
Y, X = np.mgrid[0:9, 0:26]
image, light = np.zeros(X.shape), np.ones(X.shape)
for x, y, far, size, alpha, bright in sorted(blobs, key=lambda b: b[2]):     # near to far
    cover = alpha * np.exp(-((X - x) ** 2 + (2 * (Y - y)) ** 2) / (2 * size ** 2))
    image += light * cover * bright
    light *= 1 - cover                           # less light reaches the next blob
for row in image: print("".join(" .:-=+*#%@"[int(v * 9.9)] for v in row.clip(0, 1)))`],
recommender:[`import numpy as np

films = ["Space War", "Robot Dawn", "July Love", "Paris Cafe"]
R = np.array([[5, 4, 1, 0], [4, 5, 0, 1], [1, 0, 5, 4], [0, 1, 4, 5], [5, 0, 1, 1]], float)   # 0 = not seen
rng = np.random.default_rng(0)
P, F = rng.normal(size=(5, 2)) * 0.1, rng.normal(size=(4, 2)) * 0.1
seen, mean = R > 0, R[R > 0].mean()
for _ in range(3000):
    miss = (R - mean - P @ F.T) * seen           # learn only from given ratings
    P, F = P + 0.02 * (miss @ F - 0.05 * P), F + 0.02 * (miss.T @ P - 0.05 * F)
guess = mean + P @ F.T
for person, film in zip(*np.where(~seen)):
    print("person", person, "would give", films[film], round(guess[person, film], 1))`],
forecasting:[`import numpy as np
rng = np.random.default_rng(0)

month = np.arange(60)
sales = 100 + 1.5 * month + 20 * np.sin(month / 12 * 2 * np.pi) + rng.normal(size=60) * 4
def table(m): return np.c_[np.ones(len(m)), m, np.sin(m / 6 * np.pi), np.cos(m / 6 * np.pi)]

past, future = month[:48], month[48:]            # split by time, never at random
w, *_ = np.linalg.lstsq(table(past), sales[:48], rcond=None)
naive = sales[36:48]                             # simple rival: same month last year
print("model, average miss:     ", round(abs(table(future) @ w - sales[48:]).mean(), 1))
print("last year’s value, miss: ", round(abs(naive - sales[48:]).mean(), 1))`],
anomaly:[`import numpy as np
from sklearn.ensemble import IsolationForest

rng = np.random.default_rng(0)
normal = np.c_[rng.normal(40, 10, 500), rng.normal(14, 3, 500)]      # amount, hour
fraud = np.array([[400, 3], [350, 4], [45, 3.5]])
X = np.r_[normal, fraud]
model = IsolationForest(contamination=0.01, random_state=0).fit(X)
flag = model.predict(X) == -1
print("frauds caught:", int(flag[-3:].sum()), "of 3")
print("honest payments blocked:", int(flag[:-3].sum()), "of 500")`],
science:[`import numpy as np
from scipy.optimize import curve_fit

# A cooling drink. Physics gives the shape of the curve, data gives the numbers
rng = np.random.default_rng(0)
t = np.array([0, 2, 4, 6, 8, 10.0])
temp = 20 + 70 * np.exp(-0.12 * t) + rng.normal(size=6)
cooling = lambda t, room, extra, rate: room + extra * np.exp(-rate * t)
p, _ = curve_fit(cooling, t, temp, p0=(15, 60, 0.1))
curve = np.polyfit(t, temp, 2)                   # a curve that knows no physics
print("after 40 minutes, with physics:   ", round(cooling(40, *p), 1))
print("after 40 minutes, without physics:", round(np.polyval(curve, 40), 1))
print("truth:                            ", round(20 + 70 * np.exp(-4.8), 1))`],
'data-prep':[`import pandas as pd

data = pd.DataFrame({"name": ["Ana", "Ben", "Ana", "Cy", "Dee"],
                     "age": [34, 41, 34, None, 290], "city": ["Rome", "rome", "Rome", "Lima", "Lima "]})
print("missing:", int(data.age.isna().sum()), " duplicates:", int(data.duplicated().sum()))
data = data.drop_duplicates()
data["city"] = data.city.str.strip().str.title()         # one spelling per city
data.loc[~data.age.between(0, 120), "age"] = None        # impossible or missing
data["age_unknown"] = data.age.isna()                    # remember what was filled
data["age"] = data.age.fillna(data.age.median())         # in real work: use training rows only
print(data.to_string(index=False))`],
deployment:[MLD+`import pickle, time
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=300)).fit(X, y)
saved = pickle.dumps(model)                  # the preparation step travels with the model
live = pickle.loads(saved)
print("file size:", round(len(saved) / 1000, 1), "KB")
for batch in (1, 32, 512):
    start = time.perf_counter()
    for _ in range(20): live.predict(X[:batch])
    ms = (time.perf_counter() - start) / 20 * 1000
    print("batch", batch, " ms per request:", round(ms / batch, 4))`],
monitoring:[`import numpy as np
rng = np.random.default_rng(0)

train = rng.normal(35, 10, 5000)             # ages in the training data
edges = np.quantile(train, np.linspace(0, 1, 11))[1:-1]
def share(x): return np.bincount(np.digitize(x, edges), minlength=10) / len(x) + 1e-4

for month, centre in enumerate([35, 36, 39, 45], 1):
    live = rng.normal(centre, 10, 2000)
    p, q = share(train), share(live)
    psi = ((q - p) * np.log(q / p)).sum()
    print("month", month, " PSI", round(psi, 3), "  ALARM" if psi > 0.25 else "  watch" if psi > 0.1 else "  ok")`],
hardware:[`import time
import numpy as np

a, b = np.random.rand(200, 200), np.random.rand(200, 200)
start = time.perf_counter()
x = [[sum(a[i, k] * b[k, j] for k in range(200)) for j in range(5)] for i in range(5)]
slow = (time.perf_counter() - start) * 200 * 200 / 25       # 25 of 40,000 results, scaled up
start = time.perf_counter()
for _ in range(20): a @ b
fast = (time.perf_counter() - start) / 20
print("one at a time:   about", round(slow, 1), "seconds")
print("many at a time: ", round(fast * 1000, 2), "ms, or", round(slow / fast), "times faster")`]});
