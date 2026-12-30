// Step-by-step derivations. In a lesson, [[fig:derive id]] puts one in. The pictures are in src/maths/scenes.js and the player is src/maths/derive.js.
//   D(id, title, 'must' or 'see', scene or '', [text, maths lines or null, picture numbers], ...)
// 'must' means the specification says you can be asked for the proof. In the maths, \A{} \B{} \C{} \D{} mark terms that slide from line to line, and \X{} strikes a term out.
import katex from 'katex';
import { inline } from './markup.mjs';
import '../src/maths/scenes.js';
const macros = { ...Object.fromEntries(['A', 'B', 'C', 'D'].map(c => ['\\' + c, `\\htmlClass{dv-f f-${c.toLowerCase()}}{#1}`])), '\\X': '\\htmlClass{dv-x}{#1}' };
const tex = s => `<div class="math">${katex.renderToString(s, { displayMode: true, throwOnError: true, strict: false, trust: c => c.command === '\\htmlClass', macros: { ...macros }, output: 'htmlAndMathml' })}</div>`;
export const DERIVE = {}; const used = new Set();
const D = (id, title, need, scene, ...steps) => { if (DERIVE[id]) throw new Error('Two derivations called ' + id); DERIVE[id] = { id, title, need, scene, steps }; };

/* ---- Pure ---- */
D('root2', 'Proof that √2 is irrational', 'must', '',
  ['Use contradiction. Suppose that $\\sqrt2$ **is** rational, so it can be written as a fraction in its lowest terms.', ['\\sqrt2=\\frac{\\A{a}}{\\B{b}}\\qquad\\text{where }a\\text{ and }b\\text{ have no common factor}']],
  ['Square both sides and multiply up.', ['2=\\frac{\\A{a}^2}{\\B{b}^2}\\quad\\Rightarrow\\quad\\A{a}^2=2\\B{b}^2']],
  ['$2b^2$ is even, so $a^2$ is even. An odd number squared is odd, so $a$ itself must be even. Write it as $2n$.', ['\\A{a}=2n']],
  ['Put that back in.', ['(2n)^2=2\\B{b}^2\\quad\\Rightarrow\\quad4n^2=2\\B{b}^2\\quad\\Rightarrow\\quad\\B{b}^2=2n^2']],
  ['$2n^2$ is even, so by the same argument $b$ is even too.', ['\\A{a}\\text{ is even}\\qquad\\B{b}\\text{ is even}']],
  ['Then $a$ and $b$ have a common factor of 2. But we said that they had none. That’s a contradiction, so the assumption was wrong, and $\\sqrt2$ is irrational.', null]);
D('primes', 'Proof that there are infinitely many primes', 'must', '',
  ['Use contradiction. Suppose that there’s only a **finite** number of primes. Then you could list all of them.', ['\\A{p_1},\\ \\A{p_2},\\ \\A{p_3},\\ \\dots,\\ \\A{p_n}']],
  ['Multiply every prime on the list together and add 1. Call the result $N$.', ['N=\\A{p_1p_2p_3\\cdots p_n}+\\B{1}']],
  ['Divide $N$ by any prime on the list. The first part divides exactly, so there’s always a remainder of 1.', ['\\frac{N}{p_1}=\\A{p_2p_3\\cdots p_n}+\\frac{\\B{1}}{p_1}']],
  ['So no prime on the list divides $N$. But every whole number greater than 1 is either prime or has a prime factor.', null],
  ['So either $N$ is a new prime, or it has a prime factor that isn’t on the list. Either way the list wasn’t complete. That’s a contradiction, so there are infinitely many primes.', null]);
D('quad-formula', 'The quadratic formula', 'see', '',
  ['Start with any quadratic and divide by $a$.', ['ax^2+bx+c=0\\quad\\Rightarrow\\quad x^2+\\A{\\frac ba}x+\\B{\\frac ca}=0']],
  ['Complete the square: halve the number in front of $x$.', ['\\left(x+\\A{\\frac{b}{2a}}\\right)^2-\\C{\\frac{b^2}{4a^2}}+\\B{\\frac ca}=0']],
  ['Move the constants to the other side and put them over $4a^2$.', ['\\left(x+\\A{\\frac{b}{2a}}\\right)^2=\\frac{\\C{b^2}-\\B{4ac}}{4a^2}']],
  ['Square root both sides. Don’t forget $\\pm$.', ['x+\\A{\\frac{b}{2a}}=\\frac{\\pm\\sqrt{\\C{b^2}-\\B{4ac}}}{2a}']],
  ['Take $\\frac{b}{2a}$ from both sides.', ['x=\\frac{\\A{-b}\\pm\\sqrt{\\C{b^2}-\\B{4ac}}}{2a}']]);
D('first-x2', 'x² from first principles', 'must', 'x2',
  ['Pick a point $P$ on $y=x^2$. Then pick another point $Q$, a distance $h$ further along.', null, { h: 1.25, q: 0 }],
  ['Join them with a straight line. Its gradient is the change in $y$ over the change in $x$.', ['\\frac{(x+h)^2-\\A{x^2}}{h}'], { q: 1, tri: 1 }],
  ['Expand the bracket.', ['\\frac{\\B{x^2}+\\C{2xh}+\\D{h^2}-\\A{x^2}}{h}']],
  ['The two $x^2$ terms cancel.', ['\\frac{\\X{x^2}+\\C{2xh}+\\D{h^2}-\\X{x^2}}{h}=\\frac{\\C{2xh}+\\D{h^2}}{h}']],
  ['Now every term has an $h$, so divide by it.', ['\\C{2x}+\\D{h}']],
  ['Slide $Q$ towards $P$, so that $h$ shrinks to 0. The line turns into the tangent.', ['\\lim_{h\\to0}(\\C{2x}+\\D{h})=\\C{2x}'], { h: 0 }],
  ['So the gradient of $y=x^2$ at any point is $2x$.', ['\\frac{dy}{dx}=\\C{2x}']]);
