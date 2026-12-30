---
id: moments
title: Moments
short: Moments
ref: M9
level: Year 2
needs: gcse-equations, gcse-trig
blurb: Turning forces, beams on supports, and ladders.
---
## What a moment is
>> Push a door near its hinge and it's hard work. Push it at the handle and it's easy. The further from the hinge you push, the more turning you get. A moment is force × distance.
<< moment
$$\text{moment}=F\times d$$

$d$ is the **perpendicular** distance from the pivot to the line of the force. The unit is N m. Say if it's clockwise or anticlockwise.

If the force is at an angle $\theta$ to the rod, the moment is $Fx\sin\theta$, where $x$ is the distance along the rod.

[[fig:derive moment-angle]]

## Beams
>> A beam that isn't moving has two things balanced: the ups equal the downs, and the clockwise turns equal the anticlockwise turns. Choose to measure turns about a point where an unknown force acts, and that force drops out.
<< moment, newton, simul
In equilibrium:

1. the resultant force is 0
2. the total moment about **any** point is 0

[[fig:beam]]

::: worked Two supports
A uniform 6 m beam $AB$ of mass 20 kg rests on supports at $A$ and at $C$, where $AC=4$ m. A 10 kg mass is at $B$.

**About A:** $4R_C=20g\times3+10g\times6=120g$, so $R_C=30g=294$ N.

**Up = down:** $R_A+30g=30g$, so $R_A=0$.
:::

The beam above is just about to tip. **On the point of tilting** about one support means that the reaction at the other one is 0.

If a beam is **non-uniform**, its weight acts at an unknown distance $x$. Use moments to find it.

## Ladders
>> A ladder has pushes at the floor and at the wall. Balance across, balance up and down, then take moments about the foot, because two of the forces act there and vanish.
<< moment, frictionf, resolve
[[fig:ladder]]

1. Up and down: $R=$ total weight.
2. Across: $F=N$.
3. Moments about the foot. For a ladder of length $l$ at angle $\theta$ to the ground, the weight has moment $W\times\frac l2\cos\theta$ and the wall has $N\times l\sin\theta$.
4. If it's about to slip, $F=\mu R$.

::: tip Smooth or rough wall
A **smooth** wall pushes straight out. A **rough** wall also has friction, acting up along it.
:::

[[fig:derive ladder]]

=== cards
Moment of a force :: Force × perpendicular distance from the pivot
Unit of a moment :: N m
Two conditions for a rod to be in equilibrium :: No resultant force, and no resultant moment about any point
On the point of tilting about $C$. What is the reaction at the other support? :: 0
Where does the weight of a uniform rod act? :: At its midpoint
Which point should you take moments about? :: One where an unknown force acts
Moment of $F$ at angle $\theta$ to a rod, a distance $x$ along it :: $Fx\sin\theta$
Direction of the reaction from a smooth wall :: At right angles to the wall
How do you treat the weight of a non-uniform rod? :: It acts at an unknown distance $x$

=== questions
? A 30 N force acts at right angles to a spanner, 0.2 m from the bolt. What is its moment?
* 6 N m
- 150 N m
- 30.2 N m
- 0.6 N m
! $30\times0.2$
> Force × distance.

? A plank on two supports is about to tip about the right-hand one. What can you say?
* The reaction at the left-hand support is 0
- The two reactions are equal
- The reaction at the right-hand support is 0
- The weight of the plank is 0
! It's about to lift off the left one.
> Which support is it about to leave?

? A ladder leans on a smooth wall. Why does the ground have to be rough?
* Friction is the only force that can balance the push from the wall
- To support the weight of the ladder
- To stop the ladder from bending
- To make the reaction bigger
! The push from the wall is horizontal, and only friction is horizontal at the ground.
> Which forces are horizontal?

#? [3] A uniform 4 m rod of weight 50 N is balanced on a pivot 1.5 m from one end, with a weight $W$ at that end. Find $W$.
= 50/3 N ;; 50*.5/1.5
! The centre is 0.5 m from the pivot: $1.5W=50\times0.5$
> How far is the middle of the rod from the pivot?

#? [4] A uniform beam $AB$ is 5 m long with mass 12 kg. It's held level by vertical ropes at $A$ and at $C$, where $CB=1$ m. Find the tension in the rope at $C$, to 2 significant figures.
= 74 N ;; 12*9.8*2.5/4
! About $A$: $4T=12g\times2.5$
> Take moments about $A$.

#? [4] A non-uniform plank $AB$ is 6 m long and weighs 200 N. It rests on supports at $A$ and $B$, and the reaction at $A$ is 120 N. How far is the centre of mass from $A$?
= 2.4 m ;; 80*6/200
! The reaction at $B$ is 80 N. About $A$: $200x=80\times6$
> Find the reaction at $B$ first.

#? [5] A uniform 10 kg ladder leans on a smooth wall at 65° to rough horizontal ground. Find the friction force at the ground, to 2 significant figures.
= 23 N ;; 98/2/tan(65*deg)
! About the foot: $Nl\sin65^\circ=10g\times\frac l2\cos65^\circ$
! $N=22.8$, and $F=N$
> The length of the ladder cancels.

@? [7] A uniform plank $AB$ is 8 m long with mass 30 kg. It rests on supports at $C$ and $D$, where $AC=1$ m and $DB=2$ m. A child of mass 40 kg stands at $B$. Show that the plank tips up, and find how close to $B$ the child can stand without this happening.
+ On the point of tipping about $D$, $R_C=0$
+ $D$ is 6 m from $A$ and the centre is 4 m from $A$, so the plank's weight is 2 m from $D$
+ Moment of the plank about $D$: $30g\times2=60g$
+ Moment of the child at $B$: $40g\times2=80g$
+ $80g>60g$, so it tips
+ At the limit, $40g\times d=60g$, so $d=1.5$ m from $D$
+ The child can stand no closer than 0.5 m from $B$
! Compare the two moments about the support it would tip over.
> Which support would it tip about?

@? [7] A uniform ladder of mass 20 kg and length 6 m rests on rough ground against a smooth wall at angle $\theta$ to the ground, where $\tan\theta=2$. A person of mass 80 kg stands 4 m up the ladder. The ladder is on the point of slipping. Find $\mu$.
+ $R=100g$
+ $F=N$
+ Moments about the foot: $N\times6\sin\theta=20g\times3\cos\theta+80g\times4\cos\theta$
+ $6N\tan\theta=380g$
+ $N=\frac{380g}{12}=31.7g$
+ $F=\mu R$, so $31.7g=100g\mu$
+ $\mu=0.32$
! Divide by $\cos\theta$ to bring in $\tan\theta$.
> Four forces, plus the person's weight.
