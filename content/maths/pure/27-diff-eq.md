---
id: differential-equations
title: Differential equations
short: Differential equations
ref: 7.6, 8.7, 8.8
level: Year 2
needs: gcse-ratio, gcse-algebra
blurb: Writing equations about rates of change, and solving them by separating the variables.
---
## Writing a differential equation
>> A differential equation is a sentence about how fast something changes. "The rate of cooling is proportional to how hot it is" becomes $\frac{dT}{dt}=-kT$.
<< deriv, proportion
| Words | Maths |
|---|---|
| "the rate of change of $N$" | $\frac{dN}{dt}$ |
| "is proportional to $N$" | $=kN$ |
| "is inversely proportional to $N$" | $=\frac kN$ |
| "decreases" | put in a minus sign, with $k>0$ |

If you know two rates, link them with the chain rule first.

## Separating the variables
>> Put everything with $y$ on one side with $dy$, and everything with $x$ on the other with $dx$. Then integrate both sides.
<< integ, plusc, ln
$$\frac{dy}{dx}=f(x)g(y)\quad\Rightarrow\quad\int\frac{1}{g(y)}\,dy=\int f(x)\,dx$$

You only need one $+c$. This gives the **general solution**. Use a known point to find $c$, which gives a **particular solution**.

::: worked A particular solution
$\frac{dy}{dx}=\frac{x}{y}$ and $y=3$ when $x=1$.

$$\int y\,dy=\int x\,dx\quad\Rightarrow\quad\frac{y^2}{2}=\frac{x^2}{2}+c$$

$\frac92=\frac12+c$, so $c=4$ and $y^2=x^2+8$.
:::

::: mistake Adding c at the end
Put $+c$ in as soon as you integrate. If you make $y$ the subject first and then add $c$, the answer is wrong.
:::

## Exponential solutions
>> When the rate is proportional to the amount, you integrate $\frac1y$, which gives a log. Undoing the log turns the $+c$ into a number that multiplies.
<< ln, e
$$\frac{dN}{dt}=kN\quad\Rightarrow\quad\ln N=kt+c\quad\Rightarrow\quad N=e^{kt+c}=Ae^{kt}$$

[[fig:derive exp-de]]

::: worked Newton's law of cooling
$\frac{dT}{dt}=-k(T-20)$, with $T=80$ when $t=0$.

$$\int\frac{1}{T-20}\,dT=\int-k\,dt\quad\Rightarrow\quad\ln(T-20)=-kt+c$$
$$T-20=Ae^{-kt}\quad\Rightarrow\quad T=20+60e^{-kt}$$
:::

## Interpreting the solution
>> Check that it makes sense. What happens at the start? What happens after a very long time? Does the real thing behave like that?
<< limits, e
- Put in $t=0$ to check the start.
- Let $t\to\infty$ to see the long-term value.
- Say when the model stops being sensible, such as when a depth would be negative.

=== cards
"The rate of change of $P$ is proportional to $P$" :: $\dfrac{dP}{dt}=kP$
What does separating the variables mean? :: Getting all the $y$ terms with $dy$ and all the $x$ terms with $dx$
General solution :: One that still has an unknown constant in it
Particular solution :: One where the constant has been found from a known point
Solution of $\dfrac{dN}{dt}=kN$ :: $N=Ae^{kt}$
When do you add $+c$? :: As soon as you integrate
$e^{kt+c}$ rewritten :: $Ae^{kt}$ with $A=e^c$

=== questions
? A tank empties at a rate proportional to the square root of its depth, $h$. Which equation says this, with $k>0$?
* $\frac{dh}{dt}=-k\sqrt h$
- $\frac{dh}{dt}=k\sqrt h$
- $\frac{dh}{dt}=-\frac{k}{\sqrt h}$
- $h=-k\sqrt t$
! The depth is falling, so the rate is negative.
> Is $h$ going up or down?

? What is the first step in solving $\frac{dy}{dx}=xy$?
* $\int\frac1y\,dy=\int x\,dx$
- $\int y\,dy=\int x\,dx$
- $y=\int xy\,dx$
- $\int\frac1y\,dy=\int\frac1x\,dx$
! Divide by $y$ and multiply by $dx$.
> All the $y$s go on the left.

? $T=15+70e^{-0.04t}$. What does $T$ approach?
* 15
- 85
- 70
- 0
! The exponential part dies away.
> Let $t$ be huge.

#? [4] $\frac{dy}{dx}=6x^2y$ and $y=5$ when $x=0$. Find $y$ when $x=0.5$, to 3 significant figures.
= 6.42 ;; 5*exp(.25)
! $\ln y=2x^3+\ln5$, so $y=5e^{2x^3}$
! $5e^{0.25}=6.42$
> Separate, integrate, then find $c$.

#? [5] $\frac{dP}{dt}=kP$. $P=300$ when $t=0$ and $P=420$ when $t=5$. Find $P$ when $t=12$, to 3 significant figures.
= 673 ;; 300*(1.4)**(12/5)
! $P=300e^{kt}$ and $e^{5k}=1.4$
! $k=0.0673$, so $P=300e^{12k}=673$
> The solution is $P=Ae^{kt}$.

#? [5] $\frac{dy}{dx}=2y^2x$ and $y=1$ when $x=0$. Find $y$ when $x=0.5$, as a fraction.
= 4/3 ;; 1/(1-.25)
! $-\frac1y=x^2+c$, and $c=-1$
! $y=\frac{1}{1-x^2}$
> $\int y^{-2}\,dy$

f? [5] $\frac{dy}{dx}=y\cos x$ and $y=2$ when $x=0$. Find $y$ in terms of $x$.
= 2e^(sin(x))
% E 2e^(sin(x))
! $\ln y=\sin x+c$, and $c=\ln2$
> Divide by $y$ first.

@? [7] Water leaks from a tank so that $\frac{dh}{dt}=-0.1\sqrt h$, where $h$ is the depth in metres after $t$ minutes. The depth is 4 m at the start. Find the time taken for the tank to empty.
+ $\int h^{-\frac12}\,dh=\int-0.1\,dt$
+ $2\sqrt h=-0.1t+c$
+ $h=4$ when $t=0$, so $c=4$
+ $2\sqrt h=4-0.1t$
+ Empty when $h=0$
+ $0.1t=4$
+ $t=40$ minutes
! After 40 minutes the equation stops making sense, because the tank is empty.
> $\int h^{-\frac12}\,dh=2h^{\frac12}$

@? [8] A population $P$ thousand satisfies $\frac{dP}{dt}=\frac{1}{10}P(5-P)$ and $P=1$ when $t=0$. Show that $P=\frac{5}{1+4e^{-0.5t}}$ and say what happens in the long term.
+ $\int\frac{1}{P(5-P)}\,dP=\int\frac{1}{10}\,dt$
+ $\frac{1}{P(5-P)}=\frac15\left(\frac1P+\frac{1}{5-P}\right)$
+ $\frac15\big(\ln P-\ln(5-P)\big)=\frac{t}{10}+c$
+ $t=0$: $c=\frac15\ln\frac14$
+ $\ln\frac{4P}{5-P}=\frac t2$
+ $4P=(5-P)e^{0.5t}$
+ $P(4+e^{0.5t})=5e^{0.5t}$, then divides by $e^{0.5t}$
+ $P$ approaches 5 thousand
! $\int\frac{1}{5-P}\,dP=-\ln(5-P)$. The minus sign is easy to miss.
> Partial fractions first.
