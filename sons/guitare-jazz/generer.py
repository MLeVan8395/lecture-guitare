# Guitare jazz clean v3 : synthese modale (somme des harmoniques reelles d'une corde), chaine 100 % lineaire
import numpy as np, scipy.signal as sg, subprocess, wave
FS=44100; OPEN=[40,45,50,55,59,64]; rng=np.random.default_rng(7)
def string_for(m):
    c=[(abs(m-o-5),i) for i,o in enumerate(OPEN) if 0<=m-o<=14]; return min(c)[1] if c else (0 if m<40 else 5)
def note(m,v,d):
    s=string_for(m);fret=max(0,m-OPEN[s]);f0=440*2**((m-69)/12)*2**(rng.normal(0,.8)/1200)
    n=int((d+.45)*FS);t=np.arange(n)/FS;L=2**(-fret/12)            # longueur vibrante
    pk=min(.45,(.26+rng.normal(0,.012))/L);pu=min(.48,.235/L)       # pouce pres du manche ; micro manche fixe
    B=[9e-5,6e-5,4e-5,7e-5,3e-5,2e-5][s]/L**2                       # inharmonicite
    gl=1+(2**(5*v/1200)-1)*np.exp(-t/.07)                           # la corde tiree est un rien plus haute au depart
    ph=2*np.pi*np.cumsum(gl)/FS;y=np.zeros(n);w=.010+.004*(1-v)
    for k in range(1,41):
        fk=f0*k*np.sqrt(1+B*k*k)
        if fk>6500:break
        a=abs(np.sin(np.pi*k*pk))*(.25+.75*abs(np.sin(np.pi*k*pu)))/k*np.exp(-(k*w/L*2.2)**2)*np.exp(-fk/(850+450*v))
        a*=1+rng.normal(0,.06);T=1/(.17+.00055*fk+1.6e-7*fk*fk)*(1.15 if s<3 else 1)   # t60/6.9 selon la frequence
        T*=.62;att=.004+.005/np.sqrt(k)
        rise=1-np.exp(-(t/att)**2)
        e=.72*np.exp(-t/(T*.55));e2=.28*np.exp(-t/(T*1.5))          # deux plans de vibration : chute rapide puis tenue
        p=rng.uniform(-.3,.3)
        y+=a*rise*(e*np.sin(ph*fk+p)+e2*np.sin(ph*fk*(1+rng.normal(0,1.2e-4))+p))
    th=rng.standard_normal(n)*np.exp(-t/.012)*(1-np.exp(-t/.003));b,a_=sg.butter(2,[90/(FS/2),500/(FS/2)],'band')
    y+=.05*v*sg.lfilter(b,a_,th)                                    # contact du pouce, tres discret
    i=int(d*FS);r=np.ones(n);r[i:]=np.exp(-np.arange(n-i)/FS/.07);r[-400:]*=np.linspace(1,0,400)
    return y*r*v*(1.25-.01*(m-40))
def pk(x,f,q,g):
    A=10**(g/40);w=2*np.pi*f/FS;al=np.sin(w)/(2*q);c=np.cos(w);return sg.lfilter([1+al*A,-2*c,1-al*A],[1+al/A,-2*c,1-al/A],x)
def mix(N,tot):
    x=np.zeros(int(tot*FS)+FS)
    for t,m,v,d in N:
        y=note(m,v,d);i=max(0,int(t*FS));x[i:i+len(y)]+=y[:len(x)-i]
    x=x[:int(tot*FS)];b,a=sg.butter(2,65/(FS/2),'high');x=sg.lfilter(b,a,x)
    x=pk(x,115,.9,1.5);x=pk(x,330,.9,-2.5);x=pk(x,210,2.5,1.2);x=pk(x,2600,.8,-3)   # corps ; on degage le bas-medium
    n=int(.35*FS);t=np.arange(n)/FS;ir=rng.standard_normal(n)*np.exp(-t/.09);b,a=sg.butter(1,2500/(FS/2));ir=sg.lfilter(b,a,ir);ir[:int(.008*FS)]=0;ir/=np.sqrt((ir**2).sum())
    return x+.06*sg.fftconvolve(x,ir)[:len(x)]
if __name__=='__main__':
    # une note tous les 2 demi-tons, du Mi grave (40) a la case 24 du Mi aigu (88) ; meme gain pour toutes
    import os
    d=os.path.dirname(os.path.abspath(__file__));R={}
    for m in range(40,89,2):
        x=mix([(0,m,.6,4.2)],4.6);f=int(.35*FS);x[-f:]*=np.cos(np.linspace(0,np.pi/2,f))**2;R[m]=x
    g=.7/max(np.abs(x).max() for x in R.values())
    for m,x in R.items():
        with wave.open('/tmp/n.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(FS);w.writeframes((x*g*32767).astype(np.int16).tobytes())
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/n.wav','-b:a','80k',f'{d}/{m}.mp3'],check=True)
