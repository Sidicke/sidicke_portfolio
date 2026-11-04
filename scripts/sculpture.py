"""Generate the portfolio's original, static vector sculpture. No third-party assets."""
from math import sin, cos, pi, sqrt
from pathlib import Path

def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def mul(a,s): return tuple(x*s for x in a)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def cross(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def unit(a): return mul(a,1/sqrt(dot(a,a)))
def center(t): return ((2+.63*cos(3*t))*cos(2*t),(2+.63*cos(3*t))*sin(2*t),.9*sin(3*t))
def rotate(v):
    x,y,z=v
    y,z=y*cos(.78)-z*sin(.78),y*sin(.78)+z*cos(.78)
    x,z=x*cos(.3)+z*sin(.3),-x*sin(.3)+z*cos(.3)
    return (x*cos(-.36)-y*sin(-.36),x*sin(-.36)+y*cos(-.36),z)
def vertex(t,p):
    c=center(t); tangent=unit(sub(center(t+.001),center(t-.001)))
    normal=unit(cross(tangent,(0,0,1))); bi=unit(cross(tangent,normal))
    n=add(mul(normal,cos(p)),mul(bi,sin(p)))
    return rotate(add(c,mul(n,.32))),rotate(n)

n,m=220,20
faces=[]
light=unit((-.5,-.8,1))
for i in range(n):
    for j in range(m):
        points=[vertex(a*2*pi/n,b*2*pi/m) for a,b in [(i,j),(i+1,j),(i+1,j+1),(i,j+1)]]
        normal=unit(tuple(sum(p[1][k] for p in points)/4 for k in range(3)))
        diffuse=max(0,dot(normal,light)); shine=max(0,dot(normal,unit((-.35,-.5,1))))**24
        rim=(1-abs(normal[2]))**3
        depth=sum(p[0][2] for p in points)/4
        shade=.18+.64*diffuse+.38*shine+.12*rim
        base=(91,129,143)
        color=tuple(min(245,int(c*shade+110*diffuse+75*shine)) for c in base)
        coords=[]
        for v,_ in points:
            scale=89*(10/(10-v[2]))
            coords.append(f'{330+v[0]*scale:.2f},{293+v[1]*scale:.2f}')
        rgb='#%02x%02x%02x'%color
        faces.append((depth,f'<polygon points="{" ".join(coords)}" fill="{rgb}" stroke="{rgb}" stroke-width=".55"/>'))

svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 600"><defs><radialGradient id="s"><stop stop-color="#14243b" stop-opacity=".14"/><stop offset="1" stop-color="#14243b" stop-opacity="0"/></radialGradient></defs><ellipse cx="330" cy="548" rx="180" ry="30" fill="url(#s)"/>'
svg+=''.join(face for _,face in sorted(faces,key=lambda x:x[0]))+'</svg>'
Path('public/assets/sculpture.svg').write_text(svg)