D('first-x3', 'x³ from first principles', 'must', 'x3',
  ['Do the same for $y=x^3$. $P$ is on the curve and $Q$ is a distance $h$ further along.', null, { h: 1.1, q: 0 }],
  ['Write down the gradient of the line $PQ$.', ['\\frac{(x+h)^3-\\A{x^3}}{h}'], { q: 1, tri: 1 }],
  ['Expand the bracket, using 1, 3, 3, 1.', ['\\frac{\\X{x^3}+\\B{3x^2h}+\\C{3xh^2}+\\D{h^3}-\\X{x^3}}{h}']],
  ['Cancel the $x^3$ terms and divide by $h$.', ['\\B{3x^2}+\\C{3xh}+\\D{h^2}']],
  ['Let $h$ shrink to 0. The last two terms both contain $h$, so they vanish.', ['\\lim_{h\\to0}\\left(\\B{3x^2}+\\C{3xh}+\\D{h^2}\\right)=\\B{3x^2}'], { h: 0 }],
  ['So the gradient of $y=x^3$ is $3x^2$.', ['\\frac{dy}{dx}=\\B{3x^2}']]);
const trigLim = '\\text{As }h\\to0\\text{: }\\quad\\D{\\frac{\\sin h}{h}}\\to1\\qquad\\C{\\frac{\\cos h-1}{h}}\\to0';
D('first-sin', 'sin x from first principles', 'must', 'sinc',
  ['Join two points on $y=\\sin x$, a distance $h$ apart. $x$ is in radians.', ['\\frac{\\sin(x+h)-\\A{\\sin x}}{h}'], { h: 1.3, q: 1, tri: 1 }],
  ['Expand $\\sin(x+h)$ with the compound angle formula.', ['\\frac{\\B{\\sin x\\cos h}+\\cos x\\sin h-\\A{\\sin x}}{h}']],
  ['Collect the two $\\sin x$ terms and split the fraction.', ['\\B{\\sin x}\\left(\\C{\\frac{\\cos h-1}{h}}\\right)+\\cos x\\left(\\D{\\frac{\\sin h}{h}}\\right)']],
  ['These two limits come from the small angle approximations.', [trigLim]],
  ['Let $h$ shrink to 0.', ['\\B{\\sin x}\\times\\C{0}+\\cos x\\times\\D{1}'], { h: 0 }],
  ['So the gradient of $\\sin x$ is $\\cos x$. The second curve shows the gradient at every point. It’s 0 at the top of the wave and biggest where the wave crosses the axis.', ['\\frac{d}{dx}(\\sin x)=\\cos x'], { g: 1 }]);
D('first-cos', 'cos x from first principles', 'must', 'cosc',
  ['Join two points on $y=\\cos x$, a distance $h$ apart. $x$ is in radians.', ['\\frac{\\cos(x+h)-\\A{\\cos x}}{h}'], { h: 1.3, q: 1, tri: 1 }],
  ['Expand $\\cos(x+h)$. This formula has a minus sign in the middle.', ['\\frac{\\B{\\cos x\\cos h}-\\sin x\\sin h-\\A{\\cos x}}{h}']],
  ['Collect the two $\\cos x$ terms and split the fraction.', ['\\B{\\cos x}\\left(\\C{\\frac{\\cos h-1}{h}}\\right)-\\sin x\\left(\\D{\\frac{\\sin h}{h}}\\right)']],
  ['Use the same two limits.', [trigLim]],
  ['Let $h$ shrink to 0.', ['\\B{\\cos x}\\times\\C{0}-\\sin x\\times\\D{1}'], { h: 0 }],
  ['So the gradient of $\\cos x$ is $-\\sin x$. Just after $x=0$ the wave is going down, which is why it’s negative.', ['\\frac{d}{dx}(\\cos x)=-\\sin x'], { g: 1 }]);
D('ax-deriv', 'The derivative of aˣ', 'see', '',
  ['You know how to differentiate powers of $e$, so write $a$ as a power of $e$.', ['\\A{a}=e^{\\B{\\ln a}}']],
  ['Raise both sides to the power $x$.', ['\\A{a}^x=\\left(e^{\\B{\\ln a}}\\right)^x=e^{x\\B{\\ln a}}']],
  ['$\\ln a$ is just a number, so this is $e^{kx}$ with $k=\\ln a$. The $k$ comes to the front.', ['\\frac{dy}{dx}=\\B{\\ln a}\\times e^{x\\B{\\ln a}}']],
  ['Change the power of $e$ back into $a^x$.', ['\\frac{dy}{dx}=\\A{a}^x\\B{\\ln a}']],
  ['Check with $a=e$: $\\ln e=1$, so $e^x$ differentiates to $e^x$.', null]);
