'use strict';
/* Extra challenges: one for every lesson that had none, and the bug-fixing drills. Placed into CH next to their topic. */
{const S=String.raw,N=[
['neuron',{id:'perceptron',p:'nn',t:'Let a machine pick the rule',l:'history',i:'In 1958 the perceptron learned its own rule instead of being told one. Each time it was wrong, it shifted its weights a little.',
s:['When the guess is wrong, <code>miss</code> is 1 or -1. Shift each weight by <code>miss</code> times its input.','Shift the bias by <code>miss</code>.','Run it. The mistakes should reach 0.'],
c:S`# (hours studied, hours slept) and whether the student passed
DATA = [((1, 4), 0), ((2, 8), 0), ((3, 5), 0), ((4, 4), 0),
        ((6, 7), 1), ((7, 5), 1), ((8, 8), 1), ((5, 9), 1)]

def guess(w, b, x):
    return 1 if w[0] * x[0] + w[1] * x[1] + b > 0 else 0

def train(data, rounds=1000):
    w, b = [0, 0], 0
    for r in range(rounds):
        wrong = 0
        for x, answer in data:
            miss = answer - guess(w, b, x)
            if miss != 0:
                wrong += 1
                # TODO: shift w[0], w[1] and b
        if r % 25 == 0:
            print("round", r, "mistakes", wrong)
        if wrong == 0:
            break
    return w, b

w, b = train(DATA)
print("learned weights", w, "bias", b)
`,k:['                # TODO: shift w[0], w[1] and b','                w[0] += miss * x[0]\n                w[1] += miss * x[1]\n                b += miss'],h:['w[0] += miss * x[0]','Do the same for w[1] with x[1], then b += miss.'],
x:[['Every student is classified correctly','w,b=train(DATA)\nassert all(guess(w,b,x)==a for x,a in DATA), "Still wrong on some students"'],['It learns a different task too','D=[((0,0),0),((0,1),0),((1,0),0),((1,1),1)]\nw,b=train(D)\nassert [guess(w,b,x) for x,a in D]==[0,0,0,1], "Both must be 1 to pass here"']]}],
['knn',{id:'line-error',p:'ml',t:'Score a line',l:'regression',i:'Before a model can improve, it needs one number for how wrong it is. This one, the mean squared error, is used everywhere.',
s:['For each point, the guess is <code>w * x + b</code>.','Square each mistake and return the average.','Then change <code>w</code> and <code>b</code> by hand. How low can you go?'],
c:S`sizes  = [50, 70, 90, 110, 130]        # square metres
prices = [165, 210, 275, 310, 380]     # thousands

def error(w, b):
    total = 0
    for x, y in zip(sizes, prices):
        guess = 0          # TODO
        total += 0         # TODO: the squared mistake
    return total / len(sizes)

w, b = 2.0, 50             # change these two
print("error:", error(w, b))
for x, y in zip(sizes, prices):
    print(x, "m2  guess", w * x + b, " real", y)
`,k:['guess = 0          # TODO','guess = w * x + b','total += 0         # TODO: the squared mistake','total += (guess - y) ** 2','w, b = 2.0, 50 ','w, b = 2.65, 29.5 '],h:['guess = w * x + b','total += (guess - y) ** 2'],
x:[['The error is right','assert abs(error(2.0,50)-1830)<1e-6, "error(2, 50) should be 1830, yours is "+str(error(2.0,50))'],['Your line is good: error below 100','assert error(w,b)<100, "Your line has an error of "+str(round(error(w,b)))+". Try a steeper w with a smaller b."']]}],
['neuron',{id:'edges',p:'nn',t:'Find edges in a picture',l:'vision',i:'A filter slides over a picture and lights up where it finds its pattern. Image networks learn thousands of these.',
s:['At each spot, multiply the 3 × 3 patch by the filter and add everything up.','Run it. The picture goes from dark to light once. Where does the filter light up?'],
c:S`from lab import show

picture = [[0, 0, 0, 9, 9, 9]] * 6
FILTER = [[-1, 0, 1],
          [-1, 0, 1],
          [-1, 0, 1]]

def convolve(pic, f):
    out = []
    for r in range(len(pic) - 2):
        row = []
        for c in range(len(pic[0]) - 2):
            total = 0
            for i in range(3):
                for j in range(3):
                    total += 0      # TODO: pixel times filter number
            row.append(total)
        out.append(row)
    return out

edges = convolve(picture, FILTER)
show(picture, "picture")
show(edges, "edges found")
for row in edges:
    print(row)
`,k:['total += 0      # TODO: pixel times filter number','total += pic[r + i][c + j] * f[i][j]'],h:['The pixel under the filter is pic[r + i][c + j].','total += pic[r + i][c + j] * f[i][j]'],
x:[['Lights up on the edge only','assert convolve(picture,FILTER)[0]==[0,27,27,0], "The first row should be [0, 27, 27, 0], yours is "+str(convolve(picture,FILTER)[0])'],['Works with any filter','assert convolve([[1,2,3],[4,5,6],[7,8,9]],[[0,0,0],[0,1,0],[0,0,0]])==[[5]], "This filter should copy the centre, 5"']]}],
['digits',{id:'denoise',p:'nn',t:'Take the noise out',l:'image-generation',i:'Image generators are trained to guess the noise in a picture. Know the noise and you can work back to the picture.',
s:['Finish <code>add_noise</code>: mix the picture and the noise with the two given amounts.','Finish <code>remove_noise</code>: turn the same formula around to get the picture back.'],
c:S`import math, random
from lab import show

random.seed(4)
picture = [[1 if (r - 3.5) ** 2 + (c - 3.5) ** 2 < 9 else 0 for c in range(8)] for r in range(8)]
noise = [[random.gauss(0, 1) for c in range(8)] for r in range(8)]

def add_noise(pic, noise, keep):
    a, b = math.sqrt(keep), math.sqrt(1 - keep)
    # each new pixel is a * picture + b * noise
    return [[0 for c in range(8)] for r in range(8)]      # TODO

def remove_noise(noisy, noise, keep):
    a, b = math.sqrt(keep), math.sqrt(1 - keep)
    # turn the formula around
    return [[0 for c in range(8)] for r in range(8)]      # TODO

noisy = add_noise(picture, noise, 0.2)
show(picture, "picture")
show(noisy, "only 20% kept")
show(remove_noise(noisy, noise, 0.2), "noise removed")
`,k:['# each new pixel is a * picture + b * noise\n    return [[0 for','# each new pixel is a * picture + b * noise\n    return [[a * pic[r][c] + b * noise[r][c] for','# turn the formula around\n    return [[0 for','# turn the formula around\n    return [[(noisy[r][c] - b * noise[r][c]) / a for','      # TODO','','      # TODO',''],h:['a * pic[r][c] + b * noise[r][c]','Take away b * noise[r][c], then divide by a.'],
x:[['The noise is mixed in','n=add_noise(picture,noise,.36)\nassert abs(n[3][3]-(.6*picture[3][3]+.8*noise[3][3]))<1e-9, "With keep = 0.36, a is 0.6 and b is 0.8"'],['The picture comes back','n=add_noise(picture,noise,.2)\nr=remove_noise(n,noise,.2)\nassert all(abs(r[i][j]-picture[i][j])<1e-9 for i in range(8) for j in range(8)) and n[3][3]!=0, "It should match the original picture"']]}],
['denoise',{id:'read-aloud',p:'nn',t:'Prepare text for a voice',l:'text-to-speech',i:'Before a computer can speak, it turns every symbol into a word and every word into sounds.',
s:['Finish <code>clean</code>: if a word is in <code>SHORT</code>, use the full form instead.','Finish <code>sounds</code>: add the sounds of each word from <code>SOUNDS</code>. If a word is missing, add its letters one by one.'],
c:S`SHORT = {"dr.": "doctor", "3": "three", "km": "kilometres"}
SOUNDS = {"doctor": ["d", "o", "k", "t", "er"], "ran": ["r", "a", "n"],
          "three": ["th", "r", "ee"], "ship": ["sh", "i", "p"],
          "kilometres": ["k", "i", "l", "o", "m", "ee", "t", "er", "z"]}

def clean(text):
    words = []
    for word in text.lower().split():
        # TODO: swap the word if it is in SHORT
        words.append(word)
    return words

def sounds(words):
    out = []
    for word in words:
        pass             # TODO: add the sounds, or the letters
    return out

words = clean("Dr. Kim ran 3 km")
print(words)
print(sounds(words))
`,k:['        # TODO: swap the word if it is in SHORT','        if word in SHORT:\n            word = SHORT[word]','        pass             # TODO: add the sounds, or the letters','        if word in SOUNDS:\n            out += SOUNDS[word]\n        else:\n            out += list(word)'],h:['if word in SHORT: and on the next line word = SHORT[word]','out += SOUNDS[word] adds a whole list. list("kim") gives ["k", "i", "m"].'],
x:[['Symbols become words','assert clean("Dr. Kim ran 3 km")==["doctor","kim","ran","three","kilometres"], "You returned "+str(clean("Dr. Kim ran 3 km"))'],['Known words use their sounds','assert sounds(["ship"])==["sh","i","p"], "ship gave "+str(sounds(["ship"]))'],['Unknown words use their letters','assert sounds(["ran","kim"])==["r","a","n","k","i","m"], "You returned "+str(sounds(["ran","kim"]))']]}],
['bigram',{id:'similar',p:'llm',t:'Words with similar meaning',l:'embeddings',i:'Each word is a point in space. The angle between two words tells you how alike they are.',
s:['Finish <code>similarity</code>: the dot product divided by both lengths.','Finish <code>nearest</code>: the most similar word that is not in <code>skip</code>.','Run it to see king - man + woman.'],
c:S`import math

# invented meanings: royal, male, female, food
WORDS = {"king": [9, 8, 1, 0], "queen": [9, 1, 8, 0], "man": [1, 9, 1, 0], "woman": [1, 1, 9, 0],
         "prince": [7, 8, 1, 0], "apple": [0, 0, 1, 9], "bread": [0, 1, 0, 8]}

def length(a):
    return math.sqrt(sum(x * x for x in a))

def similarity(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return 0         # TODO: dot divided by both lengths

def nearest(point, skip):
    best = None
    for word in WORDS:
        if word in skip:
            continue
        # TODO: keep word as best if it is more similar to point than best is
    return best

print("king and queen:", round(similarity(WORDS["king"], WORDS["queen"]), 2))
print("king and apple:", round(similarity(WORDS["king"], WORDS["apple"]), 2))
point = [k - m + w for k, m, w in zip(WORDS["king"], WORDS["man"], WORDS["woman"])]
print("king - man + woman =", nearest(point, ["king", "man", "woman"]))
`,k:['return 0         # TODO: dot divided by both lengths','return dot / (length(a) * length(b))','        # TODO: keep word as best if it is more similar to point than best is','        if best is None or similarity(point, WORDS[word]) > similarity(point, WORDS[best]):\n            best = word'],h:['dot / (length(a) * length(b))','if best is None or similarity(point, WORDS[word]) > similarity(point, WORDS[best]): best = word'],
x:[['Same direction gives 1','assert abs(similarity([1,2],[2,4])-1)<1e-9, "You returned "+str(similarity([1,2],[2,4]))'],['Nothing in common gives 0','assert similarity([1,0],[0,5])==0 and similarity([1,0],[1,0])==1, "Right angles should give 0"'],['Finds the closest word','assert nearest(WORDS["apple"],["apple"])=="bread" and nearest(WORDS["king"],["king"])=="prince", "apple should be near bread, king near prince"']]}],
['attention',{id:'shrink',p:'llm',t:'Shrink a model 4 times',l:'efficiency',i:'A weight normally takes 32 bits. Stored as a whole number from -127 to 127 it takes 8, and the model barely notices.',
s:['<code>shrink</code>: the scale is the largest weight (ignoring its sign) divided by 127. Divide each weight by the scale and round.','<code>restore</code>: multiply back.'],
c:S`weights = [0.82, -1.27, 0.03, 0.5, -0.41, 1.1, -0.09, 0.66]

def shrink(weights):
    scale = 1            # TODO: largest absolute weight / 127
    small = weights      # TODO: each weight divided by scale, rounded
    return small, scale

def restore(small, scale):
    return small         # TODO: multiply each number by scale

small, scale = shrink(weights)
back = restore(small, scale)
print("stored:  ", small)
print("restored:", [round(b, 3) for b in back])
print("largest mistake:", max(abs(a - b) for a, b in zip(weights, back)))
`,k:['scale = 1            # TODO: largest absolute weight / 127','scale = max(abs(w) for w in weights) / 127','small = weights      # TODO: each weight divided by scale, rounded','small = [round(w / scale) for w in weights]','return small         # TODO: multiply each number by scale','return [s * scale for s in small]'],h:['max(abs(w) for w in weights) / 127','[round(w / scale) for w in weights]'],
x:[['Only whole numbers from -127 to 127','s,k=shrink([2.0,-1.0,0.5])\nassert s==[127,-64,32] or s==[127,-63,32], "You stored "+str(s)'],['Restoring gets close','s,k=shrink([2.0,-1.0,0.5])\nr=restore(s,k)\nassert max(abs(a-b) for a,b in zip([2.0,-1.0,0.5],r))<=k/2+1e-9 and k<1, "You restored "+str(r)']]}],
['shrink',{id:'bandit',p:'more',t:'Which button pays best?',l:'reinforcement',i:'Three machines with secret chances to pay. Spend your tries finding the best one, and using it. Websites test designs the same way.',
s:['One time in ten, try a random machine. Otherwise use the one with the best average so far.','After each try, move that machine\'s average towards the result.'],
c:S`import random
SECRET = [0.2, 0.5, 0.75]          # the player cannot see this

def play(rounds=2000, explore=0.1, seed=0):
    random.seed(seed)
    average, tries, won = [0, 0, 0], [0, 0, 0], 0
    for _ in range(rounds):
        m = 0        # TODO: random.randint(0, 2) with chance explore, else the best average
        pay = 1 if random.random() < SECRET[m] else 0
        tries[m] += 1
        won += pay
        # TODO: average[m] += (pay - average[m]) / tries[m]
    return average, tries, won

average, tries, won = play()
print("averages:", [round(a, 2) for a in average])
print("tries:   ", tries)
print("won", won, "of 2000. Pure luck would win about 970.")
`,k:['m = 0        # TODO: random.randint(0, 2) with chance explore, else the best average','m = random.randint(0, 2) if random.random() < explore else average.index(max(average))','# TODO: average[m] += (pay','average[m] += (pay'],h:['if random.random() < explore: m = random.randint(0, 2)','else: m = average.index(max(average))'],
x:[['Finds the best machine','a,t,w=play(seed=3)\nassert t[2]>t[0]+t[1], "Tries were "+str(t)'],['Learns what it pays','a,t,w=play(seed=3)\nassert abs(a[2]-.75)<.08, "Its average should be near 0.75, yours is "+str(a[2])'],['Wins far more than luck','assert play(seed=5)[2]>1250, "You won "+str(play(seed=5)[2])']]}],
['bandit',{id:'route',p:'more',t:'Find the shortest route',l:'search-planning',i:'Search needs no training at all. Explore the nearest places first and the first route to arrive is the shortest.',
s:['Take the oldest route from the queue.','For each neighbour not seen yet, add a longer route to the queue.'],
c:S`ROADS = {"Home": ["School", "Market"], "School": ["Home", "Park"], "Market": ["Home", "Bank", "Park"],
         "Park": ["School", "Market", "Museum"], "Bank": ["Market", "Station"],
         "Museum": ["Park", "Station"], "Station": ["Bank", "Museum"]}

def shortest(start, goal):
    queue = [[start]]
    seen = {start}
    while queue:
        route = queue.pop(0)
        place = route[-1]
        if place == goal:
            return route
        for nxt in ROADS[place]:
            pass        # TODO: if nxt is not seen, remember it and add route + [nxt] to the queue
    return None

print(shortest("Home", "Station"))
print(shortest("School", "Bank"))
`,k:['pass        # TODO: if nxt is not seen, remember it and add route + [nxt] to the queue','if nxt not in seen:\n                seen.add(nxt)\n                queue.append(route + [nxt])'],h:['if nxt not in seen: then seen.add(nxt)','queue.append(route + [nxt])'],
x:[['Finds the shortest route','assert shortest("Home","Station")==["Home","Market","Bank","Station"], "You returned "+str(shortest("Home","Station"))'],['Already there','assert shortest("Park","Park")==["Park"], "The route should be just Park"']]}],
['route',{id:'bayes',p:'more',t:'What does a positive test mean?',l:'uncertainty',i:'A good test for a rare illness still gives mostly false alarms. Bayes\' rule shows how much to believe it.',
s:['<code>ill_and_positive</code>: share of people who are ill and test positive.','<code>well_and_positive</code>: share who are healthy but test positive anyway.','The answer is the first divided by both together.'],
c:S`def chance_ill(rare, finds, false_alarm):
    """rare: share of people who are ill. finds: share of ill people the test finds.
    false_alarm: share of healthy people it gets wrong."""
    ill_and_positive = 0      # TODO
    well_and_positive = 0     # TODO
    return 0                  # TODO

first = chance_ill(0.01, 0.9, 0.05)
print("after one positive test:", round(first * 100, 1), "%")
second = chance_ill(first, 0.9, 0.05)
print("after a second one:     ", round(second * 100, 1), "%")
`,k:['ill_and_positive = 0      # TODO','ill_and_positive = rare * finds','well_and_positive = 0     # TODO','well_and_positive = (1 - rare) * false_alarm','return 0                  # TODO','return ill_and_positive / (ill_and_positive + well_and_positive)'],h:['rare * finds, and (1 - rare) * false_alarm','ill_and_positive / (ill_and_positive + well_and_positive)'],
x:[['One positive test: about 15%','assert abs(chance_ill(.01,.9,.05)-.1538)<.001, "You returned "+str(chance_ill(.01,.9,.05))'],['A test with no false alarms is certain','assert chance_ill(.01,.9,0)==1, "Without false alarms a positive means ill"']]}],
['bayes',{id:'fair',p:'more',t:'Check a model for unfairness',l:'fairness',i:'A loan model can look accurate and still treat groups differently. Measure it before anyone is harmed.',
s:['<code>rates</code>: for each group, the share of people who were approved.','<code>is_fair</code>: the lowest rate must be at least 80% of the highest, a common rule of thumb.'],
c:S`# (group, approved by the model)
LOANS = [("A", 1), ("A", 1), ("A", 1), ("A", 0), ("A", 1),
         ("B", 1), ("B", 0), ("B", 0), ("B", 1), ("B", 0)]

def rates(loans):
    out = {}
    for group in sorted(set(g for g, ok in loans)):
        results = [ok for g, ok in loans if g == group]
        out[group] = 0        # TODO: the share that is 1
    return out

def is_fair(loans):
    r = rates(loans).values()
    return True               # TODO: lowest >= 0.8 * highest

print(rates(LOANS))
print("fair:", is_fair(LOANS))
`,k:['out[group] = 0        # TODO: the share that is 1','out[group] = sum(results) / len(results)','return True               # TODO: lowest >= 0.8 * highest','return min(r) >= 0.8 * max(r)'],h:['sum(results) / len(results)','min(r) >= 0.8 * max(r)'],
x:[['Approval rates are right','assert rates(LOANS)=={"A":.8,"B":.4}, "You returned "+str(rates(LOANS))'],['This model is flagged','assert is_fair(LOANS)==False, "0.4 is only half of 0.8"'],['Equal treatment passes','assert is_fair([("A",1),("A",0),("B",1),("B",0)])==True, "Both groups get 0.5"']]}],
['fair',{id:'unsure',p:'more',t:'Teach a model to say “not sure”',l:'limits',i:'A model always gives an answer, even when it is guessing. Let it pass the hard cases to a person.',
s:['<code>decide</code>: return the top label if its chance is at least <code>sure</code>, otherwise <code>"ask a person"</code>.','Run it. How do the mistakes change as it gets more careful?'],
c:S`# what the model said, and the truth
CASES = [({"cat": 0.98, "dog": 0.02}, "cat"), ({"cat": 0.55, "dog": 0.45}, "dog"),
         ({"cat": 0.10, "dog": 0.90}, "dog"), ({"cat": 0.60, "dog": 0.40}, "dog"),
         ({"cat": 0.85, "dog": 0.15}, "cat"), ({"cat": 0.48, "dog": 0.52}, "cat")]

def decide(chances, sure=0.8):
    top = max(chances, key=chances.get)
    return top       # TODO: only when it is sure enough

for sure in [0.5, 0.7, 0.95]:
    answers = [(decide(c, sure), truth) for c, truth in CASES]
    asked = sum(1 for a, t in answers if a == "ask a person")
    wrong = sum(1 for a, t in answers if a != t and a != "ask a person")
    print("sure", sure, " wrong:", wrong, " passed to a person:", asked)
`,k:['return top       # TODO: only when it is sure enough','return top if chances[top] >= sure else "ask a person"'],h:['chances[top] is how sure the model is.','return top if chances[top] >= sure else "ask a person"'],
x:[['Answers when sure','assert decide({"cat":.9,"dog":.1})=="cat", "0.9 is above 0.8"'],['Passes on a close call','assert decide({"cat":.55,"dog":.45})=="ask a person", "0.55 is below 0.8"'],['The limit itself counts as sure','assert decide({"a":.8,"b":.2},.8)=="a", "Use >="']]}],
['unsure',{id:'drift',p:'more',t:'Catch a model going stale',l:'production',i:'The world changes and a model quietly gets worse. Compare today\'s data with the training data and raise an alarm.',
s:['Work out how far the new average is from the old one, measured in <b>spreads</b> of the training data.','Raise the alarm when it is more than <code>limit</code> spreads away, in either direction.'],
c:S`def mean(v):
    return sum(v) / len(v)

def spread(v):
    m = mean(v)
    return (sum((x - m) ** 2 for x in v) / len(v)) ** 0.5

def drifted(training, today, limit=1.0):
    distance = 0       # TODO: abs(new average - old average) / spread of training
    return distance > limit

ages_then = [22, 25, 31, 28, 35, 40, 27, 33]
print("normal day:    ", drifted(ages_then, [24, 30, 36, 29]))
print("school holiday:", drifted(ages_then, [15, 16, 14, 17]))
`,k:['distance = 0       # TODO: abs(new average - old average) / spread of training','distance = abs(mean(today) - mean(training)) / spread(training)'],h:['mean(today) - mean(training), then abs() to ignore the sign.','Divide by spread(training).'],
x:[['Quiet on a normal day','assert drifted(ages_then,[24,30,36,29])==False, "These ages look like the training data"'],['Alarm when people get younger','assert drifted(ages_then,[15,16,14,17])==True, "These are far below the training ages"'],['Alarm in the other direction too','assert drifted(ages_then,[60,65,70])==True, "Older counts as drift too. Use abs()"']]}],

['drift',{id:'fix-uphill',p:'fix',t:'The error keeps growing',l:'gradient-descent',i:'This model should learn y = 4x. Instead, its error explodes. One character is wrong.',
s:['Run it and watch the error.','Find the bug and fix it.'],
c:S`xs, ys = [1, 2, 3], [4, 8, 12]

def train(steps=50, rate=0.05):
    w = 0.0
    for step in range(steps):
        gradient = sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)
        w = w + rate * gradient
        if step % 10 == 0:
            print("step", step, "w =", round(w, 2))
    return w

print("learned w =", train(), " should be 4")
`,k:['w = w + rate','w = w - rate'],h:['The gradient points uphill, towards more error. Which way should w go?'],
x:[['Learns w = 4','assert abs(train()-4)<.01, "You got "+str(train())']]}],
['fix-uphill',{id:'fix-cheat',p:'fix',t:'Too good to be true',l:'overfitting',i:'This model scores 100% and then fails in real life. The exam is broken, not the model.',
s:['The model copies the answer of the nearest example. Why does it always score 100%?','Make the score use only examples the model has not stored.'],
c:S`import random
random.seed(2)
# a noisy rule: 1 when x is above 5, but one answer in five is wrong
data = []
for _ in range(200):
    x = random.random() * 10
    y = 1 if x > 5 else 0
    data.append((x, 1 - y if random.random() < 0.2 else y))

train, test = data[:150], data[150:]

def predict(x):
    return min(train, key=lambda p: abs(p[0] - x))[1]

def score():
    return sum(predict(x) == y for x, y in train) / len(train)

print("score:", score())
`,k:['for x, y in train) / len(train)','for x, y in test) / len(test)'],h:['Every training example is its own nearest neighbour, so it is always right.','Look at what score() loops over.'],
x:[['Scored on unseen data','assert abs(score()-sum(predict(x)==y for x,y in test)/len(test))<1e-9, "Score on the test examples"'],['The honest score is lower than 100%','assert score()<.95, "You still have "+str(score())']]}],
['fix-cheat',{id:'fix-shuffle',p:'fix',t:'It learns nothing',l:'measuring',i:'The data is clean and the method is right, yet the model is no better than a coin. Something happened to the answers.',
s:['Run it. The score should be close to 1.','The examples are shuffled before training. What goes wrong?'],
c:S`import random

def make():
    xs = [i / 100 for i in range(200)]
    ys = [1 if x > 1 else 0 for x in xs]
    return xs, ys

def shuffle_data(xs, ys):
    random.seed(1)
    random.shuffle(xs)
    random.shuffle(ys)
    return xs, ys

def score():
    xs, ys = shuffle_data(*make())
    ones = [x for x, y in zip(xs, ys) if y == 1]
    zeros = [x for x, y in zip(xs, ys) if y == 0]
    middle = (sum(ones) / len(ones) + sum(zeros) / len(zeros)) / 2
    return sum((x > middle) == (y == 1) for x, y in zip(xs, ys)) / len(xs)

print("score:", score())
`,k:['    random.shuffle(xs)\n    random.shuffle(ys)\n    return xs, ys','    pairs = list(zip(xs, ys))\n    random.shuffle(pairs)\n    return [x for x, y in pairs], [y for x, y in pairs]'],h:['Two separate shuffles give every example somebody else\'s answer.','Shuffle pairs: pairs = list(zip(xs, ys)), then take them apart again.'],
x:[['Each example keeps its own answer','a,b=shuffle_data([1,2,3,4,5,6],[10,20,30,40,50,60])\nassert all(y==x*10 for x,y in zip(a,b)), "You have "+str(list(zip(a,b)))'],['The order still changes','a,b=shuffle_data(list(range(30)),list(range(30)))\nassert list(a)!=list(range(30)), "Keep shuffling, but shuffle pairs"'],['The model learns again','assert score()>.95, "The score is "+str(score())']]}],
['fix-shuffle',{id:'fix-overflow',p:'fix',t:'Softmax crashes on big scores',l:'next-word',i:'It works in testing and crashes in production, when a score reaches 1,000. A classic bug in real language models.',
s:['Run it. The second line crashes.','Subtract the largest score from every score first. The chances stay exactly the same.'],
c:S`import math

def softmax(scores):
    powers = [math.exp(s) for s in scores]
    total = sum(powers)
    return [p / total for p in powers]

print(softmax([1, 2, 3]))
print(softmax([1000, 1001, 1002]))
`,k:['powers = [math.exp(s) for s in scores]','top = max(scores)\n    powers = [math.exp(s - top) for s in scores]'],h:['e to the power 1000 is too big for any computer number. e to the power 0 is 1.','math.exp(s - max(scores))'],
x:[['Small scores give the same chances','assert [round(p,3) for p in softmax([1,2,3])]==[.09,.245,.665], "You returned "+str(softmax([1,2,3]))'],['Huge scores work','assert [round(p,3) for p in softmax([1000,1001,1002])]==[.09,.245,.665], "You returned "+str(softmax([1000,1001,1002]))']]}],
['fix-overflow',{id:'fix-future',p:'fix',t:'A language model that cheats',l:'attention',i:'This attention lets each word see the words after it. It trains beautifully, then writes nonsense, because the future is not there when it writes.',
s:['Each row shows how much one word looks at the others.','Words later than position <code>i</code> must get a weight of 0, and each row must still add up to 1.'],
c:S`import math

def attention(scores):
    rows = []
    for i, row in enumerate(scores):
        powers = [math.exp(s) for j, s in enumerate(row)]
        total = sum(powers)
        rows.append([p / total for p in powers])
    return rows

for row in attention([[1, 2, 3], [2, 1, 0], [0, 1, 2]]):
    print([round(w, 2) for w in row])
`,k:['math.exp(s) for j','math.exp(s) if j <= i else 0 for j'],h:['Word i may look at positions j up to and including i.','math.exp(s) if j <= i else 0'],
x:[['The future is hidden','a=attention([[1,2,3],[2,1,0],[0,1,2]])\nassert a[0][1]==0 and a[0][2]==0 and a[1][2]==0, "Row 0 may only look at word 0"'],['Rows still add up to 1','a=attention([[1,2,3],[2,1,0],[0,1,2]])\nassert all(abs(sum(r)-1)<1e-9 for r in a), "Set the future to 0 before dividing by the total"'],['The last word sees everything','assert min(attention([[0,0],[0,0]])[1])==.5, "The last row should be 0.5 and 0.5"']]}]
];
for(const[after,c]of N){c.a=c.c;for(let i=0;i<c.k.length;i+=2){if(!c.a.includes(c.k[i]))throw Error(c.id+': '+c.k[i]);c.a=c.a.replace(c.k[i],()=>c.k[i+1])}delete c.k;CH.splice(CH.findIndex(x=>x.id===after)+1,0,c)}
CPARTS.splice(4,0,['more','Beyond training','Trial and error, search, chance, fairness, and keeping a model healthy.'],['fix','Fix the broken model','Most real AI work is finding out why a model misbehaves. Five classic bugs to hunt.']);
const o=CPARTS.map(p=>p[0]);CH.sort((a,b)=>o.indexOf(a.p)-o.indexOf(b.p));
}
