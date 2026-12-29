---
id: atomic-structure
title: Atomic structure
short: Atomic structure
ref: 3.1.1
level: Year 1
papers: 1, 3
needs: recap-gcse
blurb: Particles, isotopes, time of flight mass spectrometry, electron configuration and ionisation energy.
---
## Fundamental particles
An atom has a tiny, dense nucleus of protons and neutrons, surrounded by electrons in shells.

| Particle | Relative mass | Relative charge |
|---|---|---|
| Proton | 1 | +1 |
| Neutron | 1 | 0 |
| Electron | 1/1836 | −1 |

- **Atomic number, *Z***, is the number of protons.
- **Mass number, *A***, is the number of protons plus neutrons.
- **Isotopes** are atoms of the same element with the same number of protons and different numbers of neutrons.

Isotopes have the same chemical properties, because they have the same electron configuration.

::: worked Counting particles in an ion
~^{56}_{26}Fe^3+~ has 26 protons, 56 − 26 = 30 neutrons and 26 − 3 = 23 electrons.
:::

The model of the atom has developed as evidence appeared: from Dalton's solid spheres, to Thomson's plum pudding, to Rutherford's nuclear atom, to Bohr's shells, and then to sub-shells.

## Time of flight mass spectrometry
A TOF mass spectrometer measures the mass and abundance of each isotope or molecule. The inside is a vacuum, so ions don't collide with air.

[[fig:tof]] The four stages of a TOF mass spectrometer.

1. **Ionisation.** There are two methods, described below.
2. **Acceleration.** An electric field accelerates the positive ions so that they all have the **same kinetic energy**.
3. **Ion drift.** Ions enter a region with no electric field. Lighter ions travel faster, so they have a shorter time of flight.
4. **Detection.** Ions hit a negatively charged plate and gain electrons. This makes a current that is proportional to the abundance.

| | Electron impact | Electrospray |
|---|---|---|
| How | High-energy electrons from an electron gun knock off one electron | Sample dissolved in a volatile solvent and injected through a fine needle at high voltage, gaining ~H^+~ |
| Equation | ~X(g) -> X^+(g) + e^-~ | ~X(g) + H^+ -> XH^+(g)~ |
| Used for | Elements and small molecules | Large molecules such as proteins |
| Peak at | *m/z* = Mr | *m/z* = Mr + 1 |

### Time of flight calculations
$$KE = \tfrac{1}{2}mv^2 \qquad v = \frac{d}{t} \qquad t = d\sqrt{\frac{m}{2KE}}$$

*m* is the mass of **one ion in kg**. Find it by dividing the mass number by 1000 to get kg mol⁻¹, then dividing by the Avogadro constant.

::: worked Time of flight
A ~^{24}Mg^+~ ion has kinetic energy 4.52 × 10⁻¹⁶ J and the flight tube is 1.50 m long.

1. m = 24 ÷ 1000 ÷ (6.022 × 10²³) = 3.985 × 10⁻²⁶ kg
2. t = 1.50 × √(3.985 × 10⁻²⁶ ÷ (2 × 4.52 × 10⁻¹⁶))
3. t = 9.96 × 10⁻⁶ s
:::

## Relative atomic mass from a spectrum
**Relative atomic mass, Ar**, is the average mass of one atom of an element, relative to 1/12 of the mass of an atom of ~^{12}C~.

$$A_r = \frac{\sum(\text{isotopic mass} \times \text{abundance})}{\sum \text{abundance}}$$

[[fig:mass-spec-cl]] Chlorine atoms: Ar = (35 × 75.8 + 37 × 24.2) ÷ 100 = 35.5

::: tip Molecules of chlorine
~Cl2~ gives peaks at *m/z* 70, 72 and 74 in the ratio 9 : 6 : 1. This comes from the 3 : 1 ratio of ~^{35}Cl~ to ~^{37}Cl~.
:::

## Electron configuration
Shells are divided into sub-shells, which hold these numbers of electrons: s holds 2, p holds 6 and d holds 10. Sub-shells fill in order of energy:

~~ 1s 2s 2p 3s 3p 4s 3d 4p

- Iron is ~1s^2 2s^2 2p^6 3s^2 3p^6 3d^6 4s^2~, or ~[Ar] 3d^6 4s^2~.
- **Chromium** is ~[Ar] 3d^5 4s^1~ and **copper** is ~[Ar] 3d^10 4s^1~. Learn these two exceptions.

::: mistake Ions of transition metals
Atoms fill 4s before 3d, but they also **lose 4s electrons first**. ~Fe^2+~ is ~[Ar] 3d^6~, not ~[Ar] 3d^4 4s^2~.
:::

In a box diagram, electrons occupy orbitals of the same energy singly before they pair up, and paired electrons have opposite spins.

## Ionisation energy
**First ionisation energy** is the energy needed to remove one mole of electrons from one mole of gaseous atoms to form one mole of gaseous 1+ ions.

