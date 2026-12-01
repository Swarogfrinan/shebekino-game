"""Generate this edition's original illustrations and sounds. Pillow is only needed here."""

from array import array
from math import cos, exp, pi, sin, tau
from pathlib import Path
import random
import sys
import wave

from PIL import Image, ImageDraw, ImageFilter

ASSETS = Path(__file__).resolve().parent / "assets"
RATE = 22050


def hillscape():
    """Wrapped RGBA panorama with soft horizon, chalk outcrops and dark pine spurs."""
    width, height = 1536, 176
    image = Image.new("RGBA", (width, height))
    rng = random.Random(746)
    for layer, (center, tone) in enumerate([
        (113, (174, 192, 174)), (133, (131, 157, 121)), (151, (107, 138, 91)),
    ]):
        ridge_layer = Image.new("RGBA", (width, height))
        draw = ImageDraw.Draw(ridge_layer)
        for x in range(width):
            angle = tau * x / width
            wave_height = (16*sin(3*angle+layer) + 10*cos(5*angle+.4*layer)
                           + 4*sin(11*angle+layer))
            ridge = int(center - wave_height)
            for y in range(ridge, height):
                distance = y - ridge
                chalk = max(0, sin(15*angle+layer) + .36*sin(31*angle+.19*distance)-.55)
                tint = (int(chalk*33*exp(-((distance-12)/12)**2))
                        + int(5*sin(.25*y+.05*x)) + rng.randint(-3, 3))
                opacity = min(255, distance*42)
                draw.point((x, y), tuple(max(0, min(255, c+tint)) for c in tone) + (opacity,))
        image = Image.alpha_composite(image, ridge_layer)
    trees = Image.new("RGBA", (width, height))
    draw = ImageDraw.Draw(trees)
    for x in range(3, width-3, 5):
        a = tau*x/width
        y = int(147 - 16*sin(3*a+2) - 10*cos(5*a+.8) - 4*sin(11*a+2))
        if rng.random() < .72 or not 112 < y < 159:
            continue
        top = y-rng.randint(3, 8)
        draw.polygon([(x-2,y+2),(x,top),(x+2,y+2)], fill=(77,110,73,170))
    Image.alpha_composite(image, trees).save(ASSETS / "chalk-hills.png", optimize=True)


