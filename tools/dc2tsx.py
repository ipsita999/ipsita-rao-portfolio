import re,sys,json
VOID={'br','img','input','link','meta','hr'}
SVG_ATTR={'stroke-width':'strokeWidth','stroke-linecap':'strokeLinecap','stroke-linejoin':'strokeLinejoin','fill-rule':'fillRule','clip-path':'clipPath','stroke-dasharray':'strokeDasharray','stroke-dashoffset':'strokeDashoffset','font-size':'fontSize','text-anchor':'textAnchor','stop-color':'stopColor','stop-opacity':'stopOpacity','xlink:href':'xlinkHref','xmlns:xlink':'xmlnsXlink'}
HOLE=re.compile(r'\{\{\s*(.*?)\s*\}\}')
loopvars=[]
def ref(name):
    head=name.split('.')[0]
    return name if head in loopvars else 'v.'+name
def tmpl(val):
    # value possibly with holes -> JS expression
    if not HOLE.search(val): return json.dumps(val)
    m=HOLE.fullmatch(val.strip())
    if m: return ref(m.group(1))
    out='`'
    pos=0
    for m in HOLE.finditer(val):
        out+=val[pos:m.start()].replace('\\','\\\\').replace('`','\\`').replace('${','\\${')
        out+='${'+ref(m.group(1))+'}'; pos=m.end()
    out+=val[pos:].replace('\\','\\\\').replace('`','\\`').replace('${','\\${')+'`'
    return out
def split_style(st):
    parts=[];buf='';depth=0;q=None
    for ch in st:
        if q:
            buf+=ch
            if ch==q: q=None
            continue
        if ch in '\'"': q=ch
        elif ch=='(': depth+=1
        elif ch==')': depth-=1
        if ch==';' and depth==0: parts.append(buf); buf=''
        else: buf+=ch
    parts.append(buf); return [p for p in parts if p.strip()]
def camel(p):
    p=p.strip()
    if p.startswith('--'): return p
    if p.startswith('-'): p=p[1:]; p=p[0].upper()+p[1:]
    return re.sub(r'-([a-z])',lambda m:m.group(1).upper(),p)
def style_obj(st):
    items={}
    for decl in split_style(st):
        if ':' not in decl: continue
        k,val=decl.split(':',1)
        key=camel(k); items.pop(key,None)  # later declaration wins, like CSS
        items[key]=json.dumps(key)+': '+tmpl(val.strip())
    items=list(items.values())
    return '{S({'+', '.join(items)+'})}'
ATTR=re.compile(r'([^\s=/>]+)(?:="([^"]*)")?')
TOK=re.compile(r'<!--.*?-->|<(/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*(/?)>|([^<]+)',re.S)
def text(t):
    out='';pos=0
    for m in HOLE.finditer(t):
        out+=t[pos:m.start()].replace('{','&#123;').replace('}','&#125;').replace('>','&gt;')
        out+='{'+ref(m.group(1))+'}'; pos=m.end()
    out+=t[pos:].replace('{','&#123;').replace('}','&#125;').replace('>','&gt;')
    return out
def convert(body, toggle_href):
    out=[];stack=[]
    for m in TOK.finditer(body):
        if m.group(0).startswith('<!--'): continue
        if m.group(5) is not None: out.append(text(m.group(5))); continue
        close,tag,attrs,selfc=m.group(1),m.group(2),m.group(3),m.group(4)
        if close:
            t=stack.pop() if stack else tag
            if t=='sc-if': out.append('</>)}')
            elif t=='sc-for': out.append('</React.Fragment>))}'); loopvars.pop()
            elif t in ('x-dc',): out.append('</>')
            else: out.append(f'</{tag}>')
            continue
        A=[(a,v) for a,v in ATTR.findall(attrs)]
        A=[(a,(v if v is not None else '')) for a,v in A if not a.startswith('hint-')]
        if tag=='x-dc': out.append('<>'); stack.append(tag); continue
        if tag=='sc-if':
            val=dict(A)['value']; out.append('{('+tmpl(val)+') && (<>'); stack.append(tag); continue
        if tag=='sc-for':
            d=dict(A); lst=tmpl(d['list']); var=d['as']
            out.append('{'+lst+'.map(('+var+': any, i: number) => (<React.Fragment key={i}>')
            loopvars.append(var); stack.append(tag); continue
        parts=[]
        for a,v in A:
            if a=='href' and v==toggle_href:
                parts.append('href="#lights"'); parts.append('onClick={toggle}'); continue
            if a=='href' and v=='[RESUME PDF LINK]': v='/resume.pdf'
            if a=='class': a='className'
            elif a=='for': a='htmlFor'
            elif a in SVG_ATTR: a=SVG_ATTR[a]
            elif a=='onclick': a='onClick'
            if a=='style': parts.append('style='+style_obj(v)); continue
            if HOLE.search(v): parts.append(a+'={'+tmpl(v)+'}')
            else: parts.append(a+'='+json.dumps(v))
        s='<'+tag+(' '+' '.join(parts) if parts else '')
        if selfc or tag in VOID: out.append(s+' />')
        else: out.append(s+'>'); stack.append(tag)
    return ''.join(out)
def build(src, name, toggle_href, logic_mod):
    s=open(src).read()
    hel=s[s.index('<helmet>')+8:s.index('</helmet>')]
    css=re.search(r'<style[^>]*>(.*?)</style>',hel,re.S).group(1)
    body=s[s.index('</helmet>')+9:s.index('<script type="text/x-dc"')]
    body='<x-dc>'+body  # helmet removed from within x-dc
    jsx=convert(body,toggle_href)
    cssjs=json.dumps(css)
    FONTS=[("'Tilt Neon'","var(--font-tilt-neon)"),("'DM Mono'","var(--font-dm-mono)"),("Fraunces","var(--font-fraunces)"),("Nunito","var(--font-nunito)"),("Caveat","var(--font-caveat)")]
    for a,b in FONTS:
        jsx=jsx.replace('"'+a+', ','"'+b+', ').replace('"'+a+'"','"'+b+'"')
        css=css.replace('font-family:'+a,'font-family:'+b).replace('font-family: '+a,'font-family: '+b)
    cssjs=json.dumps(css)
    return f''''use client';
// Generated from the Claude Design artboard by tools/dc2tsx.py.
// Do not edit by hand: change the artboard and regenerate with tools/build-themes.sh.
import React from 'react';
import {{ useDC, S }} from '@/lib/dc';
import {{ Component as Logic }} from '@/lib/logic/{logic_mod}';

const CSS = {cssjs};

export default function {name}({{ onToggle }}: {{ onToggle: () => void }}) {{
  const v: any = useDC(Logic, {{}});
  const toggle = (e: React.MouseEvent) => {{ e.preventDefault(); onToggle(); }};
  return (
    <>
      <style>{{CSS}}</style>
      {jsx}
    </>
  );
}}
'''
def logic(src):
    s=open(src).read()
    js=s[s.index('<script type="text/x-dc"'):]
    js=js[js.index('>')+1:js.index('</script>')]
    return "// @ts-nocheck\n// Interaction logic: cursor-following stripes and the project picker.\nimport { DCLogic } from '../dc';\n\nexport "+js.strip()+"\n"
if __name__=='__main__':
    src,name,th,lm,out=sys.argv[1:6]
    x=src.replace('.dc.html','')
    s=open(src).read(); body=s[s.index('<x-dc>'):s.index('<helmet>')]
    open(out,'w').write(build(src,name,th,lm))
    open(sys.argv[6],'w').write(logic(src))
    print('x-dc prefix before helmet:',repr(body[:80]))