~~ Mg(g) -> Mg^+(g) + e^-
~~ Mg^+(g) -> Mg^2+(g) + e^-

Three factors decide the size: **nuclear charge**, **distance** from the nucleus and **shielding** by inner electrons.

[[fig:ie-period3]] First ionisation energy across Period 3.

- **Across a period** it generally increases. There are more protons, similar shielding and a smaller atomic radius.
- **Mg to Al falls.** The outer electron of Al is in 3p, which is higher in energy than 3s and further from the nucleus.
- **P to S falls.** Sulfur has a pair of electrons in one 3p orbital, and they repel.
- **Down a group** it decreases. The outer electron is further away and more shielded, which outweighs the extra protons.

**Successive ionisation energies** increase because each electron is pulled from a more positive ion. A big jump shows that the next electron comes from a shell closer to the nucleus.

??? An element's successive ionisation energies are 578, 1817, 2745, 11577 and 14842 kJ mol⁻¹. Which group is it in?
Group 3. The big jump comes after the third electron, so there are three electrons in the outer shell. The element is aluminium.

=== cards
Define relative atomic mass :: The average mass of one atom of an element relative to 1/12 of the mass of an atom of ~^{12}C~
Define first ionisation energy :: The energy to remove one mole of electrons from one mole of gaseous atoms, forming one mole of gaseous 1+ ions
What are the four stages of TOF mass spectrometry? :: Ionisation, acceleration, ion drift, detection
What do all the ions have in common after acceleration? :: The same kinetic energy
Which ionisation method gives a peak at Mr + 1? :: Electrospray, because the molecule gains ~H^+~
How are ions detected? :: They gain electrons at a negative plate, making a current proportional to abundance
Electron configuration of Cr :: ~[Ar] 3d^5 4s^1~
Electron configuration of Cu :: ~[Ar] 3d^10 4s^1~
Electron configuration of ~Fe^3+~ :: ~[Ar] 3d^5~
Why is the first ionisation energy of Al lower than Mg? :: Al's outer electron is in 3p, which is higher in energy than 3s
Why is the first ionisation energy of S lower than P? :: S has a pair of electrons in a 3p orbital, and they repel
Three factors that affect ionisation energy :: Nuclear charge, distance from the nucleus and shielding

=== questions
? Which ion has the configuration ~1s^2 2s^2 2p^6 3s^2 3p^6 3d^5~?
* ~Mn^2+~
- ~Fe^2+~
- ~Cr^2+~
- ~Co^3+~
! Mn is ~[Ar] 3d^5 4s^2~ and loses its two 4s electrons.

? Why is the inside of a TOF mass spectrometer a vacuum?
* So that ions do not collide with air molecules
- So that the ions stay ionised for longer
- So that heavier ions travel at the same speed as light ones
- So that the electric field is stronger
! Collisions would slow or deflect the ions and change the time of flight.

? A protein with Mr 14 306 is ionised by electrospray to form 1+ ions. What is the *m/z* value of the main peak?
* 14 307
- 14 306
- 14 305
- 7154
! Electrospray adds one proton, so *m/z* is Mr + 1.

#? [2] A sample of copper contains 69.1% ~^{63}Cu~ and 30.9% ~^{65}Cu~. Calculate its relative atomic mass to 1 decimal place.
= 63.6 ;; (63*69.1+65*30.9)/100
! (63 × 69.1 + 65 × 30.9) ÷ 100 = 63.618, which is 63.6.

#? [4] In a TOF mass spectrometer, a ~^{58}Ni^+~ ion with kinetic energy 1.00 × 10⁻¹³ J travels 1.20 m. Calculate its time of flight in seconds. (*L* = 6.022 × 10²³ mol⁻¹)
= 8.33e-7 s ;; 1.2*sqrt(58/1000/6.022e23/(2*1e-13))
! m = 0.058 ÷ 6.022 × 10²³ = 9.631 × 10⁻²⁶ kg. t = d√(m ÷ 2KE) = 1.20 × √(9.631 × 10⁻²⁶ ÷ 2.00 × 10⁻¹³) = 8.33 × 10⁻⁷ s.

? Which equation represents the second ionisation energy of calcium?
* ~Ca^+(g) -> Ca^2+(g) + e^-~
- ~Ca(g) -> Ca^2+(g) + 2e^-~
- ~Ca^+(s) -> Ca^2+(g) + e^-~
- ~Ca^+(g) + e^- -> Ca(g)~
! The second ionisation removes one electron from each gaseous 1+ ion.

@? [3] Explain why the first ionisation energy of sulfur is lower than that of phosphorus.
+ The electron removed from both is in the 3p sub-shell
+ In sulfur, two electrons are paired in one 3p orbital
+ The paired electrons repel, so less energy is needed to remove one
! Saying "a half-filled sub-shell is stable" doesn't explain the difference and won't score.

@? [3] Explain why the first ionisation energy generally increases across Period 3.
+ The number of protons (nuclear charge) increases
+ Electrons are added to the same shell, so shielding is similar
+ The outer electrons are attracted more strongly to the nucleus, or the atomic radius decreases
! All three factors should appear in your answer.

