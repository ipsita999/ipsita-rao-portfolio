// @ts-nocheck
// Interaction logic: cursor-following stripes and the project picker.
import { DCLogic } from '../dc';

export class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { px: 980, py: 320, mx: 0, my: 0, sel: 0 };
}
renderVals() {
const P = [{"key": "wt", "title": "What's Ticking", "kind": "AI product", "year": "2026", "stack": "React \u00b7 TypeScript \u00b7 Claude API", "one": "A stock market app for people who don't speak finance. Ask in plain English and get answers built from real market data.", "problem": "Most finance tools assume you already know the jargon, and general-purpose chatbots can return inaccurate figures.", "approach": "Claude sorts each question into one of seven validated intents, and my own code answers it from a 1,000-stock dataset, so the words never contradict the data.", "learned": "The hardest issues surfaced at system boundaries. An evaluation suite raised routing accuracy from 74% to 93%, and search became 40 times faster across 31,000 symbols.", "live": "https://whatsticking.vercel.app", "code": "https://github.com/ipsita999/ticker-app", "img": "/img/wt.jpg", "frame": "desk", "next": ["Follow-up questions that remember the conversation, so you can ask \"what about Apple?\" next", "Price history charts and side-by-side stock comparisons", "A daily market brief in plain English, with a sector heatmap"]}, {"key": "fc", "title": "Food Crawl App", "kind": "Mobile web", "year": "2026", "stack": "JavaScript \u00b7 shared storage", "one": "A shared companion for a group food crawl through Jackson Heights.", "problem": "Group food crawls fall apart in a group chat: nobody knows the route, the hours, or where everyone is.", "approach": "Friends join one shared crawl, follow the route with hours for every stop, rank places by category, complete side quests and add stops when plans change.", "learned": "Designing for a phone in one hand on a busy sidewalk, where every tap has to count.", "live": "https://ipsis-food-crawl.netlify.app", "code": "", "img": "/img/fc.jpg", "frame": "phone", "next": ["A reusable template so any group can launch its own themed crawl in minutes", "A side-quest passport with check-ins at each stop", "A scavenger hunt mode for run clubs and community events"]}, {"key": "wh", "title": "Whenever", "kind": "In progress", "year": "2026", "stack": "React \u00b7 calendar sync", "one": "A friendlier way for groups to find a day that works.", "problem": "Scheduling polls are clunky on phones and make people share more of their calendar than they want to.", "approach": "Pick your availability in a few taps, see the best days at a glance, and optionally sync your calendar so others see when you're free without seeing what you're doing.", "learned": "Still growing. I'm prototyping the availability picker now.", "live": "", "code": ""}];
const sel = this.state.sel; const c = P[sel];
const px = this.state.px, py = this.state.py, mx = this.state.mx, my = this.state.my;
const v = {
onMove: (e) => { const r = e.currentTarget.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
this.setState({ px: x, py: y, mx: x / r.width - 0.5, my: Math.min(Math.max(y / 900 - 0.5, -0.5), 0.5) }); },
glowX: px + 'px', glowY: py + 'px', rulerX: px + 'px', rulerMM: Math.round(px / 3.6) + ' mm', rulerPX: 'x ' + Math.round(px) + '  y ' + Math.round(py),
par1: 'translate(' + (mx * -18).toFixed(1) + 'px,' + (my * -12).toFixed(1) + 'px)',
par2: 'translate(' + (mx * 12).toFixed(1) + 'px,' + (my * 8).toFixed(1) + 'px)',
par3: 'translate(' + (mx * 28).toFixed(1) + 'px,' + (my * 18).toFixed(1) + 'px)',
tilt: 'rotateX(' + (my * -6).toFixed(2) + 'deg) rotateY(' + (mx * 8).toFixed(2) + 'deg)',
curTitle: c.title, curKind: c.kind, curYear: c.year, curStack: c.stack, curOne: c.one,
curProblem: c.problem, curApproach: c.approach, curLearned: c.learned,
curLive: c.live, curCode: c.code, hasLive: !!c.live, hasCode: !!c.code, curNo: '0' + (sel + 1),
curRoman: ['I', 'II', 'III', 'IV'][sel], curImg: c.img || '', hasImg: !!c.img, noImg: !c.img, curFrame: 'shot ' + (c.frame || 'desk'), curNext: (c.next || []).map((t) => ({ t })), hasNext: !!(c.next && c.next.length)
};
P.forEach((p, i) => { v['pick' + i] = () => { this.setState({ sel: i }); if (typeof window !== 'undefined' && window.innerWidth <= 760) { requestAnimationFrame(() => document.getElementById('project-details')?.scrollIntoView({ behavior: 'smooth', block: 'start' })); } }; v['on' + i] = sel === i ? 'on' : ''; });
return v;
}
}