D('product-rule', 'The product rule', 'see', 'product',
  ['Think of $u$ and $v$ as the sides of a rectangle. Its area is $uv$.', ['y=uv']],
  ['Let $x$ go up a tiny bit. $u$ grows by $\\delta u$, which adds a strip at the side.', ['\\A{v\\,\\delta u}'], { a: 1, du: 1 }],
  ['$v$ grows by $\\delta v$, which adds a strip on the top.', ['\\A{v\\,\\delta u}+\\B{u\\,\\delta v}'], { b: 1, dv: 1 }],
  ['There’s also a small corner.', ['\\delta y=\\A{v\\,\\delta u}+\\B{u\\,\\delta v}+\\C{\\delta u\\,\\delta v}'], { c: 1 }],
  ['Divide everything by $\\delta x$.', ['\\frac{\\delta y}{\\delta x}=\\A{v\\frac{\\delta u}{\\delta x}}+\\B{u\\frac{\\delta v}{\\delta x}}+\\C{\\delta u\\frac{\\delta v}{\\delta x}}']],
  ['As $\\delta x\\to0$, the corner shrinks much faster than the strips, so it disappears.', ['\\frac{dy}{dx}=\\A{v\\frac{du}{dx}}+\\B{u\\frac{dv}{dx}}'], { du: .3, dv: .3, c: 0 }]);
D('tan-deriv', 'The derivative of tan x', 'must', '',
  ['Write $\\tan x$ as a fraction and use the quotient rule.', ['y=\\frac{\\A{\\sin x}}{\\B{\\cos x}}\\qquad u=\\A{\\sin x},\\ v=\\B{\\cos x}']],
  ['Put $u$, $v$ and their derivatives into $\\frac{vu^\\prime-uv^\\prime}{v^2}$.', ['\\frac{dy}{dx}=\\frac{\\B{\\cos x}\\cdot\\cos x-\\A{\\sin x}\\cdot(-\\sin x)}{\\cos^2x}']],
  ['Tidy up. The two minus signs make a plus.', ['\\frac{\\B{\\cos^2x}+\\A{\\sin^2x}}{\\cos^2x}']],
  ['The top is 1.', ['\\frac{1}{\\cos^2x}=\\sec^2x']]);
D('pythag-identity', 'sin²θ + cos²θ = 1', 'see', 'circle',
  ['Draw a circle of radius 1 and turn through an angle $\\theta$.', null, { th: .7 }],
  ['Drop a line to the x-axis to make a right-angled triangle. The hypotenuse is 1, so the other sides are $\\cos\\theta$ and $\\sin\\theta$.', ['\\cos\\theta=\\frac{\\text{adj}}{1}\\qquad\\sin\\theta=\\frac{\\text{opp}}{1}'], { t: 1 }],
  ['Use Pythagoras.', ['\\sin^2\\theta+\\cos^2\\theta=1^2=1']],
  ['It works in every quadrant, because squaring removes any minus sign.', null, { th: 2.45 }]);
D('sec-tan', '1 + tan²θ = sec²θ', 'must', 'sectan',
  ['Start with a right-angled triangle with hypotenuse 1.', ['\\A{\\sin^2\\theta}+\\B{\\cos^2\\theta}=\\C{1}']],
  ['Divide every side by $\\cos\\theta$. The triangle gets bigger but keeps its shape.', ['\\frac{\\A{\\sin^2\\theta}}{\\cos^2\\theta}+\\frac{\\B{\\cos^2\\theta}}{\\cos^2\\theta}=\\frac{\\C{1}}{\\cos^2\\theta}'], { k: 1 }],
  ['Simplify each part.', ['\\A{\\tan^2\\theta}+\\B{1}=\\C{\\sec^2\\theta}']],
  ['If you divide by $\\sin^2\\theta$ instead, you get the other one.', ['1+\\cot^2\\theta=\\operatorname{cosec}^2\\theta']]);
D('cosine-rule', 'The cosine rule', 'see', 'cosine',
  ['Take any triangle. You want $a$ in terms of $b$, $c$ and angle $A$.', null],
  ['Drop a height $h$ from $C$. It splits $c$ into $x$ and $c-x$.', null, { h: 1 }],
  ['Use Pythagoras on the left-hand triangle.', ['\\A{h^2}=b^2-x^2'], { l: 1 }],
  ['Use Pythagoras on the right-hand triangle.', ['a^2=\\A{h^2}+(c-x)^2'], { l: 0, rr: 1 }],
  ['Put the first into the second and expand.', ['a^2=\\A{b^2-x^2}+c^2-2c\\B{x}+x^2']],
  ['The $x^2$ terms cancel.', ['a^2=b^2+c^2-2c\\B{x}'], { rr: 0 }],
  ['In the left-hand triangle, $\\cos A=\\frac xb$, so $x=b\\cos A$.', ['a^2=b^2+c^2-2c(\\B{b\\cos A})=b^2+c^2-2bc\\cos A'], { l: 1, an: 1 }]);
D('sector', 'Arc length and sector area', 'see', 'sector',
  ['A sector is a fraction of a full circle. A full turn is $2\\pi$ radians, so the fraction is $\\frac{\\theta}{2\\pi}$.', ['\\text{fraction}=\\A{\\frac{\\theta}{2\\pi}}'], { th: 1.1 }],
  ['Arc length is that fraction of the circumference.', ['\\A{\\frac{\\theta}{2\\pi}}\\times2\\pi r=r\\theta'], { ar: 1 }],
  ['Area is that fraction of the area of the circle.', ['\\A{\\frac{\\theta}{2\\pi}}\\times\\pi r^2=\\tfrac12r^2\\theta'], { ar: 0, f: 1 }],
  ['The $\\pi$s cancel. That’s why radians make these formulas so short. If $\\theta=2\\pi$ you get the whole circle back.', null, { th: 6.27 }]);
