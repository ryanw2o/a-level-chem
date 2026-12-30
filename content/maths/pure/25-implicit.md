---
id: implicit-parametric
title: Implicit and parametric differentiation
short: Implicit differentiation
ref: 7.5
level: Year 2
needs: gcse-algebra, gcse-graphs
blurb: Finding gradients when y isn't the subject, and linking rates of change.
---
## Implicit differentiation
>> Sometimes $x$ and $y$ are tangled together, as in $x^2+y^2=25$. Differentiate each piece as it stands. Whenever you differentiate a piece with $y$ in it, stick $\frac{dy}{dx}$ on the end.
<< chain, deriv, rearrange
$$\frac{d}{dx}\big(f(y)\big)=f'(y)\frac{dy}{dx}$$

That's the chain rule. For a mixed term, use the product rule: $\frac{d}{dx}(xy)=x\frac{dy}{dx}+y$.

::: worked Differentiate, then collect
$x^2+3xy+y^2=11$

$$2x+3x\frac{dy}{dx}+3y+2y\frac{dy}{dx}=0$$
$$\frac{dy}{dx}=-\frac{2x+3y}{3x+2y}$$
:::

::: mistake Forgetting the right-hand side
A constant differentiates to 0. $x^2+y^2=25$ becomes $2x+2y\frac{dy}{dx}=0$, not $=25$.
:::

To find where the tangent is **horizontal**, set the top of $\frac{dy}{dx}$ to 0. Where it's **vertical**, the bottom is 0. Then use the original equation as well.

## Parametric differentiation
>> You know how fast $y$ changes with $t$, and how fast $x$ changes with $t$. Divide one by the other and the $t$ part cancels out.
<< deriv, chain
$$\frac{dy}{dx}=\frac{dy}{dt}\div\frac{dx}{dt}$$

::: worked A tangent
$x=t^2$, $y=t^3-3t$. At $t=2$:

$\frac{dy}{dx}=\frac{3t^2-3}{2t}=\frac94$, and the point is $(4,2)$.

$y-2=\frac94(x-4)$
:::

## Connected rates of change
>> A balloon is being blown up. You know how fast its volume grows and you want to know how fast its radius grows. The chain rule links them, like a chain of fractions that cancel.
<< chain
$$\frac{dr}{dt}=\frac{dr}{dV}\times\frac{dV}{dt}$$

::: worked A balloon
Air goes into a sphere at 50 cm³ s⁻¹. How fast is the radius growing when $r=5$ cm?

$V=\frac43\pi r^3$, so $\frac{dV}{dr}=4\pi r^2=100\pi$

$$\frac{dr}{dt}=\frac{1}{100\pi}\times50=0.159\text{ cm s}^{-1}$$
:::

Write what you know, what you want, and the link between them, before you do any calculating. "Decreasing at 3" means the rate is $-3$.

=== cards
Differentiate $y^3$ with respect to $x$ :: $3y^2\dfrac{dy}{dx}$
Differentiate $xy$ with respect to $x$ :: $x\dfrac{dy}{dx}+y$
$\dfrac{dy}{dx}$ for a parametric curve :: $\dfrac{dy}{dt}\div\dfrac{dx}{dt}$
When is a tangent horizontal? :: When the top of $\dfrac{dy}{dx}$ is 0
When is a tangent vertical? :: When the bottom of $\dfrac{dy}{dx}$ is 0
$\dfrac{dr}{dt}$ from $\dfrac{dV}{dt}$ :: $\dfrac{dr}{dV}\times\dfrac{dV}{dt}$
$\dfrac{dr}{dV}$ from $\dfrac{dV}{dr}$ :: $\dfrac{1}{\frac{dV}{dr}}$
Differentiate $e^y$ with respect to $x$ :: $e^y\dfrac{dy}{dx}$

