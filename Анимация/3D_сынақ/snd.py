import numpy as np,wave
S=48000;N=int(10.5*S);o=np.zeros(N);g=np.random.default_rng(3)
def put(t,x,v):
    i=int(t*S);x=x[:N-i];o[i:i+len(x)]+=x*v
T=lambda d:np.arange(int(d*S))/S
def bp(n,f0,f1):
    y=np.zeros(n);l=b=0;w=g.standard_normal(n);f=np.geomspace(f0,f1,n)
    for i in range(n):
        c=2*np.sin(np.pi*f[i]/S);l+=c*b;h=w[i]-l-.6*b;b+=c*h;y[i]=b
    return y
def whoosh(d,a,b):
    n=int(d*S);return bp(n,a,b)*np.sin(np.pi*np.linspace(0,1,n))**2
def boom():
    t=T(.8);return np.sin(2*np.pi*(45*t+90*(1-np.exp(-t*22))/22))*np.exp(-t*5.5)
def ping(f,d=.7):
    t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2*f*t))*np.exp(-t*7)
def tick():
    t=T(.06);return np.sin(2*np.pi*1500*t)*np.exp(-t*90)
def pop(f=380):
    t=T(.12);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*30)
t=T(10.5);o+=.05*(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*82.5*t+np.sin(t)))*np.minimum(1,t/1)*np.minimum(1,(10.5-t)/.8)
k=2.65
while k<8.4: put(k,boom()[:int(.3*S)]*np.linspace(1,0,int(.3*S)),.22);put(k+.25,g.standard_normal(1500)*np.exp(-np.arange(1500)/250),.025);k+=.5
put(0,whoosh(.8,2500,300),.25);put(.8,pop(),.3)
for x in(.8,1.18,1.56):put(x,tick(),.3)
put(1.9,whoosh(.6,400,3500),.4);put(2.65,boom(),.4)
for h,f in((4.4,523),(5.85,659),(7.45,784)):
    put(h-.45,whoosh(.6,300,2500),.25);put(h,boom(),.45);put(h,ping(f),.16);put(h,ping(f*1.5),.08)
put(6.65,whoosh(.8,300,4000),.35)
put(7.95,whoosh(.55,500,5000),.3);put(8.45,boom(),.6)
for i,f in enumerate((523,659,784,1047)):put(8.45+i*.07,ping(f,1.6),.13)
put(9.05,pop(500),.25)
o=np.tanh(o*1.1);o*=.8/abs(o).max();o[-2400:]*=np.linspace(1,0,2400)
w=wave.open('film/s.wav','wb');w.setparams((1,2,S,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
