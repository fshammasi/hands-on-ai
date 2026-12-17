'use strict';
/* More exercises: missing methods, training problems, judging language models, five more bugs, and the blank page. */
{const S=String.raw,N=[
{id:'tree',p:'ml',l:'overfitting',after:'kmeans',t:'Find the best question',i:'A decision tree learns by trying every yes/no question and keeping the one that separates the answers best. Do that once, and you have a tree of depth 1.',
s:['Finish <code>gini</code>, which measures how mixed a group is: 1 minus p squared, minus (1 - p) squared.','Score a split: each side counts in proportion to its size.','Which question does it pick?'],
c:S`# (age, income in thousands) and whether the loan was repaid
ROWS = [((22, 20), 0), ((25, 32), 0), ((47, 25), 0), ((35, 28), 0),
        ((52, 60), 1), ((46, 75), 1), ((56, 52), 1), ((30, 70), 1)]

def gini(labels):
    """0 when all labels agree, 0.5 when half and half."""
    if not labels:
        return 0
    p = sum(labels) / len(labels)
    return 0                     # TODO

def best_split(rows):
    best = (9, None, None)       # score, column, limit
    for column in range(2):
        for x, _ in rows:
            limit = x[column]
            left = [y for q, y in rows if q[column] <= limit]
            right = [y for q, y in rows if q[column] > limit]
            score = 1            # TODO: gini of each side, weighted by its size
            if score < best[0]:
                best = (score, column, limit)
    return best

score, column, limit = best_split(ROWS)
print("Ask: is", ["age", "income"][column], "above", limit, "?  score", round(score, 3))
`,k:['return 0                     # TODO','return 1 - p ** 2 - (1 - p) ** 2','score = 1            # TODO: gini of each side, weighted by its size','score = (len(left) * gini(left) + len(right) * gini(right)) / len(rows)'],h:['return 1 - p ** 2 - (1 - p) ** 2','(len(left) * gini(left) + len(right) * gini(right)) / len(rows)'],
x:[['gini measures the mix','assert gini([1,1,1])==0 and gini([0,1])==.5, "gini([0,1]) is "+str(gini([0,1]))'],['It finds the perfect question','assert best_split(ROWS)==(0,1,32), "You returned "+str(best_split(ROWS))'],['It works on other data','assert best_split([((1,9),0),((2,9),0),((3,9),1)])[1:]==(0,2), "The first column splits at 2"']]},
{id:'boost',p:'ml',l:'overfitting',after:'tree',t:'Boosting: trees that fix mistakes',i:'XGBoost and its relatives win on tables. Each tiny tree learns what the trees before it still get wrong.',
s:['Work out <code>left_over</code>: for each point, the truth minus the current prediction.','Run it. The error falls with every round.','Try 100 rounds. Is that learning or memorising?'],
c:S`xs = [1, 2, 3, 4, 5, 6, 7, 8]
ys = [5, 6, 7, 14, 15, 13, 8, 7]

def stump(xs, ys):
    """The best tree with one question: limit, answer on the left, answer on the right."""
    best = None
    for limit in xs[:-1]:
        left = [y for x, y in zip(xs, ys) if x <= limit]
        right = [y for x, y in zip(xs, ys) if x > limit]
        l, r = sum(left) / len(left), sum(right) / len(right)
        miss = sum((y - l) ** 2 for y in left) + sum((y - r) ** 2 for y in right)
        if best is None or miss < best[0]:
            best = (miss, limit, l, r)
    return best[1:]

def predict(trees, x, rate=0.3):
    return sum(rate * (l if x <= limit else r) for limit, l, r in trees)

def boost(xs, ys, rounds):
    trees = []
    for _ in range(rounds):
        left_over = ys           # TODO: what is still wrong
        trees.append(stump(xs, left_over))
    return trees

for rounds in (1, 5, 20, 60):
    trees = boost(xs, ys, rounds)
    error = sum((y - predict(trees, x)) ** 2 for x, y in zip(xs, ys)) / len(xs)
    print(rounds, "trees, error", round(error, 2))
`,k:['left_over = ys           # TODO: what is still wrong','left_over = [y - predict(trees, x) for x, y in zip(xs, ys)]'],h:['Use a list: one value for each pair in zip(xs, ys).','[y - predict(trees, x) for x, y in zip(xs, ys)]'],
x:[['More trees, smaller error','e=lambda n:sum((y-predict(boost(xs,ys,n),x))**2 for x,y in zip(xs,ys))/8\nassert e(60)<e(20)<e(5)<e(1), "Errors: "+str([round(e(n),2) for n in (1,5,20,60)])'],['60 trees fit closely','e=sum((y-predict(boost(xs,ys,60),x))**2 for x,y in zip(xs,ys))/8\nassert e<.5, "The error is "+str(round(e,2))']]},
{id:'pca',p:'ml',l:'clustering',after:'boost',t:'Squeeze two columns into one',i:'PCA finds the direction in which the data spreads most. Multiply a random arrow by the covariance again and again, and it turns that way.',
s:['Centre the data: subtract each column’s average.','In the loop, replace <code>v</code> by <code>C @ v</code>, then divide it by its length.'],
c:S`import numpy as np
rng = np.random.default_rng(0)
t = rng.normal(0, 3, 200)
X = np.column_stack([2 * t, t]) + rng.normal(0, 0.5, (200, 2)) + 10

def main_direction(X):
    Z = X                        # TODO: centre every column
    C = Z.T @ Z / len(Z)         # how the columns vary together
    v = np.array([1.0, 0.0])
    for _ in range(50):
        v = v                    # TODO: C @ v, scaled to length 1
    return v

v = main_direction(X)
Z = X - X.mean(axis=0)
kept = ((Z @ v) ** 2).sum() / (Z ** 2).sum()
print("direction", v.round(2), " one number keeps", round(float(kept) * 100, 1), "% of the spread")
`,k:['Z = X                        # TODO: centre every column','Z = X - X.mean(axis=0)','v = v                    # TODO: C @ v, scaled to length 1','v = C @ v\n        v = v / np.sqrt((v ** 2).sum())'],h:['X.mean(axis=0) is the average of each column.','v = C @ v, then v = v / np.sqrt((v ** 2).sum())'],
x:[['The arrow has length 1','assert abs(float((main_direction(X)**2).sum())-1)<1e-6, "Its squared length is "+str(float((main_direction(X)**2).sum()))'],['It points along the data','v=main_direction(X)\nassert abs(abs(float(v[0]))-.894)<.02 and abs(abs(float(v[1]))-.447)<.02, "It should be near [0.89, 0.45], you have "+str(v)'],['Moving all the data changes nothing','a,b=main_direction(X),main_direction(X+100)\nassert float(np.abs(a-b).max())<1e-6, "Centre the data first"']]},
/* training problems */
{id:'lr-search',p:'nn',l:'gradient-descent',after:'backprop',t:'Choose a learning rate',i:'The learning rate is often the first thing to get right. Too small and nothing happens, too large and training explodes. So try several.',
s:['Finish the update in <code>train</code>.','In <code>best_rate</code>, return the rate with the lowest final loss.','Which rates explode, and which crawl?'],
c:S`RATES = [0.0001, 0.001, 0.01, 0.1, 0.3, 1.1]

def train(rate, steps=100):
    a, b = 5.0, 5.0              # loss = a squared + 0.1 * b squared, best at 0, 0
    for _ in range(steps):
        da, db = 2 * a, 0.2 * b
        # TODO: step both against their gradients
    return a ** 2 + 0.1 * b ** 2

def best_rate(rates):
    return rates[0]              # TODO

for r in RATES:
    print("rate", r, " final loss", round(train(r), 4))
print("best:", best_rate(RATES))
`,k:['        # TODO: step both against their gradients','        a -= rate * da\n        b -= rate * db','return rates[0]              # TODO','return min(rates, key=train)'],h:['a -= rate * da, and the same for b.','min(rates, key=train) tries train on each rate and returns the rate that gave the smallest loss.'],
x:[['Training lowers the loss','assert train(.1)<1, "With rate 0.1 the loss ends at "+str(train(.1))'],['Too big a step explodes','assert train(1.1)>1000, "With rate 1.1 it should blow up"'],['It finds the best rate','assert best_rate(RATES)==.3, "You chose "+str(best_rate(RATES))'],['It works for other lists','assert best_rate([.001,.2,1.5])==.2, "You chose "+str(best_rate([.001,.2,1.5]))']]},
{id:'dropout',p:'nn',l:'networks',after:'lr-search',t:'Dropout: train with gaps',i:'Switch off random neurons while training, and no neuron can rely on one partner. It is a classic cure for overfitting.',
s:['While training, keep each value with chance <code>keep</code>, otherwise make it 0.','Divide the kept values by <code>keep</code>, so the average stays the same.','When not training, change nothing.'],
c:S`import random

def dropout(values, keep=0.8, training=True):
    out = []
    for v in values:
        out.append(v)            # TODO
    return out

random.seed(0)
print("training:", dropout([1.0] * 10))
print("in use:  ", dropout([1.0] * 10, training=False))
many = dropout([1.0] * 10000)
print("average:", round(sum(many) / len(many), 2))
`,k:['    out = []\n    for v in values:\n        out.append(v)            # TODO','    if not training:\n        return values\n    out = []\n    for v in values:\n        out.append(v / keep if random.random() < keep else 0.0)'],h:['Start with: if not training: return values','v / keep if random.random() < keep else 0.0'],
x:[['About one in five is switched off','random.seed(1)\nn=sum(v==0 for v in dropout([1.0]*10000))/10000\nassert .17<n<.23, str(round(n*100))+"% are off, expected about 20%"'],['The average stays the same','random.seed(1)\nm=sum(dropout([2.0]*10000))/10000\nassert 1.93<m<2.07, "The average went from 2 to "+str(round(m,2))'],['In use, nothing is dropped','assert dropout([3.0,4.0],training=False)==[3.0,4.0], "Leave the values alone when training is False"']]},
{id:'layernorm',p:'nn',l:'attention',after:'dropout',t:'Keep signals healthy: layer norm',i:'In deep networks, numbers drift until training stalls. Every transformer layer pulls them back to an average of 0 and a spread of 1.',
s:['Work along each row: subtract its average and divide by its spread.','Add <code>eps</code> inside the square root, so a flat row does not divide by zero.','Finish with the learned <code>gain</code> and <code>shift</code>.'],
c:S`import numpy as np

def layer_norm(X, gain, shift, eps=1e-5):
    mean = X.mean(axis=-1, keepdims=True)
    var = X.var(axis=-1, keepdims=True)
    return X                     # TODO

X = np.array([[1.0, 2.0, 3.0, 4.0], [100.0, 300.0, 200.0, 400.0]])
print(layer_norm(X, np.ones(4), np.zeros(4)).round(2))
`,k:['return X                     # TODO','return gain * (X - mean) / np.sqrt(var + eps) + shift'],h:['(X - mean) / np.sqrt(var + eps)','gain * ... + shift'],
x:[['Every row is centred with a spread of 1','r=layer_norm(X,np.ones(4),np.zeros(4))\nassert np.abs(r.mean(axis=-1)).max()<1e-6 and np.abs(r.std(axis=-1)-1).max()<1e-3, "You returned "+str(r)'],['Gain and shift are used','r=layer_norm(X,np.ones(4)*2,np.ones(4)*5)\nassert abs(float(r.mean())-5)<1e-6 and abs(float(r[0].std())-2)<1e-3, "gain stretches, shift moves"'],['A flat row is safe','r=layer_norm(np.array([[7.0,7.0]]),np.ones(2),np.zeros(2))\nassert float(np.abs(r).max())<1e-6, "You returned "+str(r)']]},
{id:'rnn',p:'nn',l:'attention',after:'layernorm',t:'A network with a memory',i:'Before transformers, networks read one step at a time and carried a small memory along. Feel why early words fade.',
s:['Update the memory: <code>tanh</code> of the input plus <code>keep</code> times the old memory.','Look at the first word’s signal, ten steps later, with a weak and a strong memory.'],
c:S`import math

def read(sequence, keep):
    memory, history = 0.0, []
    for x in sequence:
        memory = 0.0             # TODO
        history.append(round(memory, 3))
    return history

# One loud word, then silence
print("weak memory:  ", read([1] + [0] * 9, 0.5))
print("strong memory:", read([1] + [0] * 9, 0.95))
`,k:['memory = 0.0             # TODO','memory = math.tanh(x + keep * memory)'],h:['math.tanh squeezes any number into -1 to 1.','memory = math.tanh(x + keep * memory)'],
x:[['The first step is right','assert read([1],.5)==[.762], "You returned "+str(read([1],.5))'],['The memory carries over','assert read([1,0],.5)==[.762,.363], "You returned "+str(read([1,0],.5))'],['A weak memory forgets','assert read([1]+[0]*9,.5)[-1]<.01<read([1]+[0]*9,.95)[-1], "Compare the last numbers of both"']]},
{id:'gnn',p:'nn',l:'networks',after:'rnn',t:'Learn from your neighbours',i:'In a graph network, each node averages its own value with its neighbours’. After a few rounds, news travels across the network.',
s:['Collect the node’s own value and the values of its neighbours.','Return the average for every node. Use the old values, not the new ones.'],
c:S`LINKS = {"Ana": ["Ben"], "Ben": ["Ana", "Cleo"], "Cleo": ["Ben", "Dan"], "Dan": ["Cleo"]}

def pass_messages(values, links):
    new = {}
    for node in links:
        new[node] = values[node]     # TODO: average of itself and its neighbours
    return new

values = {"Ana": 1.0, "Ben": 0.0, "Cleo": 0.0, "Dan": 0.0}
for step in range(4):
    print(step, {k: round(v, 2) for k, v in values.items()})
    values = pass_messages(values, LINKS)
`,k:['new[node] = values[node]     # TODO: average of itself and its neighbours','seen = [values[node]] + [values[n] for n in links[node]]\n        new[node] = sum(seen) / len(seen)'],h:['seen = [values[node]] + [values[n] for n in links[node]]','new[node] = sum(seen) / len(seen)'],
x:[['One round reaches the neighbour','r=pass_messages({"Ana":1.0,"Ben":0.0,"Cleo":0.0,"Dan":0.0},LINKS)\nassert r["Ana"]==.5 and abs(r["Ben"]-1/3)<1e-9 and r["Cleo"]==0, "You returned "+str(r)'],['Three rounds reach the far end','v={"Ana":1.0,"Ben":0.0,"Cleo":0.0,"Dan":0.0}\nfor _ in range(2): v=pass_messages(v,LINKS)\nassert v["Dan"]==0, "After 2 rounds Dan should know nothing"\nv=pass_messages(v,LINKS)\nassert v["Dan"]>0, "After 3 rounds the news should reach Dan"']]},
{id:'spiking',p:'nn',l:'neuron',after:'perceptron',t:'A neuron that fires pulses',i:'Brain-like chips use neurons that fill up with charge, leak a little, and fire when full. Silence costs almost no energy.',
s:['Each step, keep 90% of the charge and add the input.','When the charge reaches 1, record a 1 and empty it. Otherwise record a 0.'],
c:S`def fire(inputs, leak=0.9, limit=1.0):
    charge, spikes = 0.0, []
    for x in inputs:
        # TODO: update the charge, then decide whether to fire
        spikes.append(0)
    return spikes

print("weak input:  ", fire([0.05] * 12))
print("medium input:", fire([0.3] * 12))
print("strong input:", fire([0.6] * 12))
`,k:['        # TODO: update the charge, then decide whether to fire\n        spikes.append(0)','        charge = leak * charge + x\n        if charge >= limit:\n            spikes.append(1)\n            charge = 0.0\n        else:\n            spikes.append(0)'],h:['charge = leak * charge + x','if charge >= limit: append 1 and set charge to 0. else: append 0.'],
x:[['A weak input never fires','assert sum(fire([.05]*50))==0, "The leak should win"'],['A strong input fires often','assert fire([.6]*6)==[0,1,0,1,0,1], "You returned "+str(fire([.6]*6))'],['It empties after firing','assert fire([1,.5])==[1,0], "You returned "+str(fire([1,.5]))']]},
/* judging language models */
{id:'grade',p:'llm',l:'limits',after:'temperature',t:'Mark an AI’s answers',i:'“It looks good” is not a measurement. Compare answers with the truth, and give part marks for partly right ones.',
s:['Finish <code>clean</code>: small letters, no full stops or commas, as a list of words.','<code>f1</code> combines two shares: how much of the answer is right, and how much of the truth was found.'],
c:S`TESTS = [("Paris", "Paris"),
         ("The answer is Paris.", "Paris"),
         ("Neil Armstrong", "Armstrong"),
         ("in 1970", "1969")]

def clean(text):
    return text.split()          # TODO: lower case, without . and ,

def f1(answer, truth):
    a, t = clean(answer), clean(truth)
    same = sum(min(a.count(w), t.count(w)) for w in set(a))
    if same == 0:
        return 0.0
    right, found = same / len(a), same / len(t)
    return 0.0                   # TODO: 2 * right * found / (right + found)

for answer, truth in TESTS:
    print(round(f1(answer, truth), 2), answer, "/", truth)
print("average:", round(sum(f1(a, t) for a, t in TESTS) / len(TESTS), 2))
`,k:['return text.split()          # TODO: lower case, without . and ,','return text.lower().replace(".", "").replace(",", "").split()','return 0.0                   # TODO: 2 * right * found / (right + found)','return 2 * right * found / (right + found)'],h:['text.lower().replace(".", "").replace(",", "").split()','return 2 * right * found / (right + found)'],
x:[['Case and full stops do not matter','assert f1("paris.","Paris")==1, "You returned "+str(f1("paris.","Paris"))'],['Extra words cost marks','assert abs(f1("The answer is Paris.","Paris")-.4)<1e-9, "1 of 4 words is right and all of the truth is found, so 0.4. You returned "+str(f1("The answer is Paris.","Paris"))'],['A wrong answer gets 0','assert f1("in 1970","1969")==0, "Nothing matches here"']]},
{id:'compare',p:'llm',l:'training-llms',after:'grade',t:'Is the new model really better?',i:'Model B won 29 of 50 comparisons. Skill or luck? Draw the results again and again, and see how much the score moves.',
s:['In the loop, draw 50 results at random from <code>results</code>, with repeats allowed.','Store the share of wins. The middle 95% is the honest range.','If 0.5 lies inside, you cannot claim that B is better.'],
c:S`import random

def interval(results, rounds=2000):
    shares = []
    for _ in range(rounds):
        sample = results         # TODO: draw len(results) of them, with repeats
        shares.append(sum(sample) / len(sample))
    shares.sort()
    return shares[int(rounds * 0.025)], shares[int(rounds * 0.975)]

random.seed(0)
small = [1] * 29 + [0] * 21       # 29 wins out of 50
large = small * 20                # the same share, from 1,000 comparisons
print("50 comparisons:   ", interval(small))
print("1,000 comparisons:", interval(large))
`,k:['sample = results         # TODO: draw len(results) of them, with repeats','sample = [random.choice(results) for _ in results]'],h:['random.choice(results) draws one.','[random.choice(results) for _ in results]'],
x:[['50 comparisons prove nothing here','random.seed(1)\na,b=interval([1]*29+[0]*21)\nassert a<.5<b and .2<b-a<.35, "You returned "+str((a,b))'],['1,000 comparisons do','random.seed(1)\na,b=interval(([1]*29+[0]*21)*20,400)\nassert .5<a<.58<b, "You returned "+str((a,b))']]},
/* search, control, privacy */
{id:'minimax',p:'more',l:'search-planning',after:'route',t:'Play a perfect game',i:'A pile of stones. Each player takes 1, 2 or 3, and whoever takes the last one wins. Look ahead to the end, as a chess engine does.',
s:['You can win if some move leaves the other player in a losing pile. Finish <code>wins</code>.','<code>best_move</code> is written. Run it and look for the pattern in the piles that lose.'],
c:S`def wins(stones):
    """Can the player to move force a win?"""
    if stones == 0:
        return False             # the other player just took the last stone
    for take in (1, 2, 3):
        pass                     # TODO: if take is possible and leaves them losing, return True
    return False

def best_move(stones):
    for take in (1, 2, 3):
        if take <= stones and not wins(stones - take):
            return take
    return 1

for n in range(1, 13):
    print(n, "stones:", "take " + str(best_move(n)) if wins(n) else "you lose against a perfect player")
`,k:['pass                     # TODO: if take is possible and leaves them losing, return True','if take <= stones and not wins(stones - take):\n            return True'],h:['Call wins on the pile that is left: wins(stones - take).','if take <= stones and not wins(stones - take): return True'],
x:[['Three stones is a win','assert wins(3)==True, "Take all three"'],['Four stones is a loss','assert wins(4)==False, "Whatever you take, the other player takes the rest"'],['Every fourth pile loses','assert [n for n in range(1,14) if not wins(n)]==[4,8,12], "Losing piles: "+str([n for n in range(1,14) if not wins(n)])'],['It leaves a multiple of four','assert best_move(10)==2, "From 10, take 2"']]},
{id:'evolve',p:'more',l:'search-planning',after:'minimax',t:'Evolve an answer',i:'No gradient and no training data, only a score. Keep the fittest, copy them with small changes, and repeat.',
s:['<code>mutate</code> should change one random letter.','Build the next generation: the 20 best, plus 80 mutated copies of them.'],
c:S`import random
LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ "
TARGET = "HELLO AI"

def score(word):
    return sum(a == b for a, b in zip(word, TARGET))

def mutate(word):
    i = random.randrange(len(word))
    return word                  # TODO: put a random letter at position i

def evolve(rounds=300):
    people = ["".join(random.choice(LETTERS) for _ in TARGET) for _ in range(100)]
    for n in range(rounds):
        people.sort(key=score, reverse=True)
        if n % 5 == 0:
            print(n, people[0], score(people[0]))
        if people[0] == TARGET:
            break
        best = people[:20]
        people = best            # TODO: best + 80 mutated copies
    return people[0]

random.seed(4)
print("found:", evolve())
`,k:['return word                  # TODO: put a random letter at position i','return word[:i] + random.choice(LETTERS) + word[i + 1:]','people = best            # TODO: best + 80 mutated copies','people = best + [mutate(random.choice(best)) for _ in range(80)]'],h:['word[:i] + random.choice(LETTERS) + word[i + 1:]','best + [mutate(random.choice(best)) for _ in range(80)]'],
x:[['A mutation changes at most one letter','random.seed(2)\nw=[mutate("AAAAAAAA") for _ in range(50)]\nassert all(len(x)==8 and sum(c!="A" for c in x)<=1 for x in w) and len(set(w))>5, "You got "+str(w[:3])'],['Evolution finds the target','random.seed(9)\nassert evolve()=="HELLO AI", "It did not get there in 300 rounds"']]},
{id:'fuzzy',p:'more',l:'uncertainty',after:'evolve',t:'A fan that thinks “fairly warm”',i:'Fuzzy logic lets 26 degrees be half warm and half hot. The fan then blends its rules instead of jumping between speeds.',
s:['Warm rises from 15 to 22 degrees, then falls to 0 at 30. Take the smaller of the two slopes, and never go below 0.','Blend the speeds, each weighted by how true its rule is.'],
c:S`def cold(t):
    return max(0, min(1, (22 - t) / 7))

def warm(t):
    up, down = (t - 15) / 7, (30 - t) / 8
    return 0                     # TODO

def hot(t):
    return max(0, min(1, (t - 22) / 8))

def fan(t):
    rules = [(cold(t), 0), (warm(t), 40), (hot(t), 100)]    # how true, and the speed
    return 0                     # TODO: the weighted average

for t in (12, 20, 22, 24, 26, 28, 32):
    print(t, "degrees: fan at", round(fan(t)), "%")
`,k:['return 0                     # TODO\n','return max(0, min(up, down))\n','return 0                     # TODO: the weighted average','return sum(w * speed for w, speed in rules) / sum(w for w, speed in rules)'],h:['max(0, min(up, down))','Add up truth times speed, then divide by the sum of the truths.'],
x:[['26 degrees is half warm','assert warm(26)==.5 and warm(22)==1 and warm(40)==0, "warm(26) is "+str(warm(26))'],['The fan blends its rules','assert fan(26)==70, "Half of 40 and half of 100 is 70, you have "+str(fan(26))'],['The ends are right','assert fan(10)==0 and fan(35)==100, "You have "+str((fan(10),fan(35)))']]},
{id:'fedavg',p:'more',l:'fairness',after:'redact',t:'Train without collecting data',i:'In federated learning, each phone trains on its own data and sends back only its weights. The server averages them.',
s:['Combine the weights. A phone with more examples counts for more.','Run it. The shared model learns, and the raw data never moves.'],
c:S`# Each phone holds private (x, y) pairs. The rule behind all of them is y = 3x
PHONES = [[(1, 3), (2, 6)], [(1, 4)], [(3, 9), (1, 2), (2, 6)]]

def train_locally(w, data, rate=0.02):
    for x, y in data:
        w -= rate * 2 * (w * x - y) * x
    return w

def combine(weights, sizes):
    return weights[0]            # TODO: the average, weighted by sizes

w = 0.0
for r in range(30):
    local = [train_locally(w, data) for data in PHONES]
    w = combine(local, [len(d) for d in PHONES])
    if r % 10 == 0:
        print("round", r, "shared weight", round(w, 2))
print("learned", round(w, 2))
`,k:['return weights[0]            # TODO: the average, weighted by sizes','return sum(w * n for w, n in zip(weights, sizes)) / sum(sizes)'],h:['Multiply each weight by its size and add up.','sum(w * n for w, n in zip(weights, sizes)) / sum(sizes)'],
x:[['Bigger phones count for more','assert combine([1,4],[3,1])==1.75, "(1*3 + 4*1) / 4 is 1.75, you have "+str(combine([1,4],[3,1]))'],['The shared model learns the rule','assert 2.8<w<3.2, "The weight should end near 3, it is "+str(w)']]},
/* five more bugs */
{id:'fix-swap',p:'fix',l:'measuring',t:'The safe test that misses people',i:'The report says this screening test has perfect recall. Yet it misses half of the ill people.',
s:['Work out both scores by hand for this small case.','Find the mix-up and repair it.'],
c:S`def report(truth, guess):
    caught = sum(t == 1 and g == 1 for t, g in zip(truth, guess))
    flagged = sum(guess)
    ill = sum(truth)
    precision = caught / ill
    recall = caught / flagged
    return precision, recall

truth = [1, 1, 1, 1, 0, 0, 0, 0]
guess = [1, 1, 0, 0, 0, 0, 0, 0]
print("precision, recall:", report(truth, guess))
`,k:['precision = caught / ill\n    recall = caught / flagged','precision = caught / flagged\n    recall = caught / ill'],h:['Recall asks: of the ill people, how many did we catch?','Swap the two things you divide by.'],
x:[['Recall counts the ill people','assert report([1,1,1,1,0,0],[1,1,0,0,0,0])[1]==.5, "2 of 4 ill people were caught"'],['Precision counts the flagged people','assert report([1,0,0,0],[1,1,1,1])[0]==.25, "1 of 4 flagged people is ill"']]},
{id:'fix-scale',p:'fix',l:'nearest-neighbours',t:'The model that ignores age',i:'This model finds the most similar customer. It always goes by income, as if age did not exist.',
s:['Look at the size of the numbers. Which one decides the distance?','Divide each difference by the spread of its column: 15 for age, 20,000 for income.'],
c:S`PEOPLE = [((25, 50000), "games"), ((68, 50900), "garden")]

def distance(a, b):
    return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5

def nearest(person):
    return min(PEOPLE, key=lambda p: distance(p[0], person))[1]

print("aged 27, earns 51,000:", nearest((27, 51000)))
`,k:['((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)','(((a[0] - b[0]) / 15) ** 2 + ((a[1] - b[1]) / 20000) ** 2)'],h:['A gap of 900 in income hides a gap of 41 years.','((a[0] - b[0]) / 15) ** 2 + ((a[1] - b[1]) / 20000) ** 2'],
x:[['A 27-year-old gets games','assert nearest((27,51000))=="games", "You returned "+nearest((27,51000))'],['Income still counts','assert distance((30,20000),(30,80000))>distance((30,20000),(33,20000)), "A gap of 60,000 should beat a gap of 3 years"']]},
{id:'fix-twins',p:'fix',l:'networks',t:'Eight neurons that act like one',i:'This network has eight hidden neurons, yet it cannot even learn XOR. They all do exactly the same thing.',
s:['Run it and look at the hidden weights.','Give every neuron its own starting point.'],
c:S`import numpy as np
rng = np.random.default_rng(0)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]]) * 1.0
y = np.array([[0], [1], [1], [0]]) * 1.0

W1, b1 = np.ones((2, 8)), np.zeros(8)
W2, b2 = np.ones((8, 1)), np.zeros(1)
for step in range(4000):
    h = np.tanh(X @ W1 + b1)
    p = 1 / (1 + np.exp(-(h @ W2 + b2)))
    d2 = p - y
    d1 = (d2 @ W2.T) * (1 - h ** 2)
    W2 -= 0.1 * h.T @ d2
    b2 -= 0.1 * d2.sum(axis=0)
    W1 -= 0.1 * X.T @ d1
    b1 -= 0.1 * d1.sum(axis=0)

print("weights of the first input:", W1[0].round(2))
print("answers:", p.reshape(-1).round(2), " wanted: 0 1 1 0")
`,k:['W1, b1 = np.ones((2, 8)), np.zeros(8)\nW2, b2 = np.ones((8, 1)), np.zeros(1)','W1, b1 = rng.normal(0, 1, (2, 8)), np.zeros(8)\nW2, b2 = rng.normal(0, 1, (8, 1)), np.zeros(1)'],h:['Equal weights get equal gradients, so they stay equal forever.','W1 = rng.normal(0, 1, (2, 8)), and the same idea for W2.'],
x:[['The neurons differ','assert float(W1[0].std())>.1, "All eight weights are still the same"'],['It solves XOR','assert np.abs(p-y).max()<.2, "The answers are "+str(p.reshape(-1).round(2))']]},
{id:'fix-vanish',p:'fix',l:'next-word',t:'Every long text scores zero',i:'This scores how likely a text is. Short texts work, but every long one gets exactly 0.0, so they cannot be compared.',
s:['Multiply 0.1 by itself 400 times and a computer runs out of digits.','Add up logarithms instead, and return the total.'],
c:S`import math

def score(chances):
    total = 1.0
    for c in chances:
        total *= c
    return total

good, bad = [0.2] * 500, [0.1] * 500
print("good text:", score(good))
print("bad text: ", score(bad))
print("good beats bad:", score(good) > score(bad))
`,k:['total = 1.0\n    for c in chances:\n        total *= c','total = 0.0\n    for c in chances:\n        total += math.log(c)'],h:['The log of a product is the sum of the logs.','Start at 0.0 and use total += math.log(c).'],
x:[['Long texts can be compared','assert score([.2]*500)>score([.1]*500), "Both give "+str(score([.1]*500))'],['The score is a sum of logs','assert abs(score([.5,.5])-2*math.log(.5))<1e-9, "score([0.5, 0.5]) should be about -1.386, you have "+str(score([.5,.5]))']]},
{id:'fix-copy',p:'fix',l:'next-word',t:'A model that only repeats',i:'The training score is perfect, and the model writes “aaaaaaaa”. It learned the wrong lesson.',
s:['Look at the pairs it learns from. What is it asked to predict?','Each letter should be paired with the one after it.'],
c:S`def learn(text):
    follows = {}
    for now, target in zip(text, text):
        follows.setdefault(now, []).append(target)
    return follows

def write(follows, letter, n):
    out = letter
    for _ in range(n):
        options = follows[out[-1]]
        out += max(sorted(set(options)), key=options.count)
    return out

print(write(learn("abcabcabcabc"), "a", 8))
`,k:['zip(text, text)','zip(text, text[1:])'],h:['text[1:] is the text without its first letter.','zip(text, text[1:])'],
x:[['It predicts the next letter','assert write(learn("abcabcabcabc"),"a",5)=="abcabc", "It wrote "+write(learn("abcabcabcabc"),"a",5)'],['The pairs are shifted by one','assert learn("xyx")=={"x":["y"],"y":["x"]}, "You learned "+str(learn("xyx"))']]}
];
/* ---------- from a blank page ---------- */
const HERE='# Write it here',B=[
['spam','rules-vs-learning','Spam detector, from memory','You built it in steps. Now write it alone: no template, only the goal.',['Write <code>train(messages)</code>. It returns whatever your model needs to remember.','Write <code>predict(model, text)</code>. It returns <code>"spam"</code> or <code>"ok"</code>.','It must cope with words it has never seen.'],
S`DATA = [("win a free prize", "spam"), ("free cash now", "spam"), ("claim your prize now", "spam"), ("cheap free offer", "spam"),
        ("lunch at noon", "ok"), ("see you at the meeting", "ok"), ("notes from the meeting", "ok"), ("are you home now", "ok")]

# Write it here

model = train(DATA)
print(predict(model, "free prize"))
print(predict(model, "lunch meeting"))
`,S`import math

def train(messages):
    counts = {"spam": {}, "ok": {}}
    for text, label in messages:
        for w in text.lower().split():
            counts[label][w] = counts[label].get(w, 0) + 1
    return counts

def predict(model, text):
    vocab = set(model["spam"]) | set(model["ok"])
    total = 0
    for w in text.lower().split():
        chance = {}
        for label in model:
            chance[label] = (model[label].get(w, 0) + 1) / (sum(model[label].values()) + len(vocab))
        total += math.log(chance["spam"] / chance["ok"])
    return "spam" if total > 0 else "ok"`,['Count each word once under spam and once under ok. Add 1 to every count so nothing is zero.','For each word, add log(chance in spam / chance in ok). Above 0 means spam.'],
[['Catches spam','assert predict(train(DATA),"claim free cash")=="spam", "That should be spam"'],['Leaves normal messages alone','assert predict(train(DATA),"notes at lunch")=="ok", "That should be ok"'],['Copes with unknown words','assert predict(train(DATA),"free zebra")=="spam", "zebra is new, free is not"'],['Really learns from its data','assert predict(train([("red","spam"),("blue","ok")]),"red")=="spam" and predict(train([("red","ok"),("blue","spam")]),"red")=="ok", "Swap the labels and the answer should swap too"']]],
['houses','regression','Gradient descent, from memory','Guess, measure, nudge, repeat. Write the whole loop yourself.',['Write <code>fit(sizes, prices)</code>, which learns a line and returns <code>w, b</code>.','Use gradient descent, not a formula.'],
S`sizes  = [0.5, 0.8, 1.0, 1.3, 1.6, 2.0]      # hundreds of square metres
prices = [170, 260, 320, 410, 500, 620]      # thousands

# Write it here

w, b = fit(sizes, prices)
print("price =", round(w), "* size +", round(b))
`,S`def fit(sizes, prices, rate=0.1, steps=5000):
    w, b, n = 0.0, 0.0, len(sizes)
    for _ in range(steps):
        errors = [w * x + b - y for x, y in zip(sizes, prices)]
        w -= rate * 2 * sum(e * x for e, x in zip(errors, sizes)) / n
        b -= rate * 2 * sum(errors) / n
    return w, b`,['Start with w and b at 0. In each step, work out every error: w * x + b - y.','The gradient for w is the average of 2 * error * x. For b it is the average of 2 * error.'],
[['Finds the line behind the data','w,b=fit(sizes,prices)\nassert abs(w-300)<5 and abs(b-20)<5, "Expected about 300 and 20, you have "+str((round(w,1),round(b,1)))'],['Works on falling lines too','w,b=fit([0,1,2],[10,8,6])\nassert abs(w+2)<.1 and abs(b-10)<.1, "Expected -2 and 10, you have "+str((round(w,2),round(b,2)))']]],
['digits','networks','Neural network, from memory','A network that reads handwriting, with nothing but numpy and an empty page.',['Train any network you like on the first 1,000 digits.','Write <code>predict(X)</code>, which returns the digit for each row of 64 pixels.','You need 85% on digits it has never seen.'],
S`import numpy as np
from lab import load_digits

X, y = load_digits()
X, y = np.array(X) / 16, np.array(y)

# Write it here

print("right on new digits:", (predict(X[1000:]) == y[1000:]).mean())
`,S`rng = np.random.default_rng(0)
W1, b1 = rng.normal(0, 0.2, (64, 32)), np.zeros(32)
W2, b2 = rng.normal(0, 0.2, (32, 10)), np.zeros(10)
truth = np.eye(10)[y]

def forward(X):
    h = np.maximum(0, X @ W1 + b1)
    z = h @ W2 + b2
    e = np.exp(z - z.max(axis=1, keepdims=True))
    return h, e / e.sum(axis=1, keepdims=True)

for epoch in range(25):
    order = rng.permutation(1000)
    for i in range(0, 1000, 50):
        k = order[i:i + 50]
        h, p = forward(X[k])
        d2 = (p - truth[k]) / 50
        d1 = (d2 @ W2.T) * (h > 0)
        W2 -= 0.5 * h.T @ d2
        b2 -= 0.5 * d2.sum(axis=0)
        W1 -= 0.5 * X[k].T @ d1
        b1 -= 0.5 * d1.sum(axis=0)

def predict(X):
    return forward(X)[1].argmax(axis=1)`,['Forward: hidden = max(0, X @ W1 + b1), then softmax(hidden @ W2 + b2).','Backward: start from chances minus truth, and pass it back through W2.T. Train on batches of 50.'],
[['At least 85% on new digits','r=float((predict(X[1000:])==y[1000:]).mean())\nassert r>=.85, "You have "+str(round(r*100,1))+"%"']]],
['maze','reinforcement','Q-learning, from memory','A corridor with a prize at the right end. Nobody tells the robot where it is.',['Write <code>learn(n)</code> for a corridor of <code>n</code> squares. It returns a table: for each square, the score of going left and of going right.','Reaching the last square pays 10. Every other step costs 0.1.','Include some random exploring.'],
S`import random
random.seed(0)

# Write it here

Q = learn(6)
for square in range(5):
    print(square, [round(v, 1) for v in Q[square]])
`,S`def learn(n, rounds=300):
    Q = [[0.0, 0.0] for _ in range(n)]
    for _ in range(rounds):
        s = 0
        while s != n - 1:
            if random.random() < 0.3 or Q[s][0] == Q[s][1]:
                a = random.randrange(2)
            else:
                a = Q[s].index(max(Q[s]))
            new = max(0, s - 1) if a == 0 else s + 1
            done = new == n - 1
            reward = 10 if done else -0.1
            target = reward if done else reward + 0.9 * max(Q[new])
            Q[s][a] += 0.5 * (target - Q[s][a])
            s = new
    return Q`,['Loop over many rounds. In each one, walk from square 0 until you reach the last.','Q[s][a] += 0.5 * (reward + 0.9 * max(Q[new]) - Q[s][a])'],
[['Right is best in every square','Q=learn(6)\nassert all(Q[s][1]>Q[s][0] for s in range(5)), "Your table: "+str(Q)'],['The score grows near the prize','Q=learn(6)\nassert Q[4][1]>Q[2][1]>Q[0][1], "Squares closer to the prize should score higher"'],['The last step is worth the prize','assert abs(learn(5)[3][1]-10)<.5, "The square before the prize should score about 10"']]],
['films','embeddings','Recommender, from memory','People and films become numbers. Where they point the same way, there is a match.',['Write <code>train(ratings, people, films)</code>. It returns a function <code>guess(person, film)</code>.','Give each person and each film a few secret numbers, and learn them.'],
S`import random
random.seed(0)

# (person, film, stars). People 0-2 love films 0-2, people 3-5 love films 3-5
R = [(p, f, 5 if (p < 3) == (f < 3) else 1) for p in range(6) for f in range(6)]
hidden = [(0, 1, 5), (1, 4, 1), (4, 5, 5), (5, 0, 1)]
known = [r for r in R if r not in hidden]

# Write it here

guess = train(known, 6, 6)
for p, f, stars in hidden:
    print("person", p, "film", f, "guess", round(guess(p, f), 1), "truth", stars)
`,S`def train(ratings, people, films, size=2, rate=0.05, rounds=400):
    average = sum(s for p, f, s in ratings) / len(ratings)
    P = [[random.gauss(0, 0.1) for _ in range(size)] for _ in range(people)]
    F = [[random.gauss(0, 0.1) for _ in range(size)] for _ in range(films)]
    guess = lambda p, f: average + sum(a * b for a, b in zip(P[p], F[f]))
    for _ in range(rounds):
        for p, f, stars in ratings:
            miss = stars - guess(p, f)
            for k in range(size):
                a, b = P[p][k], F[f][k]
                P[p][k] += rate * (miss * b - 0.02 * a)
                F[f][k] += rate * (miss * a - 0.02 * b)
    return guess`,['guess = average + the dot product of the two lists.','Move each person number by rate * miss * film number, and the other way round.'],
[['Predicts ratings it never saw','random.seed(1)\ng=train(known,6,6)\nassert all(abs(g(p,f)-s)<1 for p,f,s in hidden), "Guesses: "+str([round(g(p,f),1) for p,f,s in hidden])'],['Fits the known ratings','random.seed(1)\ng=train(known,6,6)\nassert sum(abs(g(p,f)-s) for p,f,s in known)/len(known)<.5, "The average miss should be under half a star"']]],
['names','next-word','Name inventor, from memory','No neural network this time, only counting. How far does that get you?',['Write <code>learn(names)</code>: remember which letter follows each pair of letters. Mark the start and end.','Write <code>invent(model)</code>: build a new name, one letter at a time, by chance.'],
S`import random
random.seed(0)
NAMES = ["anna", "hanna", "joanna", "sana", "lana", "lina", "nina", "mina", "marina", "sabrina", "maria", "mariam", "amira", "samira", "sara", "lara", "clara", "laila"]

# Write it here

model = learn(NAMES)
print([invent(model) for _ in range(8)])
`,S`def learn(names):
    model = {}
    for name in names:
        text = ".." + name + "."
        for i in range(2, len(text)):
            model.setdefault(text[i - 2:i], []).append(text[i])
    return model

def invent(model):
    out = ".."
    while True:
        letter = random.choice(model[out[-2:]])
        if letter == ".":
            return out[2:]
        out += letter`,['Put two dots before each name and one after. The key is a pair of letters, the value a list of letters that followed.','Pick with random.choice, add the letter, and stop at the dot.'],
[['Learns only what it saw','random.seed(1)\nm=learn(["abc"])\nassert invent(m)=="abc", "From one name it can only repeat it, you got "+str(invent(m))'],['Invents different names','random.seed(1)\nm=learn(NAMES)\nassert len(set(invent(m) for _ in range(60)))>8, "They are nearly all the same"'],['Some are new','random.seed(1)\nm=learn(NAMES)\nassert any(invent(m) not in NAMES for _ in range(60)), "It only repeats the list"']]],
['minigpt','attention','Attention, from memory','The heart of every GPT is about six lines. Write them without looking.',['Write <code>attention(X, Wq, Wk, Wv)</code> for one sequence. <code>X</code> has one row per token.','Scale by the square root of the key size, hide the future, and return the blended values.'],
S`import numpy as np

# Write it here

rng = np.random.default_rng(0)
X = rng.normal(0, 1, (4, 6))
Wq, Wk, Wv = [rng.normal(0, 1, (6, 6)) for _ in range(3)]
print(attention(X, Wq, Wk, Wv).round(2))
`,S`def attention(X, Wq, Wk, Wv):
    Q, K, V = X @ Wq, X @ Wk, X @ Wv
    scores = Q @ K.T / np.sqrt(K.shape[1])
    t = len(X)
    scores = np.where(np.tril(np.ones((t, t))) == 0, -1e9, scores)
    e = np.exp(scores - scores.max(axis=1, keepdims=True))
    return e / e.sum(axis=1, keepdims=True) @ V`,['Q, K, V = X @ Wq, X @ Wk, X @ Wv. Then scores = Q @ K.T / sqrt(size).','np.tril(np.ones((t, t))) is 1 for the past. Put -1e9 elsewhere, then softmax each row and multiply by V.'],
[['The first token sees only itself','assert np.abs(attention(X,Wq,Wk,Wv)[0]-X[0]@Wv).max()<1e-6, "Row 0 should be X[0] @ Wv"'],['Changing the future changes nothing before it','Z=X.copy()\nZ[3]=Z[3]+5\na,b=attention(X,Wq,Wk,Wv),attention(Z,Wq,Wk,Wv)\nassert np.abs(a[:3]-b[:3]).max()<1e-6 and np.abs(a[3]-b[3]).max()>1e-6, "Only the last row may change"'],['The blend is right','q,k,v=X[1]@Wq,X[:2]@Wk,X[:2]@Wv\ns=k@q/np.sqrt(6)\nw=np.exp(s-s.max())\nw=w/w.sum()\nassert np.abs(attention(X,Wq,Wk,Wv)[1]-w@v).max()<1e-6, "Check the scaling and the softmax in row 1"']]],
['assistant','rag-agents','Document assistant, from memory','The part that makes an assistant trustworthy happens before the AI is called. Write it, no AI needed.',['Write <code>find(question, notes)</code>. It returns the name of the best note, or <code>None</code> when nothing fits.','Write <code>make_prompt(question, notes)</code>. It holds the chosen note and the question, and tells the AI to admit when the answer is missing.'],
S`NOTES = {"hours": "The library opens at 9 am and closes at 8 pm.",
         "fines": "A late book costs 20 cents per day.",
         "rooms": "Study rooms seat six people and can be booked online."}

# Write it here

print(find("what does a late book cost", NOTES))
print(find("do you sell pizza", NOTES))
print(make_prompt("what does a late book cost", NOTES))
`,S`def words(text):
    small = {"a", "the", "and", "at", "can", "be", "do", "you", "what", "does", "is", "per"}
    return set(text.lower().replace(".", "").replace("?", "").split()) - small

def find(question, notes):
    best = max(notes, key=lambda n: len(words(question) & words(notes[n])))
    return best if words(question) & words(notes[best]) else None

def make_prompt(question, notes):
    name = find(question, notes)
    page = notes[name] if name else "(no page found)"
    return ("Answer using only this page. If the answer is not there, say you do not know.\n"
            "Page: " + page + "\nQuestion: " + question)`,['Turn both texts into sets of words, without small words such as "the", and count the overlap.','Join an instruction, the note and the question. Include the words "do not know" or "not there".'],
[['Finds the right note','assert find("when does the library close or opens",NOTES)=="hours" and find("how many people in study rooms",NOTES)=="rooms", "You found "+str((find("when does the library close or opens",NOTES),find("how many people in study rooms",NOTES)))'],['Admits when nothing fits','assert find("sell pizza",NOTES) is None, "You returned "+str(find("sell pizza",NOTES))'],['The prompt holds the note and the question','p=make_prompt("what does a late book cost",NOTES)\nassert "20 cents" in p and "what does a late book cost" in p, "Something is missing"'],['The prompt allows “I do not know”','p=make_prompt("what does a late book cost",NOTES).lower()\nassert "not know" in p or "not there" in p or "don\'t know" in p, "Tell the AI what to do when the answer is missing"']]]];
const fill=c=>{c.a=c.c;for(let i=0;i<c.k.length;i+=2){if(!c.a.includes(c.k[i]))throw Error(c.id+': '+c.k[i]);c.a=c.a.replace(c.k[i],()=>c.k[i+1])}delete c.k;return c};
N.map(fill).forEach(c=>{const i=c.after?CH.findIndex(x=>x.id===c.after):-1;delete c.after;i<0?CH.push(c):CH.splice(i+1,0,c)});
for(const[id,l,t,i,s,c,a,h,x]of B)CH.push(fill({id:'blank-'+id,p:'blank',blank:id,l,t,i,s,c,k:[HERE,a],h,x}));
CPARTS.find(p=>p[0]==='fix')[2]='Most real AI work is finding out why a model misbehaves. Ten classic bugs to hunt.';
CPARTS.splice(CPARTS.findIndex(p=>p[0]==='fix')+1,0,['blank','From a blank page','The real test. You know the goal and the checks. The rest is empty.']);
const o=CPARTS.map(p=>p[0]);CH.sort((a,b)=>o.indexOf(a.p)-o.indexOf(b.p));
/* Paths: teach gradient descent before the build that needs it, and end with a blank page */
const ins=(p,after,...s)=>{const P=PATHS.find(x=>x.id===p).s;P.splice(P.findIndex(x=>x[1]===after)+1,0,...s)};
ins('new','spam',['code','blank-spam','Write it again, with no help.']);
ins('new','everyday',['lesson','regression','Predict a number with a line.'],['code','line-error','Measure how wrong the line is.'],['lesson','gradient-descent','How a machine improves by itself.'],['code','gradient','Write that loop.']);
ins('coder','measuring',['code','tree','How a decision tree thinks.'],['code','boost','The method that wins on tables.']);
ins('coder','digits',['code','blank-digits','The same network, from an empty page.']);
ins('pro','minigpt',['code','blank-minigpt','Attention without looking.']);
ins('pro','evals',['code','compare','Tell skill from luck.']);
NEED.houses=['arrays','tables','gradient'];
}
/* The exercise that really matches each AI type. Types that are not listed have none. */
const CODEFOR={symbolic:'spam-rule',agentic:'agent',embodied:'build-maze',supervised:'knn',unsupervised:'kmeans','self-supervised':'bigram',rl:'build-maze',rlhf:'dpo',transfer:'lora',lora:'lora',federated:'fedavg','active-learning':'unsure','online-learning':'perceptron',dijkstra:'route',pathfinding:'route','game-search':'minimax',optimisation:'evolve',evolution:'evolve','bayes-net':'bayes',fuzzy:'fuzzy',linear:'gradient',logistic:'neuron','decision-tree':'tree','random-forest':'sklearn',boosting:'boost',xgboost:'boost',lightgbm:'boost',catboost:'boost',knn:'knn',kmeans:'kmeans','naive-bayes':'build-spam',pca:'pca',tts:'read-aloud',perceptron:'perceptron',mlp:'backprop',cnn:'edges',rnn:'rnn',lstm:'rnn',gru:'rnn',autoencoder:'pca',transformer:'build-minigpt',diffusion:'denoise',gnn:'gnn',ssm:'rnn',snn:'spiking',llm:'bigram',slm:'shrink',multimodal:'similar',nlp:'count-words','computer-vision':'digits',music:'bigram',recommender:'build-films','data-prep':'fix-scale',deployment:'kv-cache',monitoring:'drift',hardware:'shrink'};
