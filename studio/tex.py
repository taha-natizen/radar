import numpy as np
from skimage import data,transform,filters,color
from PIL import Image
src=data.chelsea()/255.
def orange(a,s=1.0):
    g=a.mean(2,keepdims=True);c=g+(a-g)*1.05
    return np.clip(c*np.array([1.24,1.05,.78])*s+np.array([.03,.0,-.01]),0,1)
# straight midline: warp left half, then mirror
S=320
# target coords (half): X 0..1 from midline outwards, Y 0..1 ; source points
src_pts=np.array([[262,0],[264,60],[262,116],[258,180],[256,228],[256,252],[254,276],[254,299],  [171,0],[171,60],[171,116],[176,180],[196,228],[200,252],[204,276],[204,299],  [60,0],[52,60],[46,116],[62,180],[110,228],[140,252],[150,276],[160,299]],float)
ty=np.array([0,60,116,180,228,252,276,299])/299.
dst=np.array([[x,y] for x in(0,.41,1) for y in ty])*[S/2,S]
t=transform.PiecewiseAffineTransform();t.estimate(dst,src_pts)
half=transform.warp(src,t,output_shape=(S,S//2),mode='edge',order=1)
face=np.concatenate([half[:,::-1],half],1);face=orange(face)
yy,xx=np.mgrid[0:S,0:S];X=(xx-S/2+.5)/(S/2);Y=yy/S
# lighten muzzle/chin, brown nose
m=np.exp(-((np.abs(X)-.15)**2/.03+(Y-.86)**2/.009));face=face*(1-.35*m[...,None])+np.array([.95,.80,.62])*.35*m[...,None]
def smooth(e0,e1,v):
    v=np.clip((v-e0)/(e1-e0),0,1);return v*v*(3-2*v)
def lay(f,c,a):
    return f*(1-a[...,None])+np.array(c)*a[...,None]
mz=np.exp(-((np.abs(X)-.13)**2/.016+(Y-.875)**2/.0045));face=lay(face,[.97,.86,.70],mz*.75)
face=lay(face,[.97,.86,.70],np.exp(-(X**2/.012+(Y-.62)**2/.03))*.35)
nw=.135*(1-(Y-.755)/.075);nose=smooth(0,.03,nw-np.abs(X))*smooth(.745,.76,Y)*smooth(.835,.82,Y);face=lay(face,[.86,.36,.34],nose)
ln=smooth(.018,.006,np.abs(X))*smooth(.82,.83,Y)*smooth(.875,.868,Y);face=lay(face,[.25,.11,.07],ln*.9)
my=.872+.030*np.sin(np.clip(np.abs(X)/.2,0,1)*np.pi);ln=smooth(.016,.006,np.abs(Y-my))*smooth(.22,.19,np.abs(X));face=lay(face,[.25,.11,.07],ln*.85)
def eyes(f,open_=1.):
    f=f.copy()
    for s in(-1,1):
        cx,cy=s*.41,116/299.;dx=(X-cx)*S/2;dy=(Y-cy)*S
        ry=27*open_;d=np.sqrt((dx/23)**2+(dy/ry)**2)
        lid=smooth(1.24,1.0,d)[...,None];f=f*(1-lid*.72)+np.array([.10,.05,.03])*lid*.72
        ins=smooth(1.02,.9,d)[...,None]
        q=np.sqrt((dx/21)**2+((dy-9)/24)**2);iris=np.array([.20,.115,.055])*np.clip(q,0,1)[...,None]**3+np.array([.014,.012,.014])
        f=f*(1-ins)+iris*ins
        if open_>.5:
            for hx,hy,r,a in((-6.5,-10,5.2,.95),(6.5,11,3,.35)):
                h=smooth(1.2,.6,np.sqrt(((dx-hx)*1.35)**2+(dy-hy)**2)/r)[...,None]*a;f=f*(1-h)+np.array([.95,.97,1.])*h
    return f
base=face.copy()
# inpaint original eyes with fur first
from skimage.restoration import inpaint_biharmonic
fur=orange(src[18:78,95:195]);fur=np.concatenate([fur,fur[:,::-1]],1);fur=np.concatenate([fur,fur[::-1]],0)
furb=transform.resize(np.tile(fur,(3,2,1))[:S,:S] if fur.shape[1]*2>=S else np.tile(fur,(3,3,1))[:S,:S],(S,S))
for s in(-1,1):
    dx=(X-s*.41)*S/2;dy=(Y-116/299.)*S;k=smooth(1.5,1.12,np.sqrt((dx/33)**2+(dy/30)**2))[...,None]
    base=base*(1-k)+np.clip(furb*1.02,0,1)*k
def save(a,n,sz=None):
    im=Image.fromarray((np.clip(a,0,1)*255).astype('uint8'));
    if sz:im=im.resize(sz,Image.LANCZOS)
    im.save(n)
save(eyes(base),'t_face.png',(192,192));save(eyes(base,.12),'t_blink.png',(192,192));save(eyes(base,.6),'t_half.png',(192,192))
save(fur,'t_fur.png',(128,96))
pale=orange(src[196:246,36:86],1.0)*.4+np.array([.93,.80,.62])*.6;pale=np.concatenate([pale,pale[:,::-1]],1);pale=np.concatenate([pale,pale[::-1]],0);save(pale,'t_pale.png',(64,64))
ear=src[0:70,318:392][:, ::-1];save(np.clip(ear*np.array([1.05,.86,.76]),0,1),'t_ear.png',(64,64))
br=data.brick()/255.;save(np.stack([br*.95+.05,br*.62,br*.45],2)**1.1,'t_brick.png',(192,192))
gr=data.gravel()/255.;save(np.stack([gr*.55,gr*.52,gr*.5],2),'t_gravel.png',(160,160))
gs=data.grass()/255.;save(np.stack([gs*.42,gs*.55,gs*.26],2),'t_grass.png',(160,160))
cf=data.coffee()/255.;save(cf,'coffee.jpg')
wd=cf[255:395,470:598];wd=np.concatenate([wd,wd[:,::-1]],1);wd=np.concatenate([wd,wd[::-1]],0);save(wd,'t_wood.png',(192,192))
