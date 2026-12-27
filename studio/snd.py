import numpy as np,wave
R=44100
def mk(D):return np.zeros(int(R*D)+R)
def f(m):return 440*2**((m-69)/12)
def add(b,t,x,g=1):
    i=int(t*R);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
def pl(m,d=.5,k=7,h=(1,.35,.12)):
    t=np.arange(int(R*d))/R;return sum(a*np.sin(2*np.pi*f(m)*(j+1)*t) for j,a in enumerate(h))*np.exp(-t*k)*np.minimum(1,t*400)
def sq(m,d=.14,k=9):
    t=np.arange(int(R*d))/R;return np.tanh(3*np.sin(2*np.pi*f(m)*t))*np.exp(-t*k)*np.minimum(1,t*500)*np.minimum(1,(d-t)*200)
rng=np.random.default_rng(4)
def nz(d,k):
    t=np.arange(int(R*d))/R;x=rng.normal(size=len(t));return (x-np.convolve(x,np.ones(6)/6,'same'))*np.exp(-t*k)
def kick():
    t=np.arange(int(R*.22))/R;return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*14)
def sweep(a,b,d):
    t=np.arange(int(R*d))/R;return np.sin(2*np.pi*np.cumsum(a*(b/a)**(t/d))/R)*np.minimum(1,(d-t)*20)*np.minimum(1,t*60)
def pad(ms,d):
    t=np.arange(int(R*d))/R;e=np.minimum(1,t*3)*np.minimum(1,(d-t)*3);return sum(np.sin(2*np.pi*f(m)*t)+.5*np.sin(2*np.pi*f(m)*1.004*t) for m in ms)*e/len(ms)
def save(b,D,n):
    b=b[:int(R*D)];b=np.tanh(b*1.1);b*=.82/np.abs(b).max();b[-3000:]*=np.linspace(1,0,3000)
    w=wave.open(n,'wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((b*32000).astype('<i2').tobytes());w.close()
D=14.6;b=mk(D);q=.27/2
for i in range(17):add(b,.1+i*.035,pl(72+[0,2,4,7,9][i%5],.12,30),.25)
for i in range(int(2.0/.09)):add(b,.75+i*.09+rng.random()*.03,nz(.03,160),.22)
for i in range(4):add(b,.7+i*.54,pl(48,.3,12),.5)
ch=[(60,64,67,71),(57,60,64,67),(53,57,60,64),(55,59,62,67)]
t0=2.75
for n in range(int((11.85-t0)/q)):
    t=t0+n*q;c=ch[(n//8)%4];w=t>8.1
    if n%4==0:add(b,t,kick(),.8 if w or n%8==0 else .4)
    if n%4==2:add(b,t,nz(.06,60),.16 if w else .09)
    if n%8 in(0,3,6):add(b,t,pl(c[0]-24,.35,8,(1,.5,.2)),.55)
    if n%8 in((0,1,3,4,6,7) if w else (0,3,4,6)):add(b,t,pl(c[(n*3)%4]+12+(12 if w and n%3==0 else 0),.5,8),.33)
for s in range(0,4):add(b,8.1+s*1.08,pad([m for m in ch[(s+1)%4]],1.1),.18)
add(b,6.75,sweep(500,1400,.22),.35);add(b,7.0,pl(91,.7,5),.3)
for i,m in enumerate((79,83,86,91,95)):add(b,8.15+i*.09,pl(m,1.2,3.5,(1,0,.3,.1)),.25)
b[int(11.92*R):]=0;add(b,11.92,sweep(900,38,.75),.75);add(b,11.92,nz(.1,40),.5)
for i in range(17):add(b,12.7+i*.075,pl(84-i,.09,45),.3)
save(b,D,'wed.wav')
D=13;b=mk(D);q=.1625*1.0
arp=[(57,64,69,72),(53,60,65,69),(48,55,60,64),(55,62,67,71)]
def shut(t):
    add(b,t,nz(.03,120),.9);add(b,t+.07,nz(.05,70),.8);add(b,t,pl(50,.08,40),.5)
for n in range(int(D/q)):
    t=n*q;c=arp[(n//8)%4]
    if t>12.4:break
    if t<2.5: 
        if n%2==0:add(b,t,sq(c[(n//2)%4]),.13)
        continue
    if n%4==0:add(b,t,kick(),.75)
    if n%8==4:add(b,t,nz(.12,28),.3)
    if n%2:add(b,t,nz(.025,140),.13)
    add(b,t,sq(c[(n*3)%4]+(12 if n%4==3 else 0),.13),.12)
    if n%8 in(0,3,6):add(b,t,pl(c[0]-12,.3,8,(1,.6,.3)),.5)
for i in range(10):add(b,2.9+i*.12,pl(96-i*2,.05,60),.22)
add(b,4.05,pl(88,.4,8),.3)
for i in range(4):shut(5+i*1.3+.98)
for i in range(4):add(b,10.2+i*.13,nz(.06,50),.4)
add(b,12.4,pl(69,.6,6),.4);add(b,12.4,pl(76,.6,6),.3)
save(b,D,'cam.wav')
