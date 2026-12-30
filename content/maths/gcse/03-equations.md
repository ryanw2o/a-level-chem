---
id: gcse-equations
title: Solving equations and inequalities
short: Equations
ref: GCSE Higher
blurb: Linear, quadratic and simultaneous equations, and inequalities.
leads: quadratics, equations-inequalities
---
## Linear equations
>> An equation is a set of balanced scales. Whatever you do to one side, do to the other, and it stays balanced.
<< solve, fraction
Clear fractions first by multiplying every term by the common denominator.

$$\frac{x+1}{3}-\frac{x}{4}=1\quad\Rightarrow\quad 4(x+1)-3x=12\quad\Rightarrow\quad x=8$$

## Quadratic equations
>> If two things multiply to make 0, one of them has to be 0. That's why you get 0 on one side and factorise: each bracket then gives an answer.
<< quad, factorise
Rearrange to $ax^2+bx+c=0$. Then factorise, or use the formula, which you must know by heart:

$$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$

::: worked Using the formula
$2x^2-3x-1=0$ gives $x=\dfrac{3\pm\sqrt{9+8}}{4}=\dfrac{3\pm\sqrt{17}}{4}$
:::

::: mistake Dividing by *x*
Don't cancel $x$ from $x^2=5x$. You'd lose the answer $x=0$. Write $x(x-5)=0$ instead.
:::

## Simultaneous equations
>> You have two unknowns, so you need two facts. Get rid of one letter, solve for the other, then go back for the first one.
<< simul, solve
**Elimination:** make the number in front of one letter match, then add or subtract.

**Substitution:** make one letter the subject and put it into the other equation. You need this one when an equation has squares in it.

## Inequalities
>> Solve it like an equation. There's just one trap: if you multiply or divide by a negative number, the sign turns round. Compare $2<3$ with $-2>-3$.
<< ineq, solve
$$7-2x<1\quad\Rightarrow\quad -2x<-6\quad\Rightarrow\quad x>3$$

On a number line, an open circle means the end isn't included and a filled circle means it is.

=== cards
The quadratic formula :: $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$
When does an inequality sign flip? :: When you multiply or divide both sides by a negative number
Why must one side be 0 before you factorise a quadratic? :: Because if two factors multiply to 0, one of them must be 0
Why shouldn't you divide $x^2=5x$ by $x$? :: You lose the solution $x=0$
Which method do you use when one equation has squares in it? :: Substitution
What does an open circle on a number line mean? :: The end value isn't included

=== questions
? Solve $x^2=7x$.
* $x=0$ or $x=7$
- $x=7$ only
- $x=\sqrt7$
- $x=-7$ or $x=7$
! $x(x-7)=0$
> Get 0 on one side.

? Solve $5-3x>11$.
* $x<-2$
- $x>-2$
- $x<2$
- $x>2$
! $-3x>6$. Dividing by $-3$ flips the sign, so $x<-2$.
> Watch the sign when you divide by a negative.

? What are the solutions of $(2x-1)(x+3)=0$?
* $\frac12$ and $-3$
- $-\frac12$ and $3$
- $1$ and $-3$
- $2$ and $-3$
! $2x-1=0$ gives $\frac12$, and $x+3=0$ gives $-3$.
> Set each bracket equal to 0.

#? [2] Solve $\frac{2x+1}{5}=\frac{x-1}{2}$.
= 7 ;; R(x=>(2*x+1)/5-(x-1)/2,0,20)
! $2(2x+1)=5(x-1)$
! $4x+2=5x-5$, so $x=7$
> Cross-multiply.

#? [3] Solve $3x^2+5x-2=0$. Give the positive solution as a fraction.
= 1/3 ;; (-5+sqrt(25+24))/6
! $(3x-1)(x+2)=0$
! $x=\frac13$ or $x=-2$
> It factorises. Multiply 3 by $-2$ and look for two numbers.

#? [3] $3x+2y=16$ and $5x-2y=8$. Find $x$.
= 3 ;; (16+8)/8
! Adding the equations gives $8x=24$, so $x=3$. Then $y=3.5$.
> Add the two equations.

#? [2] Solve $x^2-6x+7=0$. Give the larger solution to 3 significant figures.
= 4.41 ;; 3+sqrt(2)
! $x=\frac{6\pm\sqrt{36-28}}{2}=3\pm\sqrt2$
> Use the formula.

@? [3] Solve the simultaneous equations $y=x+1$ and $x^2+y^2=25$.
+ Substitutes to get $x^2+(x+1)^2=25$
+ Simplifies to $x^2+x-12=0$ and finds $x=3$ or $x=-4$
+ Gives both pairs: $(3,4)$ and $(-4,-3)$
! Always pair each $x$ with its own $y$.
> Replace $y$ in the second equation.
