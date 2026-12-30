---
id: gcse-number
title: Number, powers and rounding
short: Number and powers
ref: GCSE Higher
blurb: Fractions, index laws and standard form without a calculator.
leads: indices-surds, exponentials-logs
---
## Fractions
>> To add fractions, the pieces have to be the same size. Thirds and quarters aren't, so cut both into twelfths first.
>> Dividing by a fraction is the same as multiplying by it upside down. How many halves fit into 3? Six, and $3\times2=6$.
<< fraction
A-Level answers are usually exact, so you'll use fractions far more than decimals.

| To do this | Do this |
|---|---|
| Add or subtract | Use a common denominator |
| Multiply | Tops together, bottoms together |
| Divide | Turn the second one upside down and multiply |

::: worked Dividing by a fraction
$$\frac{5}{6}\div\frac{10}{9}=\frac{5}{6}\times\frac{9}{10}=\frac{45}{60}=\frac34$$
:::

## Powers and roots
>> $x^3$ is just short for $x\times x\times x$. If you multiply $x^3$ by $x^2$ you get five $x$s in a row, which is $x^5$. That's why the powers add.
>> A negative power isn't a negative number. It means "one over".
<< index
$$x^a\times x^b=x^{a+b}\qquad \frac{x^a}{x^b}=x^{a-b}\qquad (x^a)^b=x^{ab}$$
$$x^0=1\qquad x^{-a}=\frac{1}{x^a}\qquad x^{\frac{m}{n}}=\left(\sqrt[n]{x}\right)^m$$

::: worked A fractional, negative power
$$27^{-\frac23}=\frac{1}{\left(\sqrt[3]{27}\right)^2}=\frac{1}{3^2}=\frac19$$

Deal with the minus first, then the root, then the power.
:::

::: mistake The number in front
$3x^{-2}$ means $\frac{3}{x^2}$, not $\frac{1}{3x^2}$. The power only applies to what it touches.
:::

## Standard form and rounding
>> Standard form is a tidy way to write very big or very small numbers. $4.2\times10^{-3}$ means "start at 4.2 and move the point 3 places to make it smaller", which gives 0.0042.
<< sf, index
A number in standard form is $a\times10^n$ with $1\le a<10$.

Keep full accuracy on your calculator and round only the final answer. In A-Level maths, give 3 significant figures unless the question says otherwise. In mechanics with $g=9.8$, give 2 or 3.

??? Write 0.000 306 in standard form.
$3.06\times10^{-4}$

=== cards
$x^a\times x^b$ :: $x^{a+b}$
$(x^a)^b$ :: $x^{ab}$
What does $x^{-n}$ mean? :: $\dfrac{1}{x^n}$
What does $x^{\frac1n}$ mean? :: $\sqrt[n]{x}$
$x^0$ (when $x\ne0$) :: 1
How do you divide by a fraction? :: Turn it upside down and multiply
$8^{\frac23}$ :: $(\sqrt[3]{8})^2=4$
How many significant figures should you give when $g=9.8$ is used? :: 2 or 3

=== questions
? What is $16^{-\frac12}$?
* $\frac14$
- $-4$
- $-8$
- $\frac18$
! The minus means "one over" and the half means square root, so $\frac{1}{\sqrt{16}}=\frac14$.
> A negative power never makes the answer negative.

? Which of these equals $4x^{-3}$?
* $\frac{4}{x^3}$
- $\frac{1}{4x^3}$
- $-4x^3$
- $\frac{1}{64x^3}$
! The power belongs only to $x$, so the 4 stays on top.
> What does the power touch?

? Simplify $\frac{(x^3)^2\times x^4}{x^5}$.
* $x^5$
- $x^4$
- $x^2$
- $x^{19}$
! The top is $x^6\times x^4=x^{10}$. Then $10-5=5$.
> Do the bracket first.

#? [2] Work out $\frac23+\frac34$ as a fraction.
= 17/12 ;; 2/3+3/4
! $\frac{8}{12}+\frac{9}{12}=\frac{17}{12}$
> Use twelfths.

#? [2] Work out $\frac{7}{9}\div\frac{14}{15}$ as a fraction.
= 5/6 ;; 7/9/(14/15)
! $\frac79\times\frac{15}{14}=\frac{105}{126}=\frac56$
> Flip the second fraction.

#? [2] Work out $64^{\frac56}$.
= 32 ;; 64**(5/6)
! $\sqrt[6]{64}=2$ and $2^5=32$
> Take the root before the power.

#? [2] Work out $(4\times10^5)\times(3\times10^{-9})$. Give your answer as an ordinary number.
= 0.0012 ;; 4e5*3e-9
! $12\times10^{-4}=0.0012$
> Multiply the numbers, then add the powers of 10.

#? [3] $2^x\times 8=\frac{1}{4}$. Find $x$.
= -5 ;; Math.log2(0.25/8)
! $2^x\times2^3=2^{-2}$
! $x+3=-2$, so $x=-5$
> Write everything as a power of 2.

f? [2] Write $\frac{6x^5}{2x^{-1}}$ as a single power of $x$.
= 3x^6
% E 6x^5/(2x^(-1))
! $6\div2=3$ and $5-(-1)=6$
> Subtracting a negative adds.