D('small-angles', 'Small angle approximations', 'see', 'small',
  ['Take a sector of a circle of radius 1. In radians, the arc length equals the angle.', ['\\text{arc}=r\\theta=\\theta'], { th: .75, tn: 1 }],
  ['Make the angle smaller and zoom in. The height $\\sin\\theta$, the arc and the tangent line get closer and closer together.', ['\\sin\\theta\\approx\\theta\\qquad\\tan\\theta\\approx\\theta'], { th: .16 }],
  ['For $\\cos\\theta$, use a double angle formula.', ['\\cos\\theta=1-2\\A{\\sin^2\\frac\\theta2}']],
  ['Replace the sine with its angle.', ['\\cos\\theta\\approx1-2\\A{\\left(\\frac\\theta2\\right)^2}=1-\\frac{\\theta^2}{2}']]);
D('compound', 'sin(A + B)', 'see', 'compound',
  ['Draw a line of length 1 at an angle of $A+B$. Its height is $\\sin(A+B)$.', ['\\sin(A+B)=\\text{height}'], { all: 1 }],
  ['Build it from two right-angled triangles. The upper one has angle $B$ and hypotenuse 1, so its sides are $\\cos B$ and $\\sin B$.', null, { all: 0, s: 1 }],
  ['The lower triangle has angle $A$ and hypotenuse $\\cos B$. Its height is $\\cos B\\sin A$.', ['\\A{\\sin A\\cos B}'], { low: 1 }],
  ['The small triangle at the top also has angle $A$. Its hypotenuse is $\\sin B$, so its height is $\\sin B\\cos A$.', ['\\B{\\cos A\\sin B}'], { top: 1, s: 0 }],
  ['Together the two heights make the full height.', ['\\sin(A+B)=\\A{\\sin A\\cos B}+\\B{\\cos A\\sin B}'], { all: 1 }],
  ['Replace $B$ with $-B$ to get the version with a minus. $\\cos(-B)=\\cos B$ but $\\sin(-B)=-\\sin B$.', ['\\sin(A-B)=\\A{\\sin A\\cos B}-\\B{\\cos A\\sin B}']],
  ['The widths of the same triangles give the cosine formula: the wide one minus the small one.', ['\\cos(A+B)=\\cos A\\cos B-\\sin A\\sin B']]);
D('double', 'The double angle formulas', 'must', '',
  ['Start with $\\sin(A+B)$ and put $B=A$.', ['\\sin(A+\\A{A})=\\sin A\\cos\\A{A}+\\cos A\\sin\\A{A}']],
  ['The two terms are the same.', ['\\sin2A=2\\sin A\\cos A']],
  ['Do the same with $\\cos(A+B)$.', ['\\cos2A=\\B{\\cos^2A}-\\C{\\sin^2A}']],
  ['Replace $\\sin^2A$ with $1-\\cos^2A$ to get a version with only cos.', ['\\cos2A=\\B{\\cos^2A}-(\\C{1-\\cos^2A})=2\\cos^2A-1']],
  ['Or replace $\\cos^2A$ with $1-\\sin^2A$ to get a version with only sin.', ['\\cos2A=(\\B{1-\\sin^2A})-\\C{\\sin^2A}=1-2\\sin^2A']]);
D('r-form', 'a cos θ + b sin θ as one wave', 'see', 'rform',
  ['You want to write $a\\cos\\theta+b\\sin\\theta$ as $R\\cos(\\theta-\\alpha)$. Expand it.', ['R\\cos(\\theta-\\alpha)=\\A{R\\cos\\alpha}\\cos\\theta+\\B{R\\sin\\alpha}\\sin\\theta']],
  ['Match the amounts of $\\cos\\theta$ and $\\sin\\theta$ on each side.', ['\\A{R\\cos\\alpha}=a\\qquad\\B{R\\sin\\alpha}=b'], { l: 1 }],
  ['Those are the sides of a right-angled triangle with hypotenuse $R$ and angle $\\alpha$.', null, { r: 1 }],
  ['Pythagoras gives $R$, and tan gives $\\alpha$.', ['R=\\sqrt{\\A{a}^2+\\B{b}^2}\\qquad\\tan\\alpha=\\frac{\\B{b}}{\\A{a}}']]);
D('log-laws', 'The laws of logs', 'see', '',
  ['A log is a power. Give two of them names.', ['\\log_ax=\\A{m}\\ \\Rightarrow\\ x=a^{\\A{m}}\\qquad\\log_ay=\\B{n}\\ \\Rightarrow\\ y=a^{\\B{n}}']],
  ['Multiply $x$ and $y$. The powers add.', ['xy=a^{\\A{m}}\\times a^{\\B{n}}=a^{\\A{m}+\\B{n}}']],
  ['Turn that back into a log.', ['\\log_a(xy)=\\A{m}+\\B{n}=\\A{\\log_ax}+\\B{\\log_ay}']],
  ['Divide instead, and the powers subtract.', ['\\frac xy=a^{\\A{m}-\\B{n}}\\ \\Rightarrow\\ \\log_a\\frac xy=\\A{\\log_ax}-\\B{\\log_ay}']],
  ['Raise $x$ to a power $k$, and the powers multiply.', ['x^k=\\left(a^{\\A{m}}\\right)^k=a^{k\\A{m}}\\ \\Rightarrow\\ \\log_a(x^k)=k\\A{\\log_ax}']]);
