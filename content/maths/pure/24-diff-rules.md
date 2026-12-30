---
id: differentiation-rules
title: Differentiation rules
short: Differentiation rules
ref: 7.1–7.4
level: Year 2
needs: gcse-algebra, gcse-trig
blurb: The chain, product and quotient rules, and the derivatives of trig, exponential and log functions.
---
## Standard derivatives
>> These are facts to learn. $e^x$ stays the same. $\sin$ becomes $\cos$, and $\cos$ becomes $-\sin$. A number multiplying $x$ inside comes out to the front.
<< deriv, e, radian
| $y$ | $\frac{dy}{dx}$ |
|---|---|
| $e^{kx}$ | $ke^{kx}$ |
| $\ln x$ | $\frac1x$ |
| $a^{kx}$ | $ka^{kx}\ln a$ |
| $\sin kx$ | $k\cos kx$ |
| $\cos kx$ | $-k\sin kx$ |
| $\tan kx$ | $k\sec^2kx$ |

$\ln(kx)$ also differentiates to $\frac1x$, because $\ln(kx)=\ln k+\ln x$.

You must be able to prove the sine and cosine results from first principles.

[[fig:derive first-sin]]

[[fig:derive first-cos]]

[[fig:derive ax-deriv]]

## The chain rule
>> Use it when there's a function inside another function, like $(3x+1)^5$. Differentiate the outside and leave the inside alone. Then multiply by the derivative of the inside.
<< chain, deriv
$$\frac{dy}{dx}=\frac{dy}{du}\times\frac{du}{dx}$$

::: worked Spotting the inside
$y=(x^2+3)^4$: $\frac{dy}{dx}=4(x^2+3)^3\times2x=8x(x^2+3)^3$

$y=\sin^3x=(\sin x)^3$: $\frac{dy}{dx}=3\sin^2x\cos x$

$y=\ln(x^2+1)$: $\frac{dy}{dx}=\frac{2x}{x^2+1}$
:::

A useful fact that comes with it: $\frac{dy}{dx}=\frac{1}{\frac{dx}{dy}}$. Use it when $x$ is given in terms of $y$.

## The product and quotient rules
>> If two things that both contain $x$ are multiplied, you can't just differentiate each one. Leave the first and differentiate the second, then leave the second and differentiate the first, and add.
<< deriv, chain, fraction
$$\frac{d}{dx}(uv)=u\frac{dv}{dx}+v\frac{du}{dx}\qquad\frac{d}{dx}\left(\frac uv\right)=\frac{v\frac{du}{dx}-u\frac{dv}{dx}}{v^2}$$

The quotient rule is in the booklet. The product rule isn't.

[[fig:derive product-rule]]

::: worked Product, then factorise
$$y=x^2e^{3x}\quad\Rightarrow\quad\frac{dy}{dx}=x^2(3e^{3x})+2xe^{3x}=xe^{3x}(3x+2)$$

Factorising straight away makes $\frac{dy}{dx}=0$ easy to solve.
:::

::: mistake Quotient order
It's $v\,u'$ **minus** $u\,v'$. Swapping them changes the sign of the answer.
:::

## Derivatives of sec, cosec and cot
>> You don't have to know these by heart, because you can write each one as a fraction and use the quotient or chain rule.
<< chain, siden
$$\sec x\to\sec x\tan x\qquad\operatorname{cosec}x\to-\operatorname{cosec}x\cot x\qquad\cot x\to-\operatorname{cosec}^2x$$

These are in the booklet, with $k$ included. You could be asked to show them.

[[fig:derive tan-deriv]]

