---
id: differentiation
title: Differentiation
short: Differentiation
ref: 7.1–7.3
level: Year 1
needs: gcse-number, gcse-graphs
blurb: Gradients of curves, tangents, stationary points and optimisation.
---
## First principles
>> To find how steep a curve is at a point, draw a straight line to another point close by and find its gradient. Then slide the second point closer and closer. The gradient settles down to one number.
<< gradient, function
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$$

[[fig:derive first-x2]]

::: mistake Setting *h* to 0 too soon
You can't put $h=0$ straight in, because you'd get $\frac00$. Simplify until the $h$ on the bottom cancels.
:::

You need to be able to do this for small powers of $x$, such as $x^2$ and $x^3$.

[[fig:derive first-x3]]

## Differentiating powers of x
>> Bring the power down to the front, then take 1 off the power. $x^3$ becomes $3x^2$. A constant doesn't change, so it disappears.
<< deriv, index
$$y=ax^n\quad\Rightarrow\quad\frac{dy}{dx}=anx^{n-1}$$

Rewrite everything as powers of $x$ first. You can't differentiate the top and bottom of a fraction separately.

::: worked Rewrite, then differentiate
$$y=\frac{x^3+4}{x}=x^2+4x^{-1}\quad\Rightarrow\quad\frac{dy}{dx}=2x-4x^{-2}=2x-\frac{4}{x^2}$$
:::

## Tangents and normals
>> The tangent is the straight line that just touches the curve and has the same steepness. The normal is at right angles to it.
<< deriv, line
1. Differentiate and put in the $x$-value to get the gradient, $m$.
2. Put the $x$-value into the **original** equation to get $y$.
3. Use $y-y_1=m(x-x_1)$. For the normal, use gradient $-\frac1m$.

## Stationary points
>> At the top of a hill or the bottom of a valley, the ground is flat for a moment. So set the gradient to 0 and solve.
>> To tell which it is, look at how the gradient is changing. In a valley it goes from downhill to uphill.
<< statpt, quad
Solve $\frac{dy}{dx}=0$. Then use the second derivative:

| $\frac{d^2y}{dx^2}$ | Type |
|---|---|
| Positive | Minimum |
| Negative | Maximum |
| Zero | Can't tell, so check the gradient on each side |

- The function is **increasing** where $\frac{dy}{dx}>0$ and **decreasing** where $\frac{dy}{dx}<0$.
- The curve is **convex** (like a smile) where $\frac{d^2y}{dx^2}>0$ and **concave** (like a frown) where it's negative.
- A **point of inflection** is where it changes from one to the other. $\frac{d^2y}{dx^2}$ is 0 there and changes sign.

[[fig:plot -3 3 -20 22 | f x^3-6x+3 | p -1.414 8.657 ^max | p 1.414 -2.657 _min | p 0 3 >inflection | alt A cubic with a maximum on the left, a minimum on the right and a point of inflection halfway between]]

## Optimisation
>> "Biggest volume" and "least material" are questions about the top or bottom of a curve. Write what you want as a formula with one letter, then find where its gradient is 0.
<< statpt, rearrange
1. Write a formula for the quantity you want.
2. Use the other fact in the question to remove one variable.
3. Differentiate and solve $=0$.
4. Use the second derivative to prove it's a maximum or minimum.
5. Answer the question, with units.

=== cards
Definition of $f'(x)$ from first principles :: $\displaystyle\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$
Derivative of $ax^n$ :: $anx^{n-1}$
Gradient of the normal if the tangent has gradient $m$ :: $-\dfrac1m$
Condition for a stationary point :: $\dfrac{dy}{dx}=0$
$\frac{d^2y}{dx^2}>0$ at a stationary point :: It's a minimum
$\frac{d^2y}{dx^2}<0$ at a stationary point :: It's a maximum
When is a function increasing? :: When $\dfrac{dy}{dx}>0$
What happens at a point of inflection? :: The second derivative is 0 and changes sign
A curve is concave. What is true about the second derivative? :: It's negative
Derivative of $\sqrt x$ :: $\dfrac{1}{2\sqrt x}$