D('area-sum', 'An integral as the limit of a sum', 'see', 'riemann',
  ['You want the area under a curve from $a$ to $b$.', null, { full: 1, n: 5 }],
  ['Fill it with thin rectangles. Each one has height $y$ and width $\\delta x$, so its area is $y\\,\\delta x$.', ['\\text{one strip}=\\A{y\\,\\delta x}'], { full: 0, o: 1, one: 1 }],
  ['Add them all up. There are gaps, so it isn’t exact.', ['\\text{area}\\approx\\sum_{x=a}^b\\A{y\\,\\delta x}'], { one: 0 }],
  ['Use more and more strips. The gaps shrink away.', ['\\text{area}=\\lim_{\\delta x\\to0}\\sum_{x=a}^b\\A{y\\,\\delta x}'], { n: 60 }],
  ['That limit is what the integral sign means.', ['\\text{area}=\\int_a^b\\A{y\\,dx}'], { full: 1, o: 0 }]);
D('arith-sum', 'The sum of an arithmetic series', 'must', 'blocks',
  ['Each column is one term. The first is $a$, the last is $l=a+(n-1)d$, and each is $d$ taller than the one before.', ['S_n=\\A{a}+(a+d)+(a+2d)+\\cdots+\\B{l}']],
  ['Write the same sum backwards underneath.', ['S_n=\\B{l}+(l-d)+(l-2d)+\\cdots+\\A{a}'], { o: 1 }],
  ['Add the two together. The upside-down copy fits exactly on top, so every pair has the same total.', ['2S_n=(\\A{a}+\\B{l})+(\\A{a}+\\B{l})+\\cdots+(\\A{a}+\\B{l})'], { s: 1 }],
  ['There are $n$ pairs, each worth $a+l$.', ['2S_n=n(\\A{a}+\\B{l})'], { d: 1 }],
  ['Halve it, and replace $l$ with $a+(n-1)d$.', ['S_n=\\frac n2(\\A{a}+\\B{l})=\\frac n2\\big(2a+(n-1)d\\big)']]);
D('geom-sum', 'The sum of a geometric series', 'must', '',
  ['Write out the sum.', ['S_n=\\A{a}+\\B{ar+ar^2+\\cdots+ar^{n-1}}']],
  ['Multiply everything by $r$. Each term moves one place along.', ['rS_n=\\B{ar+ar^2+\\cdots+ar^{n-1}}+\\C{ar^n}']],
  ['Subtract the second line from the first. Everything in the middle cancels.', ['S_n-rS_n=\\A{a}+\\X{ar+\\cdots}-\\X{(ar+\\cdots)}-\\C{ar^n}']],
  ['Only the first and last terms are left.', ['S_n-rS_n=\\A{a}-\\C{ar^n}']],
  ['Factorise both sides and divide. This needs $r\\ne1$.', ['S_n(1-r)=a(1-r^n)\\quad\\Rightarrow\\quad S_n=\\frac{a(1-r^n)}{1-r}']],
  ['If $\\lvert r\\rvert<1$, then $r^n\\to0$ as $n$ gets bigger.', ['S_\\infty=\\frac{a}{1-r}']]);
D('parts', 'Integration by parts', 'see', 'parts',
  ['Start with the product rule.', ['\\frac{d}{dx}(uv)=\\A{u\\frac{dv}{dx}}+\\B{v\\frac{du}{dx}}'], { r: 1 }],
  ['Integrate everything. Integrating a derivative gets you back to where you started.', ['uv=\\A{\\int u\\frac{dv}{dx}\\,dx}+\\B{\\int v\\frac{du}{dx}\\,dx}'], { a: 1, b: 1 }],
  ['In the picture, the box has area $uv$ and the curve splits it into those two integrals.', null],
  ['Take one of them away from the box, and the other is left.', ['\\A{\\int u\\frac{dv}{dx}\\,dx}=uv-\\B{\\int v\\frac{du}{dx}\\,dx}'], { b: 0 }]);
D('exp-de', 'Why growth is exponential', 'must', '',
  ['The rate of change is proportional to the amount.', ['\\frac{dN}{dt}=k\\A{N}']],
  ['Separate the variables: divide by $N$ and multiply by $dt$.', ['\\int\\frac{1}{\\A{N}}\\,dN=\\int k\\,dt']],
  ['Integrate both sides. One constant is enough.', ['\\ln\\A{N}=kt+\\B{c}']],
  ['Undo the log, then split the power.', ['\\A{N}=e^{kt+\\B{c}}=\\B{e^{c}}e^{kt}']],
  ['$e^c$ is just a constant. Call it $A$. Put $t=0$ and you can see that $A$ is the starting amount.', ['\\A{N}=\\B{A}e^{kt}']]);