=== questions
? What do you get when you differentiate $\sin y$ with respect to $x$?
* $\cos y\frac{dy}{dx}$
- $\cos y$
- $\cos x\frac{dy}{dx}$
- $-\cos y\frac{dy}{dx}$
! Differentiate as if $y$ were the variable, then multiply by $\frac{dy}{dx}$.
> Chain rule.

? $x=\cos t$, $y=\sin t$. What is $\frac{dy}{dx}$?
* $-\cot t$
- $\cot t$
- $-\tan t$
- $\tan t$
! $\frac{\cos t}{-\sin t}$
> Divide $\frac{dy}{dt}$ by $\frac{dx}{dt}$.

? The side of a cube grows at 2 cm s⁻¹. How fast does the volume grow when the side is 3 cm?
* 54 cm³ s⁻¹
- 27 cm³ s⁻¹
- 18 cm³ s⁻¹
- 8 cm³ s⁻¹
! $3x^2\times2=27\times2$
> $\frac{dV}{dt}=\frac{dV}{dx}\times\frac{dx}{dt}$

#? [4] Find the gradient of $x^2+2y^2=22$ at the point $(2,3)$.
= -1/3 ;; -2/6
! $2x+4y\frac{dy}{dx}=0$, so $\frac{dy}{dx}=-\frac{x}{2y}$
> Differentiate every term.

#? [5] Find the gradient of $x^2y+y^3=10$ at the point $(1,2)$.
= -4/13 ;; -4/13
! $2xy+x^2\frac{dy}{dx}+3y^2\frac{dy}{dx}=0$
! $4+13\frac{dy}{dx}=0$
> $x^2y$ needs the product rule.

#? [3] $x=3t^2$, $y=t^3-12t$. Find the positive value of $t$ where the tangent is horizontal.
= 2 ;; 2
! $\frac{dy}{dt}=3t^2-12=0$
> The top of $\frac{dy}{dx}$ is 0.

#? [4] The area of a circle grows at 12 cm² s⁻¹. Find the rate at which the radius grows when it's 4 cm. Give your answer to 3 significant figures.
= 0.477 cm s⁻¹ ;; 12/(8*PI)
! $\frac{dA}{dr}=2\pi r=8\pi$, so $\frac{dr}{dt}=\frac{12}{8\pi}$
> Link the rates with $\frac{dA}{dr}$.

f? [4] $x=e^{2t}$, $y=t^2+t$. Find $\frac{dy}{dx}$ in terms of $t$.
= (2t+1)/(2e^(2t))
% E (2t+1)/(2e^(2t))
! $\frac{dy}{dt}=2t+1$ and $\frac{dx}{dt}=2e^{2t}$
> Differentiate each one with respect to $t$.

@? [6] The curve $x^2+xy+y^2=12$ has two points where the tangent is horizontal. Find them.
+ $2x+x\frac{dy}{dx}+y+2y\frac{dy}{dx}=0$
+ $\frac{dy}{dx}=-\frac{2x+y}{x+2y}$
+ $2x+y=0$, so $y=-2x$
+ $x^2-2x^2+4x^2=12$
+ $x=\pm2$
+ $(2,-4)$ and $(-2,4)$
! You need both the gradient condition and the original equation.
> Set the top of $\frac{dy}{dx}$ to 0.

@? [6] A cone-shaped tank has its point at the bottom. Its height is always twice the radius of the water surface. Water flows in at 0.3 m³ per minute. Find how fast the depth is rising when the water is 1.2 m deep.
+ $r=\frac h2$
+ $V=\frac13\pi\left(\frac h2\right)^2h=\frac{\pi h^3}{12}$
+ $\frac{dV}{dh}=\frac{\pi h^2}{4}$
+ $\frac{dh}{dt}=\frac{dh}{dV}\times\frac{dV}{dt}$
+ $=\frac{4}{\pi(1.44)}\times0.3$
+ $=0.265$ m per minute
! Get $V$ in terms of $h$ only before you differentiate.
> Replace $r$ using $h=2r$.
