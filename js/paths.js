'use strict';
/* Learning paths: Python from zero, an expert track, and the "Your path" page. Loaded after the other exercises. */
{const S=String.raw,N=[
/* ---------- Python basics ---------- */
{id:'hello',p:'start',b:1,l:'what-is-ai',t:'Your first program',i:'A program is a list of instructions, read from top to bottom. A name such as <code>price</code> remembers a value, and <code>print</code> shows it.',
s:['Press Run and read what appears.','Replace the 0, so that <code>total</code> is the price times the number of tickets. Times is written <code>*</code>.','Press Check my answer.'],
c:S`price = 12          # price remembers the number 12
tickets = 3

total = 0           # change this line

print("You pay", total)
`,k:['total = 0           # change this line','total = price * tickets'],h:['Use the names, not the numbers: price and tickets.','total = price * tickets'],
x:[['The total is right','assert total==36, "total is "+str(total)+", but 12 times 3 is 36"']]},
{id:'lists',p:'start',b:1,l:'nearest-neighbours',t:'Keep many values in a list',i:'AI learns from many examples, and a list holds them in order. Counting starts at 0, so <code>temps[0]</code> is the first and <code>temps[-1]</code> is the last.',
s:['Set <code>first</code> and <code>last</code> with square brackets.','Add 25 to the end with <code>temps.append(25)</code>.'],
c:S`temps = [18, 21, 24, 22]

first = 0                # TODO: the first number in temps
last = 0                 # TODO: the last one

# TODO: add 25 to the end of temps

print("first", first, "last", last)
print(len(temps), "days:", temps)
`,k:['first = 0                # TODO: the first number in temps','first = temps[0]','last = 0                 # TODO: the last one','last = temps[-1]','# TODO: add 25 to the end of temps','temps.append(25)'],h:['first = temps[0]','last = temps[-1], and then temps.append(25) on its own line.'],
x:[['first is the first number','assert first==18, "first is "+str(first)'],['last was the last one before you added 25','assert last==22, "last is "+str(last)'],['25 is at the end','assert temps==[18,21,24,22,25], "temps is "+str(temps)']]},
{id:'loops',p:'start',b:1,l:'gradient-descent',t:'Repeat with a loop',i:'A loop does the same thing for every item. Lines moved to the right belong to the loop. Training a model is one long loop.',
s:['For each number, add it to <code>total</code>. <code>total += 5</code> means add 5 to total.','Press Run. You can see the total grow.'],
c:S`steps = [4000, 7500, 6100, 9200]

total = 0
for s in steps:
    # TODO: add s to total
    print("after", s, "the total is", total)

print("This week:", total)
`,k:['# TODO: add s to total','total += s'],h:['The new line must start with the same 4 spaces as print.','total += s'],
x:[['Every number was added','assert total==26800, "total is "+str(total)+", it should be 26800"']]},
{id:'ifs',p:'start',b:1,l:'measuring',t:'Make decisions',i:'<code>if</code> runs its lines only when something is true. <code>elif</code> tries another question, and <code>else</code> catches the rest. Many AI answers end in a choice like this.',
s:['A model gives a chance from 0 to 1. Return <code>"spam"</code> when it is above 0.8.','Return <code>"not sure"</code> when it is above 0.4.','Return <code>"fine"</code> for everything else.'],
c:S`def decide(chance):
    if chance > 0.8:
        return "?"
    # TODO: elif chance is above 0.4
    return "?"

print(decide(0.95))
print(decide(0.6))
print(decide(0.1))
`,k:['        return "?"\n    # TODO: elif chance is above 0.4\n    return "?"','        return "spam"\n    elif chance > 0.4:\n        return "not sure"\n    else:\n        return "fine"'],h:['Every if, elif and else line ends with a colon.','elif chance > 0.4:   and on the next line, further in:   return "not sure"'],
x:[['0.95 is spam','assert decide(.95)=="spam", "You returned "+str(decide(.95))'],['0.6 is not sure','assert decide(.6)=="not sure", "You returned "+str(decide(.6))'],['0.1 is fine','assert decide(.1)=="fine", "You returned "+str(decide(.1))']]},
{id:'eliza',p:'start',l:'history',t:'A chatbot from 1966',i:'ELIZA seemed to understand people, yet it only matched patterns. Rebuild its trick in a few lines.',
s:['When the message contains <code>"mother"</code>, return <code>"Tell me more about your family."</code>','When it contains <code>"i feel"</code>, turn the words after it into a question.','Talk to it. How long until the trick shows?'],
c:S`def reply(message):
    text = message.lower()
    # TODO: if "mother" is in text, ask about the family
    if "i feel" in text:
        feeling = text.split("i feel")[1].strip()    # the words after "i feel"
        return ""                 # TODO: "Why do you feel ...?"
    return "Please go on."

print(reply("I feel tired today"))
print(reply("My mother called me"))
print(reply("The weather is nice"))
`,k:['    # TODO: if "mother" is in text, ask about the family','    if "mother" in text:\n        return "Tell me more about your family."','return ""                 # TODO: "Why do you feel ...?"','return "Why do you feel " + feeling + "?"'],h:['if "mother" in text: and on the next line return the sentence.','return "Why do you feel " + feeling + "?"'],
x:[['Asks about the family','assert reply("My mother called")=="Tell me more about your family.", "You returned "+str(reply("My mother called"))'],['Turns a feeling into a question','assert reply("I feel happy")=="Why do you feel happy?", "You returned "+str(reply("I feel happy"))'],['Has an answer for everything else','assert reply("Nice weather")=="Please go on.", "You returned "+str(reply("Nice weather"))']]},
{id:'arrays',p:'start',b:1,l:'regression',t:'numpy: sums on a whole list',i:'numpy does one sum on every number at once, with no loop. All the bigger builds use it.',
s:['Turn kilometres into miles: multiply all of <code>km</code> by 0.621.','Find the average size of the mistakes: subtract, take <code>np.abs</code>, then <code>.mean()</code>.'],
c:S`import numpy as np

km = np.array([5, 10, 21, 42])
print("twice as far:", km * 2)          # every number is doubled

miles = km                              # TODO: km times 0.621
print("in miles:", miles)

guess = np.array([10.0, 20.0, 30.0])
truth = np.array([12.0, 20.0, 26.0])
mistake = 0                             # TODO: the average of np.abs(guess - truth)
print("wrong by", mistake, "on average")
`,k:['miles = km                              # TODO: km times 0.621','miles = km * 0.621','mistake = 0                             # TODO: the average of np.abs(guess - truth)','mistake = np.abs(guess - truth).mean()'],h:['miles = km * 0.621. No loop needed.','np.abs(guess - truth).mean()'],
x:[['Every distance is in miles','assert abs(float(miles[3])-26.082)<1e-6 and len(miles)==4, "miles is "+str(miles)'],['The average mistake is 2','assert abs(float(mistake)-2)<1e-9, "The mistakes are 2, 0 and 4, so the average is 2. You have "+str(mistake)']]},
{id:'tables',p:'start',b:1,l:'networks',t:'numpy: tables and the @ sign',i:'Data comes as a table: one row per example, one column per measurement. <code>table @ weights</code> multiplies each column by its weight and adds up every row. That one sum is most of what a neural network does.',
s:['Read the shape: 3 homes, 2 measurements each.','Take only the first column with <code>homes[:, 0]</code>. The colon means all rows.','Price all the homes at once with <code>homes @ weights</code>, plus 50.'],
c:S`import numpy as np

#                 size  rooms
homes = np.array([[ 50, 2],
                  [ 80, 3],
                  [120, 4]])
weights = np.array([2, 10])             # 2 per square metre, 10 per room

print("shape:", homes.shape)
print("first home:", homes[0])

sizes = homes                           # TODO: only the first column
prices = np.zeros(3)                    # TODO: homes @ weights + 50

print("sizes:", sizes)
print("prices:", prices)                # the first is 50*2 + 2*10 + 50 = 170
`,k:['sizes = homes                           # TODO: only the first column','sizes = homes[:, 0]','prices = np.zeros(3)                    # TODO: homes @ weights + 50','prices = homes @ weights + 50'],h:['Rows come first, then columns: homes[:, 0]','prices = homes @ weights + 50'],
x:[['sizes is the first column','assert sizes.tolist()==[50,80,120], "sizes is "+str(sizes)'],['Every home has its price','assert prices.tolist()==[170,240,330], "prices is "+str(prices)']]},
/* ---------- everyday use ---------- */
{id:'redact',p:'more',l:'everyday',t:'Hide private details',i:'Before text goes to an AI service, strip what should stay private. Many companies run a filter like this one.',
s:['Emails are done. A word with 8 digits or more is probably a phone or card number: replace it with <code>[number]</code>.','Before the loop, replace each name in <code>names</code> with <code>[name]</code>.','Read the result. What could still give the person away?'],
c:S`def hide(text, names):
    for name in names:
        pass                      # TODO: text = text.replace(...)
    words = []
    for word in text.split():
        digits = sum(letter.isdigit() for letter in word)
        if "@" in word:
            word = "[email]"
        # TODO: elif there are 8 digits or more
        words.append(word)
    return " ".join(words)

note = "Sara Lind, sara.lind@mail.com or +442079460958, missed her 3 pm scan in the village of Oak Hill."
print(hide(note, ["Sara Lind"]))
`,k:['pass                      # TODO: text = text.replace(...)','text = text.replace(name, "[name]")','        # TODO: elif there are 8 digits or more','        elif digits >= 8:\n            word = "[number]"'],h:['elif digits >= 8: and on the next line word = "[number]"','text = text.replace(name, "[name]")'],
x:[['Long numbers are hidden','r=hide("call +442079460958 now",[])\nassert r=="call [number] now", "You returned "+r'],['Names are hidden','r=hide("Ask Omar or Lea",["Omar","Lea"])\nassert r=="Ask [name] or [name]", "You returned "+r'],['Short numbers stay','r=hide("at 3 pm on day 12",[])\nassert r=="at 3 pm on day 12", "You returned "+r']]},
/* ---------- expert track ---------- */
{id:'autograd',p:'pro',l:'networks',t:'Write an autograd engine',i:'PyTorch computes gradients for you. Here is how: every number remembers where it came from, and <code>backward</code> walks the graph in reverse.',
s:['Finish the local rule for <code>*</code>: the gradient of each input is the other input times <code>out.grad</code>.','Finish <code>relu</code>: the gradient passes only where the output is above 0.','Gradients must add up with <code>+=</code>, because one number can be used twice.'],
c:S`class Value:
    def __init__(self, data, parents=()):
        self.data, self.grad = data, 0.0
        self.parents, self.push = parents, lambda: None

    def __add__(self, other):
        out = Value(self.data + other.data, (self, other))
        def push():
            self.grad += out.grad
            other.grad += out.grad
        out.push = push
        return out

    def __mul__(self, other):
        out = Value(self.data * other.data, (self, other))
        def push():
            pass                                  # TODO: two lines
        out.push = push
        return out

    def relu(self):
        out = Value(max(0.0, self.data), (self,))
        def push():
            pass                                  # TODO: one line
        out.push = push
        return out

    def backward(self):
        order, seen = [], []
        def visit(v):
            if not any(v is s for s in seen):
                seen.append(v)
                for p in v.parents:
                    visit(p)
                order.append(v)
        visit(self)
        self.grad = 1.0
        for v in reversed(order):
            v.push()

a, b, c = Value(2.0), Value(-3.0), Value(10.0)
loss = (a * b + c).relu() * a
loss.backward()
print("loss", loss.data, " da", a.grad, " db", b.grad, " dc", c.grad)
`,k:['pass                                  # TODO: two lines','self.grad += other.data * out.grad\n            other.grad += self.data * out.grad','pass                                  # TODO: one line','self.grad += (out.data > 0) * out.grad'],h:['For out = x * y, d out/dx = y. The chain rule multiplies it by out.grad.','self.grad += (out.data > 0) * out.grad'],
x:[['Product rule','x,y=Value(3.0),Value(4.0)\nz=x*y\nz.backward()\nassert (x.grad,y.grad)==(4.0,3.0), "You got "+str((x.grad,y.grad))'],['A value used twice adds its gradients','x=Value(3.0)\nz=x*x\nz.backward()\nassert x.grad==6.0, "d(x*x)/dx at 3 is 6, you got "+str(x.grad)'],['relu blocks negatives','x,y=Value(-2.0),Value(5.0)\nz=x.relu()*y\nz.backward()\nassert x.grad==0, "You got "+str(x.grad)'],['The whole graph matches a real nudge','f=lambda a,b,c:max(0,a*b+c)*a\na,b,c=Value(2.0),Value(-3.0),Value(10.0)\nz=(a*b+c).relu()*a\nz.backward()\nn=(f(2+1e-5,-3,10)-f(2-1e-5,-3,10))/2e-5\nassert abs(a.grad-n)<1e-4 and abs(b.grad-4)<1e-9 and abs(c.grad-2)<1e-9, "Expected da near "+str(round(n,4))+", db 4, dc 2"']]},
{id:'bpe',p:'pro',l:'tokens',t:'Train a tokeniser',i:'Byte-pair encoding is the method behind most LLM tokenisers. Learn the merges, then replay them in order on new text.',
s:['In <code>merge</code>, join each neighbouring copy of <code>pair</code> into one token.','In <code>encode</code>, apply the learned merges in the order they were learned.'],
c:S`def count_pairs(tokens):
    counts = {}
    for a, b in zip(tokens, tokens[1:]):
        counts[(a, b)] = counts.get((a, b), 0) + 1
    return counts

def merge(tokens, pair):
    out, i = [], 0
    while i < len(tokens):
        # TODO: if tokens i and i + 1 are the pair, append them joined and skip 2
        out.append(tokens[i])
        i += 1
    return out

def train(text, steps):
    tokens, merges = list(text), []
    for _ in range(steps):
        counts = count_pairs(tokens)
        if not counts:
            break
        pair = max(counts, key=lambda p: (counts[p], p))     # ties are broken by the alphabet
        if counts[pair] < 2:
            break
        merges.append(pair)
        tokens = merge(tokens, pair)
    return merges

def encode(text, merges):
    tokens = list(text)
    # TODO: replay every merge, in order
    return tokens

merges = train("low lower lowest slow slower slowest", 12)
print(merges)
print(encode("slow lowest", merges))
`,k:['        # TODO: if tokens i and i + 1 are the pair, append them joined and skip 2\n        out.append(tokens[i])\n        i += 1','        if i + 1 < len(tokens) and (tokens[i], tokens[i + 1]) == pair:\n            out.append(tokens[i] + tokens[i + 1])\n            i += 2\n        else:\n            out.append(tokens[i])\n            i += 1','    # TODO: replay every merge, in order','    for pair in merges:\n        tokens = merge(tokens, pair)'],h:['Check i + 1 < len(tokens) first, then compare (tokens[i], tokens[i + 1]) with pair.','for pair in merges: tokens = merge(tokens, pair)'],
x:[['Merging joins every copy','assert merge(list("abab"),("a","b"))==["ab","ab"], "You returned "+str(merge(list("abab"),("a","b")))'],['Overlaps are read left to right','assert merge(list("aaa"),("a","a"))==["aa","a"], "You returned "+str(merge(list("aaa"),("a","a")))'],['No text is lost','m=train("low lower lowest slow",9)\nassert "".join(encode("slower low",m))=="slower low", "Joining the tokens should give the text back"'],['Encoding gets shorter','m=train("low lower lowest slow",9)\nassert len(encode("low low",m))<7, "You still have "+str(len(encode("low low",m)))+" tokens"']]},
{id:'kv-cache',p:'pro',l:'attention',t:'Add a KV cache',i:'Writing token 1,000 should not mean recomputing the 999 before it. Keep their keys and values, and compute only the new row.',
s:['Compute <code>q</code>, <code>k</code> and <code>v</code> for the new token only.','Add <code>k</code> and <code>v</code> to the cache, then attend over everything in it.','The result must equal the last row of full attention.'],
c:S`import numpy as np
rng = np.random.default_rng(0)
D = 8
Wq, Wk, Wv = [rng.normal(0, 1, (D, D)) for _ in range(3)]

def softmax(z):
    e = np.exp(z - z.max())
    return e / e.sum()

def full(X):
    """The last row of causal attention, computed from scratch."""
    Q, K, V = X @ Wq, X @ Wk, X @ Wv
    return softmax(K @ Q[-1] / np.sqrt(D)) @ V

def step(x, cache):
    """The same answer from one new token x. cache has the lists "k" and "v"."""
    # TODO: make q, k and v from x, and add k and v to the cache
    # TODO: attend over np.array(cache["k"]) and np.array(cache["v"])
    return np.zeros(D)

X = rng.normal(0, 1, (6, D))
cache = {"k": [], "v": []}
for t in range(6):
    gap = np.abs(step(X[t], cache) - full(X[:t + 1])).max()
    print("token", t, "largest difference", round(float(gap), 6))
`,k:['    # TODO: make q, k and v from x, and add k and v to the cache\n    # TODO: attend over np.array(cache["k"]) and np.array(cache["v"])\n    return np.zeros(D)','    q = x @ Wq\n    cache["k"].append(x @ Wk)\n    cache["v"].append(x @ Wv)\n    K, V = np.array(cache["k"]), np.array(cache["v"])\n    return softmax(K @ q / np.sqrt(D)) @ V'],h:['cache["k"].append(x @ Wk), and the same for v. The new token also attends to itself.','softmax(K @ q / np.sqrt(D)) @ V'],
x:[['Matches full attention at every step','c={"k":[],"v":[]}\nfor t in range(6):\n    g=np.abs(step(X[t],c)-full(X[:t+1])).max()\n    assert g<1e-9, "Token "+str(t)+" differs by "+str(g)'],['The cache holds one entry per token','c={"k":[],"v":[]}\nfor t in range(4): step(X[t],c)\nassert len(c["k"])==4 and len(c["v"])==4, "After 4 tokens the cache has "+str(len(c["k"]))+" keys"']]},
{id:'lora',p:'pro',l:'efficiency',t:'Fine-tune with LoRA',i:'Freeze the big matrix and train two thin ones. The task has moved, and you may change only 2 × 16 × 2 = 64 numbers instead of 256.',
s:['The output is <code>X @ (W + B @ A)</code>, written the cheap way: <code>X @ W + (X @ B) @ A</code>.','Fill in both gradients. <code>E</code> is the mistake, already divided by the number of examples.','<code>W</code> must not change.'],
c:S`import numpy as np
rng = np.random.default_rng(1)
D, R = 16, 2
W = rng.normal(0, 1, (D, D))                                     # the frozen base model
shift = rng.normal(0, 1, (D, R)) @ rng.normal(0, 1, (R, D)) * 0.5   # what changed
X = rng.normal(0, 1, (200, D))
Y = X @ (W + shift)

A = rng.normal(0, 0.3, (R, D))
B = np.zeros((D, R))                                             # zero, so we start exactly at W

def forward(X, A, B):
    return X @ W                        # TODO: add the LoRA part

def gradients(X, Y, A, B):
    E = (forward(X, A, B) - Y) / len(X)
    dA = np.zeros((R, D))               # TODO
    dB = np.zeros((D, R))               # TODO
    return dA, dB

print("loss at the start", round(float(((forward(X, A, B) - Y) ** 2).mean()), 3))
for i in range(800):
    dA, dB = gradients(X, Y, A, B)
    A = A - 0.1 * dA
    B = B - 0.1 * dB
print("loss at the end  ", round(float(((forward(X, A, B) - Y) ** 2).mean()), 6))
print("trained", A.size + B.size, "numbers, frozen", W.size)
`,k:['return X @ W                        # TODO: add the LoRA part','return X @ W + (X @ B) @ A','dA = np.zeros((R, D))               # TODO','dA = (X @ B).T @ E','dB = np.zeros((D, R))               # TODO','dB = X.T @ E @ A.T'],h:['Treat H = X @ B as the input of a linear layer A. Then dA = H.T @ E.','Push the error back through A first: E @ A.T. Then dB = X.T @ (E @ A.T).'],
x:[['With B at zero, nothing has changed','assert np.abs(forward(X,A,np.zeros((D,R)))-X@W).max()<1e-9, "The base model should come through untouched"'],['Both gradients match a real nudge','a,b=rng.normal(0,1,(R,D)),rng.normal(0,1,(D,R))\nL=lambda:float(((forward(X,a,b)-Y)**2).sum())/2/len(X)\ngA,gB=gradients(X,Y,a,b)\nfor m,g,i in [(a,gA,(1,3)),(b,gB,(4,1))]:\n    m[i]+=1e-4\n    u=L()\n    m[i]-=2e-4\n    d=L()\n    m[i]+=1e-4\n    assert abs((u-d)/2e-4-float(g[i]))<1e-3, "A real nudge gives "+str((u-d)/2e-4)+", your gradient says "+str(float(g[i]))'],['It learns the shift','assert float(((forward(X,A,B)-Y)**2).mean())<.01, "The loss ended at "+str(float(((forward(X,A,B)-Y)**2).mean()))']]},
{id:'speculative',p:'pro',l:'efficiency',t:'Speculative decoding',i:'A small model drafts a token and the large one accepts or rejects it. Done right, the output follows the large model exactly, only faster.',
s:['Accept the draft token with chance <code>min(1, big / small)</code>.','If it is rejected, sample from what the draft missed: <code>max(0, big - small)</code> for each token, scaled to add up to 1.'],
c:S`import random

def sample(probs):
    r = random.random()
    for i, p in enumerate(probs):
        r -= p
        if r < 0:
            return i
    return len(probs) - 1

def speculate(big, small):
    token = sample(small)               # the cheap draft
    accept = 1.0                        # TODO
    if random.random() < accept:
        return token, True
    rest = big                          # TODO: the part of big that small did not cover
    return sample(rest), False

random.seed(0)
big, small = [0.6, 0.3, 0.1], [0.3, 0.3, 0.4]
counts, accepted = [0, 0, 0], 0
for _ in range(20000):
    t, ok = speculate(big, small)
    counts[t] += 1
    accepted += ok
print("wanted", big, " got", [round(c / 20000, 2) for c in counts])
print("drafts accepted:", round(accepted / 200), "%")
`,k:['accept = 1.0                        # TODO','accept = min(1, big[token] / small[token])','rest = big                          # TODO: the part of big that small did not cover','gaps = [max(0, b - s) for b, s in zip(big, small)]\n    rest = [g / sum(gaps) for g in gaps]'],h:['accept = min(1, big[token] / small[token])','gaps = [max(0, b - s) for b, s in zip(big, small)], then divide each by sum(gaps).'],
x:[['The output follows the big model','random.seed(1)\nb,s=[.6,.3,.1],[.3,.3,.4]\nc=[0,0,0]\nfor _ in range(20000): c[speculate(b,s)[0]]+=1\nassert all(abs(k/20000-p)<.02 for k,p in zip(c,b)), "You got "+str([round(k/20000,2) for k in c])+", wanted "+str(b)'],['It accepts as often as theory says','random.seed(2)\nb,s=[.6,.3,.1],[.3,.3,.4]\nn=sum(speculate(b,s)[1] for _ in range(20000))/20000\nassert abs(n-.7)<.02, "The overlap of the two is 0.7, you accepted "+str(round(n,2))'],['A perfect draft is never rejected','assert all(speculate([.5,.5],[.5,.5])[1] for _ in range(200)), "With equal models every draft should pass"']]},
{id:'dpo',p:'pro',l:'training-llms',t:'Preference tuning with DPO',i:'Turn “people preferred A to B” into a gradient, with no separate reward model. The reference model keeps the new one from drifting.',
s:['The margin is how much more the new model favours the chosen reply than the reference does, times <code>beta</code>.','The loss is <code>-log(sigmoid(margin))</code>.','Finish the gradient of the loss with respect to <code>chosen</code>.'],
c:S`import math

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

# All four inputs are log probabilities of a whole reply
def dpo(chosen, rejected, ref_chosen, ref_rejected, beta=0.1):
    margin = 0          # TODO
    loss = 0            # TODO
    grad_chosen = 0     # TODO: d loss / d chosen
    return loss, grad_chosen

print("no preference yet:", dpo(-20, -20, -20, -20))
print("already better:   ", dpo(-10, -40, -20, -20))
print("still wrong:      ", dpo(-40, -10, -20, -20))
`,k:['margin = 0          # TODO','margin = beta * ((chosen - rejected) - (ref_chosen - ref_rejected))','loss = 0            # TODO','loss = -math.log(sigmoid(margin))','grad_chosen = 0     # TODO: d loss / d chosen','grad_chosen = -beta * (1 - sigmoid(margin))'],h:['margin = beta * ((chosen - rejected) - (ref_chosen - ref_rejected))','The derivative of -log(sigmoid(m)) is -(1 - sigmoid(m)). Then multiply by d margin / d chosen, which is beta.'],
x:[['With no preference the loss is log 2','assert abs(dpo(-20,-20,-20,-20)[0]-math.log(2))<1e-9, "You returned "+str(dpo(-20,-20,-20,-20)[0])'],['The reference counts','assert abs(dpo(-10,-20,-10,-20)[0]-math.log(2))<1e-9, "Favouring the chosen reply no more than the reference does should give log 2"'],['The gradient matches a real nudge','a=(-12.0,-15.0,-14.0,-13.0)\nn=(dpo(a[0]+1e-4,*a[1:])[0]-dpo(a[0]-1e-4,*a[1:])[0])/2e-4\ng=dpo(*a)[1]\nassert abs(n-g)<1e-6 and g<0, "A real nudge gives "+str(n)+", you returned "+str(g)']]},
{id:'calibrate',p:'pro',l:'measuring',t:'Fix an overconfident model',i:'This model says 99% and is right far less often. Measure the gap, then repair it with one number: the temperature.',
s:['Finish <code>ece</code>: for each bin, the gap between average confidence and accuracy, weighted by the share of examples in it.','In <code>best_temperature</code>, pick the T with the lowest log loss on the validation data.','Accuracy does not change. Why not?'],
c:S`import math, random
random.seed(3)

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

# (score, answer): the model's scores are three times too extreme
def make(n):
    rows = []
    for _ in range(n):
        z = random.gauss(0, 1.5)
        rows.append((3 * z, int(random.random() < sigmoid(z))))
    return rows

val, test = make(2000), make(2000)

def ece(rows, T=1.0, bins=10):
    groups = [[] for _ in range(bins)]
    for z, y in rows:
        p = sigmoid(z / T)
        sure, right = max(p, 1 - p), int((p > 0.5) == (y == 1))
        groups[min(bins - 1, int(sure * bins))].append((sure, right))
    total = 0
    for g in groups:
        if g:
            sure = sum(s for s, r in g) / len(g)
            right = sum(r for s, r in g) / len(g)
            total += 0                          # TODO
    return total

def log_loss(rows, T):
    total = 0
    for z, y in rows:
        p = min(1 - 1e-12, max(1e-12, sigmoid(z / T)))
        total -= math.log(p if y else 1 - p)
    return total / len(rows)

def best_temperature(rows):
    options = [0.5 + 0.1 * i for i in range(60)]
    return 1.0                                  # TODO

T = best_temperature(val)
print("gap before:", round(ece(test), 3))
print("temperature:", round(T, 1))
print("gap after: ", round(ece(test, T), 3))
`,k:['total += 0                          # TODO','total += abs(sure - right) * len(g) / len(rows)','return 1.0                                  # TODO','return min(options, key=lambda T: log_loss(rows, T))'],h:['total += abs(sure - right) * len(g) / len(rows)','min(options, key=lambda T: log_loss(rows, T))'],
x:[['The gap is measured','r=[(math.log(9),1)]*5+[(math.log(9),0)]*5\nassert abs(ece(r)-.4)<1e-6, "Saying 90% and being right half the time is a gap of 0.4, you have "+str(ece(r))'],['The temperature is close to the truth','t=best_temperature(val)\nassert 2.5<=t<=3.6, "The scores are about 3 times too extreme, you found "+str(t)'],['It is calibrated on new data','assert ece(test,best_temperature(val))<.05<ece(test), "Gap before "+str(ece(test))+", after "+str(ece(test,best_temperature(val)))']]},
{id:'conformal',p:'pro',l:'uncertainty',t:'Honest prediction intervals',i:'Wrap any model so that its ranges contain the truth 90% of the time, with no assumption about the shape of the noise. You need only spare data from the same source.',
s:['The scores are the absolute mistakes on the calibration data.','Take the k-th smallest, where k is <code>(n + 1) * (1 - alpha)</code> rounded up.','Run it. Coverage is an average over all inputs, not a promise for each one.'],
c:S`import math, random
random.seed(5)

def make(n):
    xs = [random.uniform(0, 10) for _ in range(n)]
    return [(x, 3 * x + random.choice([-1, 1]) * random.expovariate(0.5)) for x in xs]

model = lambda x: 2.8 * x + 1           # any model works, even a slightly wrong one

def half_width(cal, alpha=0.1):
    scores = sorted(abs(y - model(x)) for x, y in cal)
    n = len(scores)
    k = 1                               # TODO: which one to take
    return scores[min(k, n) - 1]

cal, test = make(1000), make(5000)
q = half_width(cal)
inside = sum(abs(y - model(x)) <= q for x, y in test) / len(test)
print("guess plus or minus", round(q, 2))
print("contains the truth", round(inside * 100, 1), "% of the time")
`,k:['k = 1                               # TODO: which one to take','k = math.ceil((n + 1) * (1 - alpha))'],h:['math.ceil rounds up.','k = math.ceil((n + 1) * (1 - alpha))'],
x:[['The right position','c=[(0,1+i) for i in range(1,20)]\nassert half_width(c)==18, "With 19 scores from 1 to 19, take the 18th. You took "+str(half_width(c))'],['About 90% of new cases are covered','q=half_width(cal)\nr=sum(abs(y-model(x))<=q for x,y in test)/len(test)\nassert .86<r<.94, "You cover "+str(round(r*100,1))+"%"'],['A stricter promise needs a wider range','assert half_width(cal,.01)>half_width(cal,.2), "alpha should change the width"']]}
];
for(const c of N){c.a=c.c;for(let i=0;i<c.k.length;i+=2){if(!c.a.includes(c.k[i]))throw Error(c.id+': '+c.k[i]);c.a=c.a.replace(c.k[i],()=>c.k[i+1])}delete c.k}
CH.find(c=>c.id==='average').t='Write a function';CH.find(c=>c.id==='perceptron').l='neuron';
CH.push(...N);
CPARTS[0]=['start','Python from zero','Never coded? Begin here. Ten small steps, from your first line to the numpy that the builds use.'];
CPARTS.splice(CPARTS.findIndex(p=>p[0]==='live'),0,['pro','Expert track','For people who already build models. Write the parts that real AI systems depend on.']);
const first=['hello','lists','loops','average','ifs','spam-rule','eliza','count-words','arrays','tables'],o=CPARTS.map(p=>p[0]),at=c=>first.indexOf(c.id);
CH.sort((a,b)=>o.indexOf(a.p)-o.indexOf(b.p)||(a.p==='start'?at(a)-at(b):0));
}
/* What to finish before a build */
const NEED={spam:['loops','ifs','count-words'],houses:['arrays','tables'],digits:['tables','neuron'],maze:['ifs','loops'],films:['arrays','similar'],names:['tables','backprop'],minigpt:['attention','backprop'],assistant:['count-words']};