D('newton', 'The Newton–Raphson formula', 'see', 'newton',
  ['You want the root, where the curve crosses the axis. Start with a guess, $x_0$.', null],
  ['Go up to the curve. The height there is $f(x_0)$.', null, { up: 1 }],
  ['Slide down the tangent to the axis. Where it lands is $x_1$.', null, { t: 1, a: 1 }],
  ['The tangent, the height and the axis make a triangle. Its gradient is height over base.', ['f^\\prime(x_0)=\\frac{\\A{f(x_0)}}{\\B{x_0-x_1}}'], { b: 1 }],
  ['Rearrange to find $x_1$.', ['\\B{x_0-x_1}=\\frac{\\A{f(x_0)}}{f^\\prime(x_0)}\\quad\\Rightarrow\\quad x_1=x_0-\\frac{\\A{f(x_0)}}{f^\\prime(x_0)}']],
  ['Do it again from $x_1$. Each guess is closer than the last.', ['x_{n+1}=x_n-\\frac{f(x_n)}{f^\\prime(x_n)}'], { b: 0, u: 1 }]);
D('trapezium', 'The trapezium rule', 'see', 'trap',
  ['The area of a trapezium is half the sum of the parallel sides, times the distance between them.', ['\\tfrac12h(\\A{y_0}+\\B{y_1})'], { k: 1, one: 1, lab: 1 }],
  ['Do the same for the next strip. Its left side is the first one’s right side.', ['\\tfrac12h(\\A{y_0}+\\B{y_1})+\\tfrac12h(\\B{y_1}+\\C{y_2})'], { k: 2, one: 0 }],
  ['Add up all the strips and take out $\\frac h2$.', ['\\frac h2\\big[\\A{y_0}+\\B{y_1}+\\B{y_1}+\\C{y_2}+\\C{y_2}+y_3+y_3+\\D{y_4}\\big]'], { k: 4 }],
  ['The first and last heights appear once. Every other one appears twice.', ['\\frac h2\\big[(\\A{y_0}+\\D{y_4})+2(\\B{y_1}+\\C{y_2}+y_3)\\big]']]);
D('dist-3d', 'Distance in three dimensions', 'see', 'box',
  ['To get from $A$ to $B$ you go $x$ along, $y$ back and $z$ up. You want the straight-line distance.', null],
  ['First find the diagonal across the floor. $x$ and $y$ are at right angles.', ['\\A{d^2}=x^2+y^2'], { f: 1 }],
  ['Now $d$ and $z$ make another right-angled triangle, standing up.', ['AB^2=\\A{d^2}+z^2'], { v: 1 }],
  ['Put the first into the second.', ['AB=\\sqrt{\\A{x^2+y^2}+z^2}'], { f: 0 }]);
/* ---- Statistics ---- */
D('variance', 'Two ways to write the variance', 'see', '',
  ['Variance is the mean of the squared distances from the mean.', ['\\sigma^2=\\frac1n\\sum(x-\\bar x)^2']],
  ['Expand the bracket.', ['\\sigma^2=\\frac1n\\sum\\left(\\A{x^2}-\\B{2x\\bar x}+\\C{\\bar x^2}\\right)']],
  ['Add up each part separately. $\\bar x$ is a constant, so it comes outside the sum. Adding $\\bar x^2$ up $n$ times gives $n\\bar x^2$.', ['\\sigma^2=\\A{\\frac{\\sum x^2}{n}}-\\B{2\\bar x\\,\\frac{\\sum x}{n}}+\\C{\\frac{n\\bar x^2}{n}}']],
  ['$\\frac{\\sum x}{n}$ is the mean, so the middle part is $2\\bar x^2$.', ['\\sigma^2=\\A{\\frac{\\sum x^2}{n}}-\\B{2\\bar x^2}+\\C{\\bar x^2}']],
  ['That leaves the mean of the squares minus the square of the mean.', ['\\sigma^2=\\A{\\frac{\\sum x^2}{n}}-\\bar x^2']]);
D('addition-rule', 'The addition rule', 'see', 'addrule',
  ['You want the probability of $A$ or $B$ or both. Start with $A$.', ['\\A{P(A)}'], { a: 1 }],
  ['Add $B$. The overlap is now shaded twice.', ['\\A{P(A)}+\\B{P(B)}'], { b: 1, n: 1 }],
  ['It’s been counted twice, so take it away once.', ['P(A\\cup B)=\\A{P(A)}+\\B{P(B)}-P(A\\cap B)'], { n2: 1 }],
  ['If $A$ and $B$ are mutually exclusive there’s no overlap, so nothing needs to be taken away.', null]);
D('conditional', 'Conditional probability', 'see', 'cond',
  ['Here are $A$, $B$ and everything else.', null],
  ['You’re told that $B$ has happened. So nothing outside $B$ matters any more.', ['\\text{new total}=\\B{P(B)}'], { b: 1 }],
  ['Throw the rest away. $B$ is now everything there is.', null, { k: 1 }],
  ['The only part of $A$ still there is the overlap.', ['\\A{P(A\\cap B)}'], { l: 1 }],
  ['The probability is that part as a fraction of the new total.', ['P(A\\mid B)=\\frac{\\A{P(A\\cap B)}}{\\B{P(B)}}']]);
D('binomial-prob', 'The binomial formula', 'see', 'orders',
  ['Say you want exactly 3 successes in 5 tries. Here’s one way it could happen.', null, { n: 1 }],
  ['The tries are independent, so multiply the probabilities.', ['\\A{p\\times p\\times p}\\times\\B{(1-p)\\times(1-p)}=\\A{p^3}\\B{(1-p)^2}'], { pr: 1 }],
  ['But the successes could come in other orders. Each order has the same probability.', null, { n: 5 }],
  ['Choosing which 3 of the 5 tries succeed can be done in $\\binom53=10$ ways.', ['P(X=3)=\\C{\\binom53}\\A{p^3}\\B{(1-p)^2}'], { n: 10 }],
  ['It’s the same for any numbers.', ['P(X=r)=\\C{\\binom nr}\\A{p^r}\\B{(1-p)^{n-r}}']]);
