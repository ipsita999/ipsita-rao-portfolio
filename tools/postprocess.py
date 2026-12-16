"""Adapt generated theme files for the live site: absolute asset paths,
external links in a new tab, and scroll-to-details on phones."""
import re, sys
for path in sys.argv[1:]:
    s = open(path).read()
    if path.endswith('.tsx'):
        s = s.replace('src="img/', 'src="/img/')
        s = s.replace('href="resume.pdf"', 'href="/resume.pdf" target="_blank" rel="noopener noreferrer"')
        s = re.sub(r'href="(https://[^"]+)"', r'href="\1" target="_blank" rel="noopener noreferrer"', s)
        for h in ('curLive', 'curCode'):
            s = s.replace(f'href={{v.{h}}}>', f'href={{v.{h}}} target="_blank" rel="noopener noreferrer">')
        s = s.replace('className="sv tile light" style={S({"marginTop": "16px"',
                      'id="project-details" className="sv tile light" style={S({"marginTop": "16px", "scrollMarginTop": "16px"', 1)
        assert 'id="project-details"' in s, path
    else:
        s = s.replace("'img/", "'/img/").replace('"img/', '"/img/')
        old = "v['pick' + i] = () => this.setState({ sel: i });"
        assert old in s, path
        s = s.replace(old, "v['pick' + i] = () => { this.setState({ sel: i }); if (typeof window !== 'undefined' && window.innerWidth <= 760) { requestAnimationFrame(() => document.getElementById('project-details')?.scrollIntoView({ behavior: 'smooth', block: 'start' })); } };")
    open(path, 'w').write(s)
print('ok')