=== cards
Derivative of $\sin kx$ :: $k\cos kx$
Derivative of $\cos kx$ :: $-k\sin kx$
Derivative of $\tan kx$ :: $k\sec^2kx$
Derivative of $\ln x$ :: $\dfrac1x$
Derivative of $a^x$ :: $a^x\ln a$
Chain rule :: $\dfrac{dy}{dx}=\dfrac{dy}{du}\times\dfrac{du}{dx}$
Product rule :: $u\dfrac{dv}{dx}+v\dfrac{du}{dx}$
Quotient rule :: $\dfrac{v\frac{du}{dx}-u\frac{dv}{dx}}{v^2}$
Derivative of $\ln f(x)$ :: $\dfrac{f'(x)}{f(x)}$
Derivative of $e^{f(x)}$ :: $f'(x)e^{f(x)}$
$\dfrac{dy}{dx}$ in terms of $\dfrac{dx}{dy}$ :: $\dfrac{1}{\frac{dx}{dy}}$
Two limits used to prove that $\sin x$ differentiates to $\cos x$ :: $\dfrac{\sin h}{h}\to1$ and $\dfrac{\cos h-1}{h}\to0$ as $h\to0$

=== questions
? What is the derivative of $\ln(5x)$?
* $\frac1x$
- $\frac5x$
- $\frac{1}{5x}$
- $5\ln x$
! $\frac{5}{5x}=\frac1x$
> $\ln5x=\ln5+\ln x$

? What is the derivative of $\cos^2x$?
* $-2\sin x\cos x$
- $2\cos x$
- $-\sin^2x$
- $2\sin x\cos x$
! $2\cos x\times(-\sin x)$
> It's $(\cos x)^2$.

? What is the derivative of $2^x$?
* $2^x\ln2$
- $x2^{x-1}$
- $2^x$
- $\frac{2^x}{\ln2}$
! $2^x=e^{x\ln2}$
> The power rule only works when $x$ is the base.

f? [2] Differentiate $y=(4x-1)^6$.
= 24(4x-1)^5
% D (4x-1)^6
! $6(4x-1)^5\times4$
> Multiply by the derivative of the bracket.

f? [3] Differentiate $y=x^3\sin2x$.
= 3x^2 sin(2x)+2x^3 cos(2x)
% D x^3 sin(2x)
! $u=x^3$, $v=\sin2x$
> Product rule.

f? [3] Differentiate $y=\frac{\ln x}{x^2}$.
= (1-2ln(x))/x^3
% D ln(x)/x^2
! $\frac{x^2\times\frac1x-2x\ln x}{x^4}=\frac{1-2\ln x}{x^3}$
> Quotient rule, then cancel an $x$.

f? [3] Differentiate $y=e^{x^2-3x}$.
= (2x-3)e^(x^2-3x)
% D e^(x^2-3x)
! The derivative of the power goes to the front.
> What is the derivative of $x^2-3x$?

#? [4] Find the $x$-coordinate of the stationary point of $y=xe^{-4x}$.
= 1/4 ;; 1/4
! $\frac{dy}{dx}=e^{-4x}(1-4x)=0$
> $e^{-4x}$ is never 0.

#? [4] $x=y^3+2y$. Find $\frac{dy}{dx}$ at the point where $y=1$.
= 1/5 ;; 1/5
! $\frac{dx}{dy}=3y^2+2=5$
> Find $\frac{dx}{dy}$ and turn it over.

@? [5] Prove from first principles that the derivative of $\sin x$ is $\cos x$. You may use $\frac{\sin h}{h}\to1$ and $\frac{\cos h-1}{h}\to0$ as $h\to0$.
+ $\frac{\sin(x+h)-\sin x}{h}$
+ $=\frac{\sin x\cos h+\cos x\sin h-\sin x}{h}$
+ $=\sin x\left(\frac{\cos h-1}{h}\right)+\cos x\left(\frac{\sin h}{h}\right)$
+ Takes the limit as $h\to0$: $\sin x\times0+\cos x\times1$
+ $=\cos x$
! Group the two $\sin x$ terms together.
> Expand $\sin(x+h)$.

@? [4] Show that the derivative of $\sec x$ is $\sec x\tan x$.
+ $\sec x=(\cos x)^{-1}$
+ Chain rule: $-(\cos x)^{-2}\times(-\sin x)$
+ $=\frac{\sin x}{\cos^2x}$
+ $=\frac{1}{\cos x}\times\frac{\sin x}{\cos x}=\sec x\tan x$
! The quotient rule works too.
> Write it as a power of $\cos x$.

@? [6] $y=\frac{x^2}{x-3}$, $x\ne3$. Find both stationary points and say what type each one is.
+ $\frac{dy}{dx}=\frac{2x(x-3)-x^2}{(x-3)^2}$
+ $=\frac{x(x-6)}{(x-3)^2}$
+ $x=0$ or $x=6$
+ $(0,0)$ and $(6,12)$
+ Gradient goes from positive to negative at $x=0$, so it's a maximum
+ Gradient goes from negative to positive at $x=6$, so it's a minimum
! Checking the gradient on each side is quicker than a second derivative here.
> The fraction is 0 when its top is 0.