/* ---- Mechanics ---- */
D('suvat', 'The suvat equations', 'must', 'vt',
  ['With constant acceleration, a velocity–time graph is a straight line from $u$ to $v$.', null],
  ['The gradient is the acceleration.', ['\\A{a}=\\frac{v-u}{t}\\quad\\Rightarrow\\quad v=u+\\A{a}t'], { g: 1 }],
  ['The area under the line is the displacement. It’s a trapezium with parallel sides $u$ and $v$.', ['s=\\tfrac12(u+\\B{v})t'], { g: 0, all: 1 }],
  ['Now cut the area into a rectangle and a triangle. The triangle’s height is $v-u$, which is $at$.', ['s=\\C{ut}+\\D{\\tfrac12at^2}'], { all: 0, r: 1, t: 1, g: 1 }],
  ['To get rid of $u$ instead, put $u=v-at$ into the last one.', ['s=(v-at)t+\\tfrac12at^2=vt-\\tfrac12at^2']],
  ['To get rid of $t$, use $t=\\frac{v-u}{a}$ in the trapezium formula.', ['s=\\tfrac12(v+u)\\times\\frac{(v-u)}{a}=\\frac{v^2-u^2}{2a}'], { r: 0, t: 0, all: 1 }],
  ['Rearrange.', ['v^2=u^2+2as']]);
const start = { t: 0, all: 0 };
D('proj-time', 'Time of flight', 'must', 'proj',
  ['A particle leaves level ground at speed $U$ and angle $\\theta$. Split its velocity into two parts.', ['\\text{horizontal: }U\\cos\\theta\\qquad\\text{vertical: }\\A{U\\sin\\theta}'], { ...start, u: 1 }],
  ['Only the vertical motion decides how long it stays up. Use $s=ut+\\frac12at^2$ with $a=-g$.', ['s=\\A{U\\sin\\theta}\\,t-\\tfrac12gt^2'], { u: 0, t: .3, v: 1, g: 1 }],
  ['It lands when it’s back at height 0.', ['0=\\A{U\\sin\\theta}\\,t-\\tfrac12gt^2'], { t: 1 }],
  ['Take out a factor of $t$.', ['0=t\\left(\\A{U\\sin\\theta}-\\tfrac12gt\\right)'], { v: 0, g: 0, all: 1 }],
  ['$t=0$ is the start, so the other one is the time of flight.', ['t=\\frac{2\\A{U\\sin\\theta}}{g}']]);
D('proj-range', 'Range', 'must', 'proj',
  ['Horizontally there’s no acceleration, so distance is speed × time.', ['R=\\A{U\\cos\\theta}\\times t'], { ...start, u: 1 }],
  ['Use the time of flight.', ['R=\\A{U\\cos\\theta}\\times\\B{\\frac{2U\\sin\\theta}{g}}'], { u: 0, t: 1, r: 1 }],
  ['Multiply out.', ['R=\\frac{U^2\\times\\C{2\\sin\\theta\\cos\\theta}}{g}']],
  ['Use the double angle formula.', ['R=\\frac{U^2\\C{\\sin2\\theta}}{g}']],
  ['The biggest that $\\sin2\\theta$ can be is 1, when $2\\theta=90^\\circ$. So 45° gives the greatest range.', ['R_{\\text{max}}=\\frac{U^2}{g}\\text{ at }\\theta=45^\\circ']]);
D('proj-height', 'Greatest height', 'must', 'proj',
  ['Follow the vertical velocity. It starts at $U\\sin\\theta$ and gravity reduces it.', ['v=\\A{U\\sin\\theta}-gt'], { ...start, v: 1 }],
  ['At the highest point, the vertical velocity is 0. The horizontal velocity hasn’t changed.', ['v=0'], { t: .5, hh: 1 }],
  ['You don’t need the time, so use $v^2=u^2+2as$ with $a=-g$.', ['0=(\\A{U\\sin\\theta})^2-2g\\B{H}']],
  ['Rearrange.', ['\\B{H}=\\frac{\\A{U^2\\sin^2\\theta}}{2g}']]);
D('proj-path', 'The equation of the path', 'must', 'proj',
  ['At time $t$ the particle is $x$ along and $y$ up.', ['x=U\\cos\\theta\\,t\\qquad y=U\\sin\\theta\\,\\A{t}-\\tfrac12g\\A{t}^2'], { ...start, t: .32, xy: 1 }],
  ['Make $t$ the subject of the horizontal equation.', ['\\A{t}=\\frac{x}{U\\cos\\theta}'], { t: .7 }],
  ['Put it into the vertical equation.', ['y=U\\sin\\theta\\left(\\A{\\frac{x}{U\\cos\\theta}}\\right)-\\tfrac12g\\left(\\A{\\frac{x}{U\\cos\\theta}}\\right)^2']],
  ['Simplify. $\\frac{\\sin\\theta}{\\cos\\theta}=\\tan\\theta$.', ['y=x\\tan\\theta-\\frac{gx^2}{2U^2\\cos^2\\theta}'], { xy: 0, all: 1, t: 1 }],
  ['It’s a quadratic in $x$ with a negative $x^2$ term, so the path is a parabola.', null]);