def tree_art(name, seed, ratio, fir=False):
    """Paint a transparent original silhouette at 2×, then keep the softened edges."""
    rng = random.Random(seed)
    height = 768
    width = round(height * ratio)
    image = Image.new("RGBA", (width, height))
    draw = ImageDraw.Draw(image)
    mid = width / 2
    trunk = [(mid-width*.018,height-9), (mid-width*.010,height*.25),
             (mid+width*.013,height*.25), (mid+width*.023,height-7)]
    draw.polygon(trunk, fill='#6d6350')
    draw.line((mid+width*.012,height*.25,mid+width*.018,height-8), fill='#948569',width=3)
    palette = ['#395942','#4b6c4a','#5a794b','#627f4d','#7d9457','#89a361'] if not fir else [
        '#274e44','#365b43','#466646','#557747','#608452','#72935a']
    centers = []
    if fir:
        draw.polygon([(mid,height*.04),(mid-width*.013,height*.29),
                      (mid+width*.017,height*.29)], fill=palette[2])
        for tier in range(16):
            y = height*(.12+tier*.047)
            spread = width*(.054+tier*.024)
            for side in (-1, 1):
                tip_y = y+height*(.035 + .015*rng.random())
                draw.line((mid,y,mid+side*spread*.93,tip_y), fill='#6c6551',width=3)
                for j in range(8):
                    f = (j+1)/8
                    centers.append((mid+side*spread*f, y+(tip_y-y)*f,
                                    width*(.04+(.024 if j<4 else 0)), height*.022))
    else:
        crown_x = mid+width*rng.uniform(-.028,.028)
        for tier in range(8, -1, -1):
            y = height*(.13+tier*.061)
            breadth = (.77 + .23*sin(seed)) * sin(pi*(.17+tier*.081))
            for side in (-1,1):
                reach = width*(.19+.23*breadth)*rng.uniform(.78,1.08)
                end_x = crown_x+side*reach*.86
                draw.line((mid,y+height*.31,end_x,y), fill='#635f4b',width=5)
                for j in range(12):
                    f = rng.uniform(.14,1)
                    centers.append((crown_x+side*reach*f,y+rng.uniform(-29,48),width*.08,height*.074))
    for x,y,rx,ry in sorted(centers,key=lambda q:q[1],reverse=True):
        draw.ellipse((x-rx*.59,y-ry*.59,x+rx*.59,y+ry*.60),fill=rng.choice(palette[:3]))
        for _ in range(19):
            u,v = rng.uniform(-.87,.87),rng.uniform(-.84,.84)
            if u*u+v*v>1:
                continue
            xx, yy = x+u*rx,y+v*ry
            a = rng.uniform(2,7) if fir else rng.uniform(6,15)
            b = rng.uniform(2,6) if fir else rng.uniform(4,11)
            tone = rng.choice(palette[1:]) if yy<y or u<-.2 else rng.choice(palette[:4])
            draw.ellipse((xx-a,yy-b,xx+a,yy+b),fill=tone)
    image.resize((width//2,height//2),Image.Resampling.LANCZOS).save(ASSETS / name,optimize=True)


def relief():
    image = Image.new("RGB",(640,144),'#dfd5ba')
    draw = ImageDraw.Draw(image)
    rng = random.Random(71)
    for _ in range(5600):
        x,y = rng.randrange(640),rng.randrange(144)
        draw.point((x,y),fill=rng.choice(('#e0d6bc','#dcd2b8','#ded4bc','#e4dac0')))
    for offset, line in ((1,'#b3a68d'),(-1,'#eee6ce')):
        for side in (-1,1):
            points = [(320+side*(45+i*1.35),112+offset-12*cos(i/24)*exp(-i/80)) for i in range(139)]
            draw.line(points,fill=line,width=4)
            for i in range(5):
                x = 320+side*(62+i*24)
                y = 109+offset+3*i
                draw.ellipse((x-19,y-9,x+19,y+6),outline=line,width=2)
        draw.ellipse((280,34+offset,360,122+offset),outline=line,width=5)
        for i in range(-2,3):
            x = 320+i*9
            draw.line((x-7,97+offset,x,60+offset,x+7,97+offset),fill=line,width=3)
        draw.arc((304,71+offset,336,112+offset),0,180,fill=line,width=3)
    image.filter(ImageFilter.SMOOTH).save(ASSETS / "palace-relief.png",optimize=True)


def make_wave(name, length, notes):
    """Mix note events (time, MIDI key, duration, level, timbre) into a portable PCM file."""
    samples = [0.0] * round(RATE*length)
    for start,key,duration,level,voice in notes:
        frequency = 440 * 2**((key-69)/12)
        begin = round(start*RATE)
        span = min(round(duration*RATE),len(samples)-begin)
        for j in range(max(0,span)):
            t = j/RATE
            phase = tau*frequency*t
            release = min(1,(span-j)/(RATE*.09))
            if voice == 'pad':
                envelope = min(1,t/.36) * release
                tone = .65*sin(phase)+.18*sin(phase*1.003)+.14*sin(phase*2)
            elif voice == 'pulse':
                envelope = min(1,t/.014)*exp(-5*t)*release
                tone = sin(phase+.12*sin(2*phase))+.23*sin(2*phase)
            else:
                envelope = min(1,t/.009)*exp(-3.1*t)*release
                tone = .74*sin(phase)+.23*sin(2*phase)+.11*sin(3*phase)*exp(-5*t)
            samples[begin+j] += level * envelope * tone
    pcm = array('h', (round(max(-1,min(1,value))*32767) for value in samples))
    if sys.byteorder != 'little':
        pcm.byteswap()
    with wave.open(str(ASSETS / name),'wb') as sound:
        sound.setparams((1,2,RATE,0,'NONE','not compressed'))
        sound.writeframes(pcm.tobytes())


def suite(name, root, tempo, motif, progression, voice='pluck', steps=4):
    beat = 60/tempo
    notes = []
    for bar in range(12):
        tonic, third = progression[bar % len(progression)]
        first = bar*steps*beat
        notes.append((first,root-12+tonic,beat*1.8,.18,voice))
        for tick in range(1,steps):
            notes.append((first+tick*beat,root+tonic+[third,7,12][tick-1],beat*1.15,.095,voice))
        phrase = motif[(bar%3)*steps:(bar%3+1)*steps]
        for tick,key in enumerate(phrase):
            if key is not None:
                notes.append((first+tick*beat*.97,root+12+key,beat*1.30,.26,voice))
        if bar%2==1:
            notes.append((first+beat*(steps-.48),root+19+tonic,beat*.69,.09,'pluck'))
    make_wave(name,12*steps*beat+.34,notes)


def soundtrack():
    minor = [(0,3),(5,3),(3,4),(7,4)]
    major = [(0,4),(9,3),(5,4),(7,4)]
    suite('river-waltz.wav',55,112,[4,7,9,7,None,4,0,2,7],major,steps=3)
    suite('rowan-dance.wav',50,136,[0,3,7,None,8,7,5,3,2,3,5,0],minor)
    suite('moscow-street.wav',52,123,[7,None,4,5,2,5,9,7,4,0,None,2],major,'pulse')
    suite('warm-windows.wav',48,97,[7,9,11,None,9,5,4,None,2,4,7,5],major,'pad',steps=3)
    suite('dwarf-road.wav',48,127,[0,None,3,2,7,3,None,5,3,2,0,7],minor,'pulse')
    suite('bard.wav',50,106,[0,2,5,7,9,5,4,2,7,None,4,2],major)
    suite('ride.wav',42,155,[0,0,3,5,7,7,3,None,5,3,2,0],minor,'pulse')
    notes = []
    for bar,(shift,third) in enumerate(minor*2):
        time = bar * 4.5
        for offset,loud in ((0,.17),(third,.10),(7,.10),(14,.07)):
            notes.append((time,47+shift+offset,4.7,loud,'pad'))
        notes.append((time+1.65,66+shift,1.8,.10,'pluck'))
    make_wave('forest-dusk.wav',37,notes)
    make_wave('quest.wav',1.80,[(0,67,.85,.25,'pluck'),(.21,74,.68,.19,'pluck'),(.48,76,.96,.20,'pluck')])


def main():
    ASSETS.mkdir(exist_ok=True)
    hillscape()
    for i,ratio in enumerate((1.265,1.181,1.232,1.199,.881),1):
        tree_art(f'tree-{i}.png',38+i*33,ratio)
    tree_art('fir-left.png',218,.57,True)
    tree_art('fir-right.png',645,.59,True)
    relief()
    soundtrack()


if __name__ == '__main__':
    main()
