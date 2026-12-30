---
id: equations-inequalities
title: Simultaneous equations and inequalities
short: Equations and inequalities
ref: 2.4–2.5
level: Year 1
needs: gcse-equations, gcse-graphs
blurb: A line and a curve together, quadratic inequalities, and regions on a graph.
---
## Simultaneous equations with a quadratic
>> You're looking for the places where a line meets a curve. Replace $y$ in the curve's equation with what the line says it is. Then there's only one letter left.
<< simul, quad
Make $x$ or $y$ the subject of the **linear** equation and substitute it into the other one.

::: worked A line and a curve
Solve $y=2x-1$ and $x^2+xy=8$.

$$x^2+x(2x-1)=8\quad\Rightarrow\quad 3x^2-x-8=0$$

$$x=\frac{1\pm\sqrt{97}}{6}$$

Then use $y=2x-1$ to find each $y$.
:::

The discriminant of the quadratic you get tells you how the line and curve meet: twice, once (the line is a tangent) or not at all.

## Quadratic inequalities
>> Find where the curve crosses the axis, then sketch it. For "less than 0" you want the part of the curve under the axis. For "greater than 0" you want the parts above it.
<< ineq, quad, graph
1. Get 0 on one side.
2. Find the roots. These are the **critical values**.
3. Sketch the graph and read off the region.

::: worked Less than and greater than
$x^2-3x-10<0$ gives $(x-5)(x+2)<0$. The curve is below the axis between the roots, so $-2<x<5$.

$x^2-3x-10>0$ is true outside the roots, so $x<-2$ or $x>5$.
:::

[[fig:plot -4 7 -14 12 | a -2 5 x^2-3x-10 | f x^2-3x-10 | p -2 0 <−2 | p 5 0 >5 | alt The curve y = x² − 3x − 10, below the x-axis between −2 and 5]] The shaded part is where $x^2-3x-10<0$.

::: mistake Joining two separate regions
Never write $5<x<-2$. Two separate regions need "or".
:::

In **set notation**, the answers are $\{x:-2<x<5\}$ and $\{x:x<-2\}\cup\{x:x>5\}$. The symbol $\cup$ means "or" and $\cap$ means "and".

If there's an $x$ on the bottom, don't multiply by $x$, because it could be negative. Multiply by $x^2$, which is never negative.

## Regions on a graph
>> An inequality with $x$ and $y$ describes a whole area, not a line. To find out which side you want, test a point such as $(0,0)$.
<< ineq, line
- $y<f(x)$ is the region **below** the curve.
- $y>f(x)$ is the region **above** the curve.
- Draw a **dashed** line for $<$ or $>$ and a **solid** line for $\le$ or $\ge$.

=== cards
First step for a line and a curve :: Substitute the linear equation into the other one
$x^2<9$ :: $-3<x<3$
$x^2>9$ :: $x<-3$ or $x>3$
What are critical values? :: The roots, where the expression equals 0
What does $\cup$ mean? :: Union: in one set or the other (or both)
What does $\cap$ mean? :: Intersection: in both sets
Solid or dashed line for $y\le2x+1$? :: Solid
Why shouldn't you multiply an inequality by $x$? :: $x$ might be negative, which would flip the sign
A line is a tangent to a curve. What is true about the discriminant? :: It's 0

=== questions
? Solve $x^2-4x-12\le0$.
* $-2\le x\le6$
- $x\le-2$ or $x\ge6$
- $-6\le x\le2$
- $x\le6$
! $(x-6)(x+2)\le0$. The curve is on or below the axis between the roots.
> Find the roots and sketch the U shape.

? Which set is the solution of $(x-1)(x-4)>0$?
* $\{x:x<1\}\cup\{x:x>4\}$
- $\{x:x<1\}\cap\{x:x>4\}$
- $\{x:1<x<4\}$
- $\{x:x>4\}$
! The U-shaped curve is above the axis outside the roots.
> A number can't be less than 1 and greater than 4 at the same time.

? The line $y=x+k$ meets $y=x^2-3x$ exactly once. What must be true?
* The discriminant of $x^2-4x-k=0$ is 0
- $k=0$
- The discriminant of $x^2-3x=0$ is 0
- $x^2-4x-k>0$
! Setting them equal gives $x^2-4x-k=0$. One solution means a zero discriminant.
> Set the two equations equal first.

#? [3] The line $y=x+k$ is a tangent to $y=x^2-3x$. Find $k$.
= -4 ;; -16/4
! $x^2-4x-k=0$, so $16+4k=0$ and $k=-4$
> Use $b^2-4ac=0$.

#? [4] $y=3x-2$ meets $y=x^2+x-5$ at two points. Find the larger $x$-coordinate.
= 3 ;; R(x=>x*x-2*x-3,2,9)
! $x^2-2x-3=0$, so $(x-3)(x+1)=0$ and $x=3$ or $-1$
> Set them equal.

#? [4] $x+y=7$ and $x^2+y^2=29$. Find the larger value of $x$.
= 5 ;; R(x=>x*x+(7-x)**2-29,4,9)
! $x^2+(7-x)^2=29$
! $2x^2-14x+20=0$, so $(x-5)(x-2)=0$
> Make $y$ the subject of the first equation.

@? [4] Find the values of $x$ for which both $3x-4<11$ and $x^2-2x-8>0$. Give your answer in set notation.
+ $x<5$
+ Critical values $-2$ and $4$
+ $x<-2$ or $x>4$
+ $\{x:x<-2\}\cup\{x:4<x<5\}$
! Draw both on a number line and see where they overlap.
> Solve each one separately, then compare.

@? [4] Solve $\frac{6}{x}<2$, where $x\ne0$.
+ Multiplies by $x^2$ to get $6x<2x^2$ (or considers $x>0$ and $x<0$ separately)
+ Rearranges to $2x(x-3)>0$
+ Critical values 0 and 3
+ $x<0$ or $x>3$
! Every negative value of $x$ works, because $\frac6x$ is then negative.
> Multiplying by $x$ is risky. What could you multiply by instead?

@? [4] A rectangular garden is $x$ m wide and $(x+4)$ m long. The perimeter is less than 48 m and the area is more than 60 m². Find the possible values of $x$.
+ $4x+8<48$, so $x<10$
+ $x^2+4x-60>0$
+ $(x+10)(x-6)>0$, so $x>6$, because $x$ is positive
+ $6<x<10$
! Reject $x<-10$, because a width can't be negative.
> Write one inequality for each fact.

@? [3] The region $R$ is bounded by the curve $y=4-x^2$ and the line $y=x+2$, including the edges. Write inequalities that define $R$.
+ $y\le4-x^2$
+ $y\ge x+2$
+ Uses $\le$ and $\ge$, because the edges are included
! Test a point inside, such as $(0,3)$: $3\le4$ and $3\ge2$.
> Is the region above or below each one?
