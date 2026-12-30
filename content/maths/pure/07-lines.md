---
id: straight-lines
title: Straight lines
short: Straight lines
ref: 3.1
level: Year 1
needs: gcse-graphs
blurb: Equations of lines, parallel and perpendicular lines, and linear models.
---
## Equations of lines
>> If you know how steep a line is and one point on it, you know the whole line. This form of the equation lets you drop both facts straight in.
<< gradient, line
$$y-y_1=m(x-x_1)\qquad m=\frac{y_2-y_1}{x_2-x_1}$$

Questions often want the form $ax+by+c=0$, where $a$, $b$ and $c$ are integers. Multiply through to clear the fractions.

::: worked Two points
Find the equation of the line through $(1,5)$ and $(4,3)$.

$$m=\frac{3-5}{4-1}=-\frac23$$
$$y-5=-\frac23(x-1)\quad\Rightarrow\quad 3y-15=-2x+2\quad\Rightarrow\quad 2x+3y-17=0$$
:::

## Parallel and perpendicular lines
>> Parallel lines climb at the same rate. For perpendicular lines, picture turning the slope a quarter turn: "3 up for 1 across" becomes "1 down for 3 across".
<< gradient
- Parallel: $m_1=m_2$
- Perpendicular: $m_1m_2=-1$

A **perpendicular bisector** goes through the midpoint at right angles.

$$\text{midpoint}=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)\qquad \text{length}=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$$

## Linear models
>> In real life, the gradient is a rate, such as pounds per mile. The intercept is where you start before anything has happened, such as a fixed charge.
<< line, proportion
For $C=0.45d+3$, where $C$ is the cost of a taxi in pounds and $d$ is the distance in miles:

- 0.45 is the extra cost for each mile
- 3 is the fixed charge before the taxi moves

Always give the units and the context. If you're asked about a limitation, think about when the model would stop making sense, such as very large values.

=== cards
Equation of a line with gradient $m$ through $(x_1,y_1)$ :: $y-y_1=m(x-x_1)$
Midpoint of $(x_1,y_1)$ and $(x_2,y_2)$ :: $\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)$
Test for perpendicular lines :: Their gradients multiply to $-1$
What is a perpendicular bisector? :: The line at right angles through the midpoint
In a model $y=mx+c$, what does $m$ mean? :: The change in $y$ for each increase of 1 in $x$
In a model $y=mx+c$, what does $c$ mean? :: The value of $y$ when $x=0$
Gradient of $ax+by+c=0$ :: $-\dfrac ab$

=== questions
? What is the gradient of $3x-4y+8=0$?
* $\frac34$
- $-\frac34$
- $\frac43$
- 3
! $4y=3x+8$, so $y=\frac34x+2$.
> Make $y$ the subject.

? Which line is perpendicular to $y=\frac13x+2$?
* $y=5-3x$
- $y=3x+2$
- $y=-\frac13x$
- $3y=x-1$
! $\frac13\times(-3)=-1$
> Flip the gradient and change its sign.

? A phone plan costs $C=12+0.05m$ pounds for $m$ minutes. What does 0.05 stand for?
* The cost of each minute is £0.05
- The fixed monthly charge
- The cost of 5 minutes
- The number of free minutes
! It's the gradient, so it's the extra cost per minute.
> What happens to $C$ when $m$ goes up by 1?

f? [3] Find the equation of the line through $(-2,1)$ and $(4,13)$. Give the expression for $y$.
= 2x+5
% E 2(x+2)+1
! $m=\frac{12}{6}=2$. Then $y-1=2(x+2)$.
> Find the gradient first.

f? [4] $A$ is $(1,2)$ and $B$ is $(7,4)$. Find the equation of the perpendicular bisector of $AB$. Give the expression for $y$.
= 15-3x
% E -3(x-4)+3
! Midpoint $(4,3)$. Gradient of $AB=\frac13$, so the perpendicular gradient is $-3$.
! $y-3=-3(x-4)$
> You need the midpoint and the perpendicular gradient.

#? [3] The lines $y=2x-3$ and $x+3y=12$ meet at $P$. Find the $x$-coordinate of $P$.
= 3 ;; 21/7
! $x+3(2x-3)=12$, so $7x=21$ and $x=3$
> Substitute for $y$.

#? [3] The line $kx+2y=7$ is parallel to $y=\frac52x+1$. Find $k$.
= -5 ;; -5
! The gradient of $kx+2y=7$ is $-\frac k2$. Set $-\frac k2=\frac52$.
> Make $y$ the subject.

#? [4] The line $2x+3y=24$ crosses the axes at $A$ and $B$. $O$ is the origin. Find the area of triangle $OAB$.
= 48 ;; .5*12*8
! It crosses at $(12,0)$ and $(0,8)$. The area is $\frac12\times12\times8=48$.
> Put $x=0$, then $y=0$.

@? [4] A plumber charges £95 for a 2-hour job and £185 for a 5-hour job. Find a linear model for the cost, £$C$, of a job that takes $t$ hours, and interpret both constants.
+ Gradient $=\frac{185-95}{5-2}=30$
+ $C=30t+35$
+ The plumber charges £30 for each hour
+ There is a fixed call-out charge of £35
! Interpretations need units and context.
> You have two points: $(2,95)$ and $(5,185)$.

@? [5] $A(-1,4)$, $B(5,6)$ and $C(7,0)$. Show that triangle $ABC$ is right-angled and isosceles.
+ Gradient of $AB=\frac13$
+ Gradient of $BC=-3$
+ The product is $-1$, so angle $ABC$ is 90°
+ $AB=\sqrt{40}$ and $BC=\sqrt{40}$
+ Concludes that two sides are equal, so it's isosceles as well as right-angled
! A quick sketch shows you which angle to test.
> Use gradients for the right angle and lengths for the equal sides.