=== questions
? What is the derivative of $\frac{3}{x^2}$?
* $-\frac{6}{x^3}$
- $\frac{3}{2x}$
- $-\frac{6}{x}$
- $\frac{6}{x^3}$
! $3x^{-2}$ becomes $-6x^{-3}$.
> Write it as $3x^{-2}$.

? At $x=2$, $\frac{dy}{dx}=0$ and $\frac{d^2y}{dx^2}=-5$. What is at $x=2$?
* A maximum
- A minimum
- A point of inflection
- A root
! A negative second derivative at a stationary point means a maximum.
> Negative is a frown.

? For which values of $x$ is $y=x^2-8x+1$ decreasing?
* $x<4$
- $x>4$
- $x<8$
- $0<x<8$
! $\frac{dy}{dx}=2x-8<0$ when $x<4$.
> Solve $\frac{dy}{dx}<0$.

f? [3] Differentiate $y=4x^3-\frac{6}{x}+5\sqrt x$.
= 12x^2+6x^(-2)+(5/2)x^(-1/2) ;; $12x^2+\frac{6}{x^2}+\frac{5}{2\sqrt x}$
% D 4x^3-6/x+5sqrt(x)
! $y=4x^3-6x^{-1}+5x^{1/2}$
> Write every term as a power of $x$.

f? [4] Differentiate $y=\frac{(x+2)^2}{x}$.
= 1-4/x^2
% D (x+2)^2/x
! $y=x+4+4x^{-1}$, so $\frac{dy}{dx}=1-4x^{-2}$
> Expand and divide before you differentiate.

f? [4] Find the equation of the tangent to $y=x^3-2x$ at the point where $x=2$. Give the expression for $y$.
= 10x-16
% E 10(x-2)+4
! $\frac{dy}{dx}=3x^2-2=10$ at $x=2$, and $y=4$.
! $y-4=10(x-2)$
> You need the gradient and the $y$-value at $x=2$.

#? [4] Find the $x$-coordinate of the minimum point of $y=x^3-3x^2-9x+2$.
= 3 ;; R(x=>3*x*x-6*x-9,0,9)
! $3x^2-6x-9=3(x-3)(x+1)=0$
! $\frac{d^2y}{dx^2}=6x-6$, which is $12$ at $x=3$, so that's the minimum.
> There are two stationary points. Test both.

#? [3] The curve $y=x^3-6x^2+5$ has a point of inflection. Find its $x$-coordinate.
= 2 ;; 2
! $\frac{d^2y}{dx^2}=6x-12=0$ at $x=2$, and it changes sign there.
> Set the second derivative to 0.

#? [4] $y=2x^2+\frac{k}{x}$ has a stationary point at $x=3$. Find $k$.
= 108 ;; 4*27
! $\frac{dy}{dx}=4x-\frac{k}{x^2}=0$ at $x=3$: $12=\frac k9$
> The derivative is 0 when $x=3$.

@? [4] Prove from first principles that the derivative of $x^3$ is $3x^2$.
+ Forms $\frac{(x+h)^3-x^3}{h}$
+ Expands $(x+h)^3=x^3+3x^2h+3xh^2+h^3$
+ Simplifies to $3x^2+3xh+h^2$
+ States that as $h\to0$ this tends to $3x^2$
! Write "limit as $h\to0$" and don't put $=0$ halfway through.
> Expand $(x+h)^3$ first.

@? [7] An open box has a square base of side $x$ cm and height $h$ cm. Its volume is 500 cm³. Show that its surface area is $S=x^2+\frac{2000}{x}$, find the value of $x$ that makes $S$ least, and prove that it's a minimum.
+ $x^2h=500$, so $h=\frac{500}{x^2}$
+ $S=x^2+4xh$, because there is no lid, which gives $S=x^2+\frac{2000}{x}$
+ $\frac{dS}{dx}=2x-\frac{2000}{x^2}$
+ Sets it to 0 to get $x^3=1000$
+ $x=10$
+ $\frac{d^2S}{dx^2}=2+\frac{4000}{x^3}$
+ At $x=10$ this is $6>0$, so it's a minimum
! The least surface area is 300 cm².
> Use the volume to replace $h$.