? Which two species have the same electron configuration?
* ~S^2-~ and ~Ca^2+~
- ~Na^+~ and ~Cl^-~
- ~Mg^2+~ and ~Ar~
- ~K^+~ and ~Ne~
! Both have 18 electrons: 16 + 2 for ~S^2-~ and 20 − 2 for ~Ca^2+~.

? How many neutrons are there in a ~^{81}Br^-~ ion?
* 46
- 35
- 36
- 45
! Neutrons = 81 − 35 = 46. The charge changes only the number of electrons.

? What is the electron configuration of a chromium atom?
* ~[Ar] 3d^5 4s^1~
- ~[Ar] 3d^4 4s^2~
- ~[Ar] 3d^6~
- ~[Ar] 3d^5 4s^2~
! Chromium and copper are the two exceptions. Each has only one 4s electron.

? The first five ionisation energies of an element are 590, 1145, 4912, 6491 and 8153 kJ mol⁻¹. Which group is it in?
* Group 2
- Group 1
- Group 3
- Group 5
! The big jump comes after the second electron. The third electron comes from a shell closer to the nucleus.

? Two 1+ ions are given the same kinetic energy in a TOF mass spectrometer. Which one reaches the detector first?
* The one with the smaller mass, because it moves faster
- The one with the larger mass, because it has more momentum
- The one with the larger mass, because it is attracted more strongly
- Neither, because they have the same kinetic energy
! KE = ½*mv*², so for the same kinetic energy a smaller *m* gives a larger *v*.

#? [2] A sample of magnesium is 79.0% ~^{24}Mg~, 10.0% ~^{25}Mg~ and 11.0% ~^{26}Mg~. Calculate its relative atomic mass to 1 decimal place.
= 24.3 ;; (24*79+25*10+26*11)/100
! (24 × 79.0 + 25 × 10.0 + 26 × 11.0) ÷ 100 = 24.32, which is 24.3.

#? [2] Boron has a relative atomic mass of 10.8 and contains only ~^{10}B~ and ~^{11}B~. Calculate the percentage of ~^{11}B~.
= 80 % ;; (10.8-10)*100
! Let the percentage be *x*. 11*x* + 10(100 − *x*) = 1080, so *x* = 80%.

#? [4] In a TOF mass spectrometer, a ~^{79}Br^+~ ion travels 0.950 m in 1.40 × 10⁻⁵ s. Calculate its kinetic energy in J. (*L* = 6.022 × 10²³ mol⁻¹)
= 3.02e-16 J ;; 0.5*(79/1000/6.022e23)*(0.95/1.4e-5)*(0.95/1.4e-5)
! *m* = 79 ÷ 1000 ÷ 6.022 × 10²³ = 1.312 × 10⁻²⁵ kg. *v* = 0.950 ÷ 1.40 × 10⁻⁵ = 6.786 × 10⁴ m s⁻¹. KE = ½*mv*² = 3.02 × 10⁻¹⁶ J.

#? [3] A ~^{63}Cu^+~ ion takes 1.50 × 10⁻⁵ s to travel along a flight tube. How long does a ~^{65}Cu^+~ ion with the same kinetic energy take, in seconds?
= 1.52e-5 s ;; 1.5e-5*sqrt(65/63)
! For the same KE and distance, *t* is proportional to √*m*. *t* = 1.50 × 10⁻⁵ × √(65 ÷ 63) = 1.52 × 10⁻⁵ s.

@? [3] Explain why the first ionisation energy of aluminium is lower than that of magnesium.
+ The outer electron of aluminium is in a 3p orbital
+ The 3p sub-level is higher in energy than 3s
+ So less energy is needed to remove the electron
! The answer is about sub-levels here, not about nuclear charge.

@? [2] Explain why the second ionisation energy of sodium is much larger than its first.
+ The second electron is removed from a shell closer to the nucleus (2p, not 3s)
+ It is less shielded, so it is attracted more strongly to the nucleus
! Being removed from a positive ion also raises it a little, but the change of shell is the main reason.

@? [4] Describe how a sample is ionised by electron impact and by electrospray. Include an equation for each, using X for the sample.
+ Electron impact: high-energy electrons from an electron gun knock an electron off each particle
+ ~X(g) + e^- -> X^+(g) + 2e^-~, or ~X(g) -> X^+(g) + e^-~
+ Electrospray: the sample is dissolved in a volatile solvent and forced through a fine needle at high voltage, so each particle gains a proton
+ ~X(g) + H^+ -> XH^+(g)~
! Electrospray suits large molecules, because they rarely break up.

@? [3] Explain how ions are detected in a TOF mass spectrometer, and how their abundance is measured.
+ Positive ions hit a negatively charged plate
+ They gain electrons from the plate, which makes a current flow
+ The size of the current is proportional to the abundance of the ion
! Say that ions *gain* electrons at the detector.