/* Three paths. Each step: [kind, id, why] */
const PATHS=[
{id:'new',lv:1,t:'New to coding',d:'From your first line of Python to models you can explain to a friend.',s:[['code','hello','Meet Python. No experience needed.'],['lesson','what-is-ai','See what AI is, and what it is not.'],['code','loops','Repeat things, as every model does.'],['code','ifs','Make decisions.'],['code','count-words','The last tool you need for a real model.'],['build','spam','Your first trained model.'],['lesson','overfitting','Why a perfect score can be a bad sign.'],['lesson','limits','When to check what an AI tells you.'],['lesson','everyday','Use AI well at work and at school.'],['code','tables','Learn the numpy that bigger models use.'],['build','houses','Train a model that prices homes.']]},
{id:'coder',lv:2,t:'I know some Python',d:'Build the main kinds of model yourself, then learn to measure and repair them.',s:[['code','tables','Check your numpy.'],['build','houses','Gradient descent on a table.'],['code','sklearn','The library people use at work.'],['lesson','measuring','Choose the right score.'],['code','backprop','Write the learning step.'],['build','digits','A neural network that reads your handwriting.'],['build','films','Embeddings that learn taste.'],['build','maze','Learning from rewards.'],['code','fix-cheat','Find the bug in a score that is too good.'],['build','names','Your first language model.'],['build','assistant','An AI that answers from your documents.']]},
{id:'pro',lv:3,t:'I work with AI',d:'Open the black boxes. Write the pieces that frameworks hide from you.',s:[['code','autograd','How PyTorch finds gradients.'],['build','minigpt','A transformer, with its backward pass by hand.'],['code','bpe','Learn how text becomes tokens.'],['code','kv-cache','Make generation fast.'],['code','speculative','Faster again, with the same output.'],['code','lora','Adapt a model with few weights.'],['code','dpo','Learn from preferences.'],['code','calibrate','Make confidence mean something.'],['code','conformal','Ranges with a coverage guarantee.'],['lesson','production','Keep it healthy after launch.'],['code','evals','Measure prompts instead of guessing.']]}];
const BRIDGE=[['The network','h = np.maximum(0, X @ W1 + b1)\nscores = h @ W2 + b2','model = nn.Sequential(\n    nn.Linear(64, 32), nn.ReLU(),\n    nn.Linear(32, 10))\nscores = model(X)'],['The gradients','d2 = chances - truth\nd1 = (d2 @ W2.T) * (h > 0)\n# ... and one line per weight','loss = F.cross_entropy(scores, y)\noptimizer.zero_grad()\nloss.backward()'],['The step','for w, g in zip(weights, grads):\n    w -= rate * g','optimizer.step()']];
const AFTER=[['New to coding',[['The Python tutorial','Python’s own guide, for when you want more of the language.','https://docs.python.org/3/tutorial/index.html'],['Kaggle Learn','Short free courses with real datasets.','https://www.kaggle.com/learn'],['NumPy for beginners','Arrays and tables in more depth.','https://numpy.org/doc/stable/user/absolute_beginners.html']]],
['I know some Python',[['PyTorch: Learn the basics','The framework many researchers and companies use.','https://docs.pytorch.org/tutorials/beginner/basics/intro.html'],['Hugging Face LLM course','Use and fine-tune thousands of open models.','https://huggingface.co/learn/llm-course/chapter1/1'],['Practical Deep Learning, fast.ai','Build first, theory later, like this website.','https://course.fast.ai/']]],
['I work with AI',[['Stanford CS336','Build a language model from scratch, data and scaling included.','https://cs336.stanford.edu/'],['Neural Networks: Zero to Hero','Andrej Karpathy codes GPT line by line on video.','https://karpathy.ai/zero-to-hero.html'],['vLLM documentation','How large models are served quickly.','https://docs.vllm.ai/']]]];
const IDEAS=[['Sort your own messages','Export 100 of your notes or emails, label them, and retrain the spam detector on them.','build-spam'],['Predict something local','Find open data from your city, such as rent or bus delays. Beat the lazy average first.','build-houses'],['A GPT that writes like you','Swap the story for your own text, and make the model bigger in Colab.','build-minigpt'],['An assistant for your studies','Give the document assistant your lecture notes, then test it on 20 questions.','build-assistant']];