D('pulley', 'Two masses over a pulley', 'must', 'pulley',
  ['A string joins masses $M$ and $m$ over a smooth pulley, with $M$ heavier. The tension is the same on both sides.', null, { f: 1 }],
  ['$M$ goes down and $m$ goes up, with the same acceleration.', null, { a: 1, d: 1 }],
  ['Write $F=ma$ for $M$, with down as positive.', ['Mg-\\A{T}=Ma']],
  ['Write $F=ma$ for $m$, with up as positive.', ['\\A{T}-mg=ma']],
  ['Add the two equations. The tension cancels.', ['Mg-mg=Ma+ma']],
  ['Factorise and divide.', ['a=\\frac{(M-m)g}{M+m}']]);
D('slope-weight', 'Splitting the weight on a slope', 'see', 'slope',
  ['The weight $mg$ acts straight down. But the block can only move along the slope.', null, { th: .5, w: 1 }],
  ['So split the weight into a part along the slope and a part into it.', null, { c: 1 }],
  ['The angle between the weight and the line into the slope is $\\theta$, the same as the angle of the slope.', null, { k: 1 }],
  ['The part next to the angle is cos. The part opposite it is sin.', ['\\text{into the slope: }mg\\cos\\theta\\qquad\\text{down the slope: }mg\\sin\\theta']],
  ['Check it: flatten the slope and the part along it disappears, just as $\\sin0=0$ says.', null, { th: .06 }]);
D('mu-tan', 'When a block is about to slip', 'must', 'slope',
  ['A block rests on a rough slope. Three forces act: its weight, the reaction $R$ and friction $F$.', null, { th: .3, w: 1, n: 1, f: 1 }],
  ['Tilt the slope until the block is just about to slip. Friction is now as big as it can be.', ['F=\\A{\\mu}R'], { th: .56 }],
  ['Balance the forces into the slope, then along it.', ['R=\\B{mg\\cos\\theta}\\qquad F=\\C{mg\\sin\\theta}']],
  ['Put them together.', ['\\C{mg\\sin\\theta}=\\A{\\mu}\\,\\B{mg\\cos\\theta}']],
  ['The $mg$ cancels, so the mass makes no difference.', ['\\A{\\mu}=\\frac{\\sin\\theta}{\\cos\\theta}=\\tan\\theta']],
  ['Any steeper and it slides.', null, { th: .64, s: 1 }]);
D('moment-angle', 'Moment of a force at an angle', 'see', 'moment',
  ['A force $F$ acts on a rod at an angle $\\theta$, a distance $x$ from the pivot.', null],
  ['The moment uses the **perpendicular** distance, so extend the line of the force backwards.', null, { l: 1 }],
  ['Draw the shortest distance, $d$, from the pivot to that line.', ['\\text{moment}=F\\times\\A{d}'], { d: 1 }],
  ['$d$ is opposite $\\theta$ in a right-angled triangle with hypotenuse $x$.', ['\\A{d}=x\\sin\\theta']],
  ['Put that in.', ['\\text{moment}=F\\A{x\\sin\\theta}']]);
D('ladder', 'A ladder about to slip', 'must', 'ladder',
  ['A uniform ladder of length $l$ and weight $W$ leans on a smooth wall. The weight acts at the middle.', null, { w: 1 }],
  ['The ground pushes up with $R$, and friction $F$ stops the foot from sliding away.', null, { r: 1, f: 1 }],
  ['The wall is smooth, so it only pushes straight out, with $N$.', null, { n: 1 }],
  ['Balance up and down, then across.', ['R=W\\qquad F=\\A{N}']],
  ['Take moments about the foot. $R$ and $F$ act there, so they have no moment.', ['\\A{N}\\times l\\sin\\theta=W\\times\\tfrac12l\\cos\\theta'], { m: 1 }],
  ['Solve for $N$. The length cancels.', ['\\A{N}=\\frac{W}{2\\tan\\theta}']],
  ['About to slip means $F=\\mu R$.', ['\\frac{W}{2\\tan\\theta}=\\mu W\\quad\\Rightarrow\\quad\\mu=\\frac{1}{2\\tan\\theta}']]);

export function derive(id) {
  const d = DERIVE[id]; if (!d) throw new Error('No derivation ' + id); if (used.has(id)) throw new Error(id + ' is used twice'); used.add(id);
  let svg = '';
  if (d.scene) { if (!DVS[d.scene]) throw new Error('No scene ' + d.scene); const all = {}; d.steps.forEach(s => Object.keys(s[2] || {}).forEach(k => all[k] = 0)); svg = `<div class="dv-p"><svg viewBox="0 0 480 270" data-s="${d.scene}" aria-hidden="true">${DVS[d.scene]({ ...all, ...d.steps[0][2] })}</svg></div>`; if (/NaN|undefined/.test(svg)) throw new Error(`${id}: the picture has a gap in it`); }
  return `<section class="dv" id="dv-${id}" aria-label="Derivation: ${d.title}"><p class="dv-t"><strong>${d.title}</strong><span>${d.need === 'must' ? 'You can be asked for this' : 'Worth understanding'}</span></p>${svg}<ol class="dv-s">${d.steps.map(([t, m, p]) => `<li${p ? ` data-p='${JSON.stringify(p)}'` : ''}><p>${inline(t)}</p>${(m || []).map(tex).join('')}</li>`).join('')}</ol></section>`;
}
export const unusedDerivations = () => Object.keys(DERIVE).filter(i => !used.has(i));
