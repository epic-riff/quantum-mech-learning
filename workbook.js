// Each entry adds a guided derivation and one application, keyed to a stable lesson ID.
const workbook = new Map(String.raw`
0-0|Why can’t a linear system have exactly two solutions?|Strang §1.2 · LibreTexts §2.5
Suppose a machine takes two inputs, doubles the first, and adds the second. You can only see the total. A second display shows three times that total. Can you recover both inputs from the displays?
\begin{aligned}2x+y&=7\\6x+3y&=21\end{aligned}
Subtract three copies of the first equation from the second. You get $0=0$, so the second display contributes no new measurement. Pick any value $t$ for the first input and use the first display to calculate the second.
\binom xy=\binom07+t\binom{1}{-2}
Increasing the first input by one and decreasing the second by two leaves both displays unchanged. More generally, if two different inputs $u,v$ work, then $A(v-u)=0$. Every point $u+t(v-u)$ works. If the second display had read 22, subtraction would instead give the contradiction $0=1$.
The displays now show $3x+2y=12$ and $9x+6y=36$. Among the solutions, find $x$ when the inputs must also satisfy $y=3x$.|4/3|The second display repeats the first. With the extra condition, $3x+6x=12$ fixes $x=4/3$.

0-1|Why do the elimination multipliers go into L?|Strang §§1.3–1.5 · LibreTexts §8.2
Take $2x+y=7$ and $6x+5y=25$. To eliminate $x$, the second row must lose three copies of the first. Apply that operation to the right side too. The second equation becomes $2y=4$.
\begin{bmatrix}2&1\\6&5\end{bmatrix}=\begin{bmatrix}1&0\\3&1\end{bmatrix}\begin{bmatrix}2&1\\0&2\end{bmatrix}
Read the product by rows. To rebuild the old second row, add three copies of row one to the new second row. That is why the stored multiplier is positive here. For a new target $(b_1,b_2)$, the same factors give two short solves.
\begin{aligned}z_1&=b_1,& z_2&=b_2-3b_1\\y&=z_2/2,& x&=(z_1-y)/2\end{aligned}
With the original target, $z=(7,4)$ gives $y=2$ and $x=5/2$. Substitution in the second equation gives $15+10=25$. Separating the two solves saves you from eliminating the matrix again each time the target changes.
Keep the same matrix but change the target to $(9,33)^T$. Find the first unknown.|3|The transformed second entry is $33-27=6$. Hence $y=3$ and $x=(9-3)/2$.

0-2|What does a missing pivot mean in a network?|Strang §§2.4–2.5 · LibreTexts §16.1
Place unknown heights $x_1,x_2,x_3$ at three nodes. Each edge reports a rise. A path from node 1 to node 3 through node 2 must give the same total rise as the direct edge.
\begin{aligned}x_2-x_1&=4\\x_3-x_2&=-1\\x_3-x_1&=s\end{aligned}
Add the first two rows. The middle height cancels, so the target is reachable exactly when $s=3$. We still have no absolute reference for the heights. Set $x_1=t$ and reconstruct them along the path.
x=\begin{pmatrix}0\\4\\3\end{pmatrix}+t\begin{pmatrix}1\\1\\1\end{pmatrix}
The all-ones direction is invisible to every edge. It spans the kernel. The relation among the measurements, $(1,1,-1)$, belongs to the left kernel. The first tells us what the instrument cannot sense. The second tells us how to spot inconsistent readings.
Four nodes have rises $x_2-x_1=2$, $x_3-x_2=-5$, $x_4-x_3=4$. Fix the reference by setting the sum of heights to 8. Find $x_3$.|-1|The heights are $t,t+2,t-3,t+1$. Their sum is $4t=8$, so $x_3=2-3$.

0-3|How does subtracting a shadow improve a fit?|Strang §§3.2–3.4 · LibreTexts §14.4 and Ch. 17
Fit $b=(2,3,7)$ at times $v=(0,1,2)$. The constant column $u=(1,1,1)$ overlaps with time, so fitting the two independently would count some variation twice. Remove the part of time parallel to the constant.
w=v-\frac{u^Tv}{u^Tu}u=(-1,0,1)
Now $u^Tw=0$. Project the data onto each direction separately. The mean is $u^Tb/3=4$. The slope is $w^Tb/2=5/2$. Because we centered the times, the mean describes the fitted value at time one.
\hat y(t)=4+\tfrac52(t-1)=\tfrac32+\tfrac52t
Subtract the predictions from the data. The residual $(1/2,-1,1/2)$ is perpendicular to both columns, so changing either coefficient can only increase the squared error. Normalizing $u$ and $w$ would complete Gram–Schmidt.
Fit data $(1,5,6)$ at times $(0,2,4)$ by a line with intercept. Find the fitted value at time zero.|1.5|Center time to get $(-2,0,2)$. The slope is $10/8$ and the mean is 4. At time zero the fit gives $4-2(10/8)$.

0-4|Which operations change volume?|Strang §§4.2–4.4 · LibreTexts §8.2
A row swap reverses orientation. Adding one row to another shears the shape while preserving its signed volume. Track these effects while eliminating a matrix whose first pivot vanishes.
A=\begin{bmatrix}0&2&1\\1&1&0\\2&4&3\end{bmatrix}
Swap the first two rows. Subtract twice the new first row from the third, leaving $(0,2,3)$. Subtract row two once more. The final pivot is 2. The triangular determinant is the product of the pivots.
\det A=(-1)(1)(2)(2)=-4
A unit cube becomes a solid of volume 4. The minus sign records the orientation flip. As a check, expansion along the first row gives $-2(3)+1(4-2)=-4$. Forgetting the row swap preserves the volume but reverses the reported sign.
Replace the bottom-right entry of this matrix by $t$. At which value does the volume collapse to zero?|1|The same elimination leaves the last pivot $t-1$. The determinant is $-2(t-1)$.

0-5|How do repeated steps select an invariant direction?|Strang §§5.1–5.3 · LibreTexts §12.1
Two reservoirs exchange a quarter of their contents at every tick. Try the directions $(1,1)$ and $(1,-1)$ before expanding a characteristic polynomial. Equal levels stay equal. An imbalance shrinks.
A=\tfrac14\begin{bmatrix}3&1\\1&3\end{bmatrix},\quad A\binom{1}{-1}=\tfrac12\binom{1}{-1}
Start with $(10,2)$. Split this into the average level times $(1,1)$ plus the deviation times $(1,-1)$. Each tick scales only the deviation. After $k$ ticks the result is
A^k\binom{10}2=6\binom11+4(1/2)^k\binom1{-1}
At $k=2$ the levels are 7 and 5. Their sum remains 12. The eigenvalue one is responsible for the persistent part of the solution. The eigenvalue one half determines the rate at which the difference disappears.
Two reservoirs exchange one fifth of each balance per tick. Starting at $(15,5)$, find the first level after three ticks.|11.08|The average is 10 and the deviation is 5. A tick scales the deviation by $1-2/5=0.6$, giving $10+5(0.6)^3$.

0-6|How can a rotation remove a cross term?|Strang §§6.1–6.2 · LibreTexts Ch. 15
Consider the energy $3x^2+4xy+3y^2$. The off-diagonal entry is 2 because it contributes twice in $x^TAx$. The symmetric matrix has natural directions along the two diagonals of the plane.
A=\begin{bmatrix}3&2\\2&3\end{bmatrix},\quad u=\frac{x+y}{\sqrt2},\quad v=\frac{x-y}{\sqrt2}
The two directions are perpendicular and normalized, so the squared distance to the origin remains $u^2+v^2$. Applying the matrix to the sum direction multiplies it by 5. Applying it to the difference direction multiplies it by 1.
3x^2+4xy+3y^2=5u^2+v^2
On the unit circle the energy is $1+4u^2$. Its minimum is 1 and occurs when $x=-y$. The positive lower bound explains why the origin is a strict minimum without the circle constraint.
On $x^2+y^2=9$, find the minimum of $5x^2-6xy+5y^2$.|18|The off-diagonal entry is $-3$. The sum direction has eigenvalue 2 and the difference direction 8. Put all nine units of squared length in the sum direction.

0-7|Why does a change of basis alter the matrix?|Strang §5.6 and Appendix B · LibreTexts §6.3
Differentiate a quadratic using coordinates in the basis $(1,t,t^2)$. The images of the basis vectors are $0,1,2t$. Put their coordinate lists into columns. Now replace the third basis vector by $t^2/2$.
D=\begin{bmatrix}0&1&0\\0&0&2\\0&0&0\end{bmatrix},\quad D'=\begin{bmatrix}0&1&0\\0&0&1\\0&0&0\end{bmatrix}
The polynomial $1+3t+4t^2$ has third coordinate 8 in the new basis. Multiplication by the new matrix shifts that 8 into the middle slot. Either coordinate system must describe the same derivative.
D\begin{pmatrix}1\\3\\4\end{pmatrix}=D'\begin{pmatrix}1\\3\\8\end{pmatrix}=\begin{pmatrix}3\\8\\0\end{pmatrix}
The derivative is $3+8t$. Three applications always give zero, but the first derivative is not the zero operator. A diagonal matrix with only zero eigenvalues would vanish immediately. This is why changing basis cannot diagonalize this map.
In the basis $(1,t,t^2/2,t^3/6)$ a polynomial has coordinates $(2,4,7,9)$. Find its second derivative at $t=2$.|25|Shift twice to obtain $(7,9,0,0)$. Evaluate $7+9t$ at 2.

0-8|How can a rectangular matrix have stretch directions?|Strang §6.3 · LibreTexts §17.1
Consider a map from a plane into space. A vector and its image have different numbers of components, so asking whether the output is parallel to the input makes little sense. Compare lengths instead.
A=\begin{bmatrix}1&1\\1&0\\0&1\end{bmatrix},\quad A^TA=\begin{bmatrix}2&1\\1&2\end{bmatrix}
The square of the output length is $v^TA^TAv$. The sum and difference directions diagonalize this quadratic form with eigenvalues 3 and 1. Take square roots to recover lengths. For the greatest stretch, normalize the input, apply the matrix, then normalize the output.
v_1=\frac1{\sqrt2}\binom11,\quad u_1=\frac1{\sqrt6}\begin{pmatrix}2\\1\\1\end{pmatrix}
Check that $Av_1=\sqrt3 u_1$. Repeating the calculation for the difference gives an output perpendicular to $u_1$. The two bases live in different spaces, which is why the singular value decomposition uses two orthogonal matrices.
For this same map and input $v=(3,1)$, what is the squared length of the output discarded by keeping only the largest singular direction?|2|The difference coordinate is $(3-1)/\sqrt2$. Its stretch is 1, so its squared contribution is 2.

1-0|How can opening a second path darken a detector?|Binney & Skinner §1.2 · Griffiths §1.2
Imagine two indistinguishable ways for a photon to reach one detector. Each path alone contributes amplitude $1/3$ in magnitude. If you block either one without changing the other, the click probability at that detector is $1/9$. What changes when both are open?
A=\frac13+\frac{e^{i\phi}}3
Take the complex conjugate before multiplying. The two diagonal terms reproduce the separate probabilities. The two cross terms carry the phase difference and can have either sign.
|A|^2=\frac{2+e^{i\phi}+e^{-i\phi}}9=\frac{2+2\cos\phi}9
At phase zero, the detector clicks four times as often as with a single path. At phase $\pi$ it never clicks. This is a statement about one output. For a lossless arrangement, probability reappears at other outputs. Randomizing the phase uniformly removes the cosine term on average.
The two amplitudes reaching one detector have magnitudes $1/4$ and $1/2$. Their relative phase is $2\pi/3$. Find the probability.|0.1875|Add the squared magnitudes and the cross term $2(1/4)(1/2)(-1/2)$. The result is $3/16$.

1-1|Can two identical densities move in different ways?|Griffiths §§1.4–1.5 · Binney & Skinner §2.3
At one instant a packet has a real envelope $f(x)=A e^{-|x|/a}$ and a phase factor $e^{ikx}$, with $a>0$. First determine the positive normalization constant. The phase has unit magnitude and the two halves contribute equally.
1=2A^2\int_0^\infty e^{-2x/a}dx=A^2a
So $A=1/\sqrt a$. Differentiate the product to find the current. Multiplying by the conjugate cancels the phase factor. The term from the envelope is real, so only the derivative of the phase contributes to the imaginary part.
\psi^*\psi'=ff'+ik f^2,\quad j=\frac{\hbar k}{m}f^2
Changing $k$ to $-k$ reverses the current without changing a single position probability at that instant. This is why a picture of the density at one time is insufficient for predicting the future. The current also tells us which way probability crosses an interval boundary.
For this normalized packet take $a=2$, $k=-3$, $\hbar=m=1$. Find the current at $x=\ln 2$.|-0.75|At this position $f^2=e^{-\ln2}/2=1/4$. The phase gradient gives $j=-3/4$.

1-2|Does zero mean momentum imply zero motion?|Griffiths §§1.3, 1.6 and 2.4 · Binney & Skinner §2.3
Consider a normalized real Gaussian with $\psi\propto e^{-x^2/(4s^2)}$. Squaring its magnitude gives a normal density with variance $s^2$. The first derivative is odd, so the mean momentum vanishes. To find the spread we need a second moment.
\hat p\psi=\frac{i\hbar x}{2s^2}\psi
Because momentum is Hermitian on this decaying packet, its second moment equals the squared norm of this new function. Pull out the constants and use the known position variance.
\langle p^2\rangle=\frac{\hbar^2\langle x^2\rangle}{4s^4}=\frac{\hbar^2}{4s^2}
The product of the two standard deviations is $\hbar/2$. The kinetic energy is positive even though the average momentum is zero. Squeezing the packet to half its width multiplies that energy by four. The distinction between an average and a spread matters physically.
Set $\hbar=1,m=2$. This real Gaussian has mean kinetic energy $1/4$. Find its position standard deviation.|0.5|Use $\langle T\rangle=1/(8ms^2)$. Thus $1/(16s^2)=1/4$, giving $s=1/2$.

1-3|What stays still in a stationary state?|Griffiths §§2.1–2.2 · Binney & Skinner §5.1
A single box eigenfunction acquires a complex phase but keeps the same density. Mix the first two real eigenfunctions equally and factor out the common phase. Write $\omega=(E_2-E_1)/\hbar$.
\psi=\frac{e^{-iE_1t/\hbar}}{\sqrt2}(\phi_1+e^{-i\omega t}\phi_2)
Take the squared magnitude. Only the phase difference survives. At $x=L/4$ the two sine functions give $\phi_1=1/\sqrt L$ and $\phi_2=\sqrt{2/L}$. Substitution turns the density into a simple clock.
L|\psi(L/4,t)|^2=\frac32+\sqrt2\cos(\omega t)
The density oscillates even though each energy still has probability one half. The interference contribution integrates to zero over the box by orthogonality. A density larger than $1/L$ in one region is completely consistent with total probability one.
In the same equal superposition, find $L|\psi(3L/4,0)|^2$ to four decimals.|0.0858|The first sine stays positive but the second changes sign. The scaled density becomes $3/2-\sqrt2$.

1-4|How does a narrow well leave a finite kink?|Griffiths §§2.5–2.6 · Binney & Skinner §5.1
Replace a point attraction temporarily by a rectangular well of width $\epsilon$ and depth $g/\epsilon$. Its area stays fixed as it narrows. Integrate the stationary equation over the width. The second derivative contributes the change in slope.
-\frac{\hbar^2}{2m}\Delta\psi'-\frac g\epsilon\int_{-\epsilon/2}^{\epsilon/2}\psi\,dx=E\int_{-\epsilon/2}^{\epsilon/2}\psi\,dx
For a continuous wave the average over the width tends to $\psi(0)$. The right side vanishes for finite energy. A decaying bound state has equal values on either side, with opposite slopes $+\kappa\psi(0)$ on the left and $-\kappa\psi(0)$ on the right.
-2\kappa\psi(0)=-\frac{2mg}{\hbar^2}\psi(0)
The decay length is $\hbar^2/(mg)$. A stronger attraction gives a sharper kink and a shorter tail. Reversing the sign of the potential would demand negative $\kappa$, which fails the decay condition.
A bound state of one attractive delta has amplitude half its peak at distance $\ln 2/4$. With $\hbar=1$ and $m=2$, find the strength $g$.|2|Amplitude decays as $e^{-\kappa x}$, so $\kappa=4$. Use $g=\kappa/m$ in these units.

1-5|Why can the oscillator never be completely at rest?|Griffiths §2.3 · Binney & Skinner §3.1
At the bottom of a classical spring potential both position and momentum could vanish. A quantum state with that property would have zero uncertainty in both. Instead seek the normalized wave annihilated by $a$. Use $p=-i\hbar\,d/dx$.
a\psi_0=0\ \Longrightarrow\ \psi_0'=-\frac{m\omega}{\hbar}x\psi_0
Divide by the wavefunction and integrate. Its logarithm is quadratic, so the solution is Gaussian. Compare its squared magnitude with $e^{-x^2/(2s^2)}$ to read off the variance.
\psi_0=C e^{-m\omega x^2/(2\hbar)},\quad \langle x^2\rangle=\frac{\hbar}{2m\omega}
The potential energy average is $\hbar\omega/4$. The momentum spread contributes the same kinetic energy. Their sum is the ground energy. Omitting the factor of two when squaring the wavefunction would double the predicted position variance.
The oscillator ground density is proportional to $e^{-6x^2}$. For $m=3,\hbar=1$, find its mean potential energy.|0.5|The exponent fixes $m\omega=6$, hence $\omega=2$. Half the ground energy goes into potential energy.

1-6|Why can a transmitted amplitude exceed one?|Binney & Skinner §5.3 · Griffiths §2.7
A wave approaches an upward step with wavenumber 3 on the left and 1 on the right. For unit incident amplitude the reflected part travels backward, so it contributes a minus sign to the derivative condition.
1+r=t,\quad 3(1-r)=t
Solving gives $r=1/2$ and $t=3/2$. The transmitted density is $9/4$ in the chosen normalization. A slower wave carries less current per unit density. Divide each outgoing current magnitude by the incident current to count particles.
R=\tfrac14,\quad T=\frac13\left(\frac32\right)^2=\tfrac34
The check $R+T=1$ works. Using density alone would predict more probability leaving than entering. In the limit that the outgoing wavenumber approaches zero the transmitted amplitude approaches two, while the transmitted flux tends to zero.
A step has $q/k=1/4$. Find the sum of the reflected probability and the transmitted probability multiplied by two.|1.64|The amplitude $r=3/5$ gives $R=9/25$. Then $T=16/25$ and $R+2T=41/25$.

1-7|How does a spherical box become a one-dimensional problem?|Griffiths §4.1 · Binney & Skinner §7.2
Confine a particle inside a hard sphere of radius $a$ and choose $\ell=0$. Each thin shell carries a volume factor $r^2$. Absorb it into $u=rR$. Inside the sphere this radial wave satisfies the free one-dimensional equation.
u''+k^2u=0,\quad u=A\sin kr+B\cos kr
A nonzero cosine coefficient would make $R=u/r$ singular at the origin. Set $B=0$. The outer wall demands $\sin(ka)=0$. Normalization is now the usual integral of a sine squared on a line segment.
u_n=\sqrt{2/a}\sin(n\pi r/a),\quad E_n=\frac{\hbar^2\pi^2n^2}{2ma^2}
At the center the ground radial function $R$ has a finite limit because $\sin kr$ behaves like $kr$. The shell probability density $|u|^2$ vanishes there. A point density and a probability per unit radius answer different questions.
In the spherical box ground state, find the probability inside $a/4$ to four decimals.|0.0908|Integrate $(2/a)\sin^2(\pi r/a)$ from zero to $a/4$. This gives $1/4-1/(2\pi)$.

1-8|Why does a heavier nucleus change spectral lines?|Binney & Skinner §8.1 · Griffiths §4.2
The nucleus also moves. For electron mass $m$ and nuclear mass $M$, write the relative motion using the reduced mass $\mu$. The kinetic term penalizes localization and the Coulomb term rewards it. Try a normalized exponential with length $a$.
E(a)=\frac{\hbar^2}{2\mu a^2}-\frac ga
Differentiate with respect to the length. The minimum occurs where the two terms in the derivative cancel. Substitute the optimal length back into the energy to see which quantities scale with mass.
a=\frac{\hbar^2}{\mu g},\quad E=-\frac{\mu g^2}{2\hbar^2}
This exponential is the exact ground shape. Since $\mu=mM/(m+M)$ grows toward $m$ as $M$ increases, a heavier isotope has a smaller radius and a larger transition frequency for the same pair of levels, ignoring other corrections.
Compare toy nuclei with masses $3m$ and $9m$ and equal charge. Divide the heavier isotope’s transition frequency by the lighter one’s for the same levels.|1.2|The reduced masses are $3m/4$ and $9m/10$. Frequency scales as the reduced mass, giving $6/5$.

2-0|How can an imperfect state bound an exact energy?|Griffiths §7.1 · Binney & Skinner §9.2
Try a wavefunction $f=x(L-x)$ inside a box. It vanishes at the walls and has the right ground-state symmetry. Keep it unnormalized and divide by its squared norm at the end. Integrate by parts so the kinetic term needs only a first derivative.
\int_0^L(f')^2 dx=\int_0^L(L-2x)^2dx=L^3/3
The boundary term vanishes because $f$ is zero at each end. Expanding the square of $f$ gives $L^2x^2-2Lx^3+x^4$. Its integral is $L^5/30$, so the trial energy follows by division.
E_{\rm trial}=\frac{\hbar^2}{2m}\frac{10}{L^2}
Compare 10 with the exact coefficient $\pi^2$. The estimate is high by about 1.32 percent. In an energy expansion every excited contribution lifts the mean above the ground. Multiplying the trial state by a constant cannot improve the bound because the factor cancels.
A trial state in this box has support only on levels 1 and 3 and has energy $10\hbar^2/(2mL^2)$. What is the probability of level 3 to four decimals?|0.0017|Solve $\pi^2(1-p)+9\pi^2p=10$. The solution is $(10/\pi^2-1)/8$.

2-1|What information does a second analyzer supply?|Binney & Skinner §§1.3, 7.4 · Griffiths §4.4
A spinor $(1,e^{i\phi})^T/\sqrt2$ gives equal probabilities along z for every phase. To determine the relative phase, analyze along x and y on separate, identically prepared ensembles. The positive y bra conjugates the imaginary component.
\langle +y|\psi\rangle=\tfrac12(1-i e^{i\phi})
Multiplying by its conjugate leaves a sine. The positive x bra uses two real entries and yields a cosine. These two measurements distinguish, for example, opposite signs of a phase with the same cosine.
P_{+x}=\tfrac12(1+\cos\phi),\quad P_{+y}=\tfrac12(1+\sin\phi)
For $\phi=\pi/2$ the state is certain to pass the positive y filter. A common phase multiplying both components cancels in every probability. Changing only one phase rotates the spin direction.
A state of this form has $P_{+x}=0.8$ and $P_{+y}<1/2$. Find $P_{+y}$.|0.1|The cosine is 0.6. The sine must be negative, hence $-0.8$. Substitute in the y probability.

2-2|Why does the adjoint conjugate as well as transpose?|Griffiths §3.1 · Binney & Skinner §§1.3, 2.1
Suppose $A$ sends $(x,y)$ to $(iy,2x)$. To move it from the second slot of an inner product to the first, expand the scalar against an arbitrary vector $u$. Track which entries are complex conjugated.
\langle u|Av\rangle=2u_2^*v_1+iu_1^*v_2
In $\langle A^\dagger u|v\rangle$, the coefficients of the two components of $v$ are the conjugates of the new vector entries. Conjugating the displayed coefficients gives the required action.
A^\dagger u=\binom{2u_2}{-iu_1},\quad A^\dagger A=\begin{bmatrix}4&0\\0&1\end{bmatrix}
The expectation of the product is $4|x|^2+|y|^2$, exactly the squared output length. A plain transpose would give the wrong sign for the second term, contradicting positivity.
For $B(x,y)=((1+i)y,3ix)$, find $\langle v|B^\dagger B|v\rangle$ with normalized $v=(1,2)^T/\sqrt5$.|3.4|The squared output length is $2(4/5)+9(1/5)=17/5$.

2-3|How do intermediate states become a sum?|Binney & Skinner §§1.3, 2.1 · Griffiths §§3.1–3.3
Consider the amplitude to get from $|0\rangle$ to $|1\rangle$ through two successive operations. Insert the identity between them in a two-state basis. This organizes the calculation by intermediate alternatives.
\langle1|BA|0\rangle=\sum_{j=0}^1\langle1|B|j\rangle\langle j|A|0\rangle
Let both operations be the same Hadamard transformation, with rows $(1,1)/\sqrt2$ and $(1,-1)/\sqrt2$. The two products are equal and opposite. Without any measurement between the operations, they cancel.
P_{\rm coherent}=|\tfrac12-\tfrac12|^2=0
If an apparatus records the intermediate state and the result is ignored, add the probabilities of the recorded alternatives. The result is $1/4+1/4=1/2$. Inserting an identity in an equation does not carry out a physical measurement.
Between the two Hadamard transformations, multiply the $|1\rangle$ component by $e^{i\pi/3}$ without measuring. Find the final probability of state one.|0.25|The amplitude is $(1-e^{i\pi/3})/2$. Its squared magnitude is $(1-\cos(\pi/3))/2$.

2-4|When can a vanishing bound be misleading?|Griffiths §3.4 · Binney & Skinner §§2.1–2.3
Use the equally weighted spin state pointing halfway between x and y in the equatorial plane. Its mean z projection vanishes. Since $[\sigma_x,\sigma_y]=2i\sigma_z$, the commutator inequality only gives a zero lower bound.
\langle\sigma_x\rangle=\langle\sigma_y\rangle=1/\sqrt2
Each Pauli matrix squares to identity. Subtract the squared means from one to get the variances. Neither measurement has a definite outcome.
(\Delta\sigma_x)^2=(\Delta\sigma_y)^2=1/2
The product of standard deviations is one half even though the lower bound is zero. The expectation of a commutator depends on the state. Commuting as operators is stronger because it applies to all input vectors.
For a pure equatorial qubit with $\langle\sigma_x\rangle=0.8$, find $\Delta\sigma_x\Delta\sigma_y$.|0.48|The squared y component is $1-0.64=0.36$. The two spreads are 0.6 and 0.8.

2-5|How does a quantum packet trace a classical orbit?|Binney & Skinner §§3.2, 4.4 · Griffiths §2.3
Follow the oscillator lowering operator in the Heisenberg picture. Its commutator with the number operator is $[N,a]=-a$. Insert this into the equation of motion to obtain a scalar differential equation multiplying the operator.
\dot a_H=-i\omega a_H,\quad a_H(t)=a e^{-i\omega t}
Take the mean in a coherent state with $\alpha=1+2i$. Position is proportional to the sum of the lowering and raising operators, so the answer is twice the real part of the rotating amplitude in units of $x_0$.
\frac{\langle x(t)\rangle}{x_0}=2\cos\omega t+4\sin\omega t
The center oscillates with classical frequency. Its initial slope is positive, which checks the sign on the sine term. The wave still has a nonzero position spread. Motion of the center does not specify the full state.
For $\alpha=-2+3i$, find the maximum of $\langle x(t)\rangle/x_0$ to four decimals.|7.2111|The maximum real part equals $|\alpha|=\sqrt{13}$. Multiply by two.

2-6|How can fixed energies describe a changing molecule?|Binney & Skinner §5.2 · Griffiths §9.1
In a symmetric double well, the even and odd energy states are spread over both wells. Approximate localized states by their normalized sum and difference. Prepare the left state, which is the sum. Each energy component keeps its weight.
|L(t)\rangle=\frac{e^{-iE_et/\hbar}|e\rangle+e^{-iE_ot/\hbar}|o\rangle}{\sqrt2}
Project onto the right state. The difference of phase factors is zero initially. Factor out the average phase to leave a sine involving the energy gap $\Delta=E_o-E_e>0$.
P_R(t)=\sin^2\left(\frac{\Delta t}{2\hbar}\right)
A relative phase of $\pi$ gives complete transfer. A smaller energy splitting therefore means a longer wait. This limiting case explains why deeply separated wells can support long-lived localized preparations.
The first complete transfer occurs at 6 time units. What is the probability in the right well at time 10?|0.25|At time 6 the sine argument is $\pi/2$. At 10 it is $5\pi/6$.

2-7|What survives when only one particle is measured?|Binney & Skinner §6.1 · Griffiths §5.1
For $|\psi\rangle=(|00\rangle+|01\rangle+2|11\rangle)/\sqrt6$, group the terms by the first bit. The coefficients in each row form a vector for the second bit. The squared length of a row gives the probability of that first outcome.
|\psi\rangle=\frac{|0\rangle(|0\rangle+|1\rangle)+2|1\rangle|1\rangle}{\sqrt6}
The first outcome zero has probability $2/6$. Divide its surviving row by the square root of this probability. The normalized second state is now $(|0\rangle+|1\rangle)/\sqrt2$. The other outcome leaves the second state equal to $|1\rangle$.
P(B=1)=\tfrac13\cdot\tfrac12+\tfrac23\cdot1=\tfrac56
Ignoring the first result must reproduce the probability of the second bit measured alone. The two conditional states differ, so the state could not have been a product.
For this same preparation, measure the first bit in the x basis. Given the positive outcome, find the probability that the second bit is 1 in the original basis.|0.9|Project onto the sum of rows. The remaining amplitudes are proportional to $(1,3)$, so the probability is $9/10$.

2-8|How do ladder operators fix a measurement distribution?|Binney & Skinner §§7.1, 7.4 · Griffiths §4.3
Take the spin-one state with $m_z=1$. Apply $J_x=(J_++J_-)/2$. The raising term vanishes at the top. Lowering gives $\sqrt2\hbar$ times the middle state, so the new vector is perpendicular to the old one.
J_x|1,1\rangle=\frac{\hbar}{\sqrt2}|1,0\rangle
This immediately gives zero mean. The squared norm supplies the second moment. Along x, the three possible outcomes are $-\hbar,0,\hbar$. Call their probabilities $p_-,p_0,p_+$. Both moments constrain them.
p_+-p_-=0,\quad p_++p_-=\tfrac12
The extreme outcomes each have probability one quarter and the middle one has probability one half. No explicit change-of-basis matrix was needed because three probabilities are fixed by normalization and the two moments.
A different spin-one preparation has $\langle J_x\rangle/\hbar=-0.2$ and $\langle J_x^2\rangle/\hbar^2=0.7$. Find the probability of the negative outcome.|0.45|Subtract the mean from the scaled second moment and divide by two.

2-9|Where do the angular momentum weights come from?|Binney & Skinner §7.5 · Griffiths §4.4
Couple spin one and spin one-half. The unique highest state is $|1,1\rangle|\uparrow\rangle$. To reach total projection one half in the same multiplet, lower the total state once. Either factor can supply the decrease.
J_-|1,1\rangle|\uparrow\rangle=\hbar(\sqrt2|1,0\rangle|\uparrow\rangle+|1,1\rangle|\downarrow\rangle)
The product vectors are perpendicular. The common factor apart, the squared length is three. Divide by $\sqrt3$ to get coefficients for total spin three halves. In this same two-dimensional space, choose a perpendicular unit vector for total spin one half.
|\tfrac12,\tfrac12\rangle=\frac{|1,0\rangle|\uparrow\rangle-\sqrt2|1,1\rangle|\downarrow\rangle}{\sqrt3}
The relative minus sign cancels the inner product with the first combination. An overall sign could change without affecting measurements. Both product terms have the same total projection, as required.
For spin two combined with spin one-half, lower the maximum total state once and normalize. Find the probability that the second particle is down.|0.2|Lowering spin two gives coefficient 2 and lowering the half gives 1. The latter path has normalized squared weight $1/(4+1)$.

3-0|How can mixing shift an energy without a diagonal term?|Binney & Skinner §9.1 · Griffiths §6.1
Consider unperturbed levels 0 and 5 with real off-diagonal coupling $2\lambda$. The first diagonal expectation of the perturbation is zero. To see what happens next, write an unnormalized lower eigenvector as $(1,b)$ and multiply out its two equations.
2\lambda b=E,\quad 2\lambda+5b=Eb
At small coupling $b$ is first order. The first equation makes $E$ second order, so the product $Eb$ only matters at third order in the second equation. Dropping that term gives the leading mixing amplitude.
b\simeq-2\lambda/5,\quad E\simeq-4\lambda^2/5
The downward shift is forced by the negative relative sign in the eigenvector. Changing the sign of the coupling reverses the mixing amplitude but keeps the same leading energy change. This agrees with the exact trace, which requires opposite shifts of the two levels.
Three levels have energies $0,3,6$. The ground couples to the others with real coefficients 3 and 6 times $\lambda$. Find the leading coefficient of $\lambda^2$ in the probability of being outside the original ground state for the perturbed ground eigenvector.|2|The two admixtures are each $-\lambda$ at first order. Their squared magnitudes add. Normalization only affects this probability at higher order.

3-1|Which basis reveals a linear Stark splitting?|Binney & Skinner §9.1 · Griffiths §6.2
Imagine a degenerate even state and odd state in an electric field. The perturbation is proportional to position. Each diagonal integral vanishes by parity, but the cross term is even and may survive. Choose phases so that this element is real and positive.
W=\begin{bmatrix}0&d\\d&0\end{bmatrix}
Test the normalized sum and difference. Applying $W$ exchanges the two coefficients and multiplies by $d$. The sum therefore acquires eigenvalue $d$ and the difference acquires $-d$. The full energies separate immediately.
E_\pm=E_0\pm\lambda d+O(\lambda^2)
The combination with the lower energy has a charge distribution biased in one direction. Each original parity state had zero dipole expectation. That fact alone could never have predicted the splitting. A common diagonal correction would shift both lines together.
The first-order matrix in a degenerate pair has equal diagonal entries 4 and off-diagonal entries $3+4i,3-4i$. Find the lower first-order coefficient.|-1|Subtract the common shift. The residual eigenvalues are plus and minus the modulus of the coupling, which is 5.

3-2|Why does WKB amplitude grow near a turn?|Griffiths §§8.1–8.3
In an allowed region write a right-moving wave as $A(x)e^{iS(x)/\hbar}$ with real positive amplitude. At leading order $S'=p$. Substitute the expression into the probability current. The real derivative of the envelope drops out.
j=\frac{p(x)}m A(x)^2
A stationary stream without sources has the same current everywhere. If momentum halves, density doubles and amplitude grows by $\sqrt2$. A particle moving slowly spends longer in that region. Continuing the expression to zero momentum produces a divergence.
\frac{\hbar|p'(x)|}{p(x)^2}\ll1
This test asks whether momentum changes appreciably over a reduced wavelength. Near a simple turning point the estimate fails before the amplitude diverges. Use a local turning-point solution there and match to WKB away from it.
In units $\hbar=1$ let $p(x)=\sqrt{16-x}$ for $x<16$. At what $x$ does the WKB test ratio first reach $1/16$ as $x$ increases?|12|The ratio is $1/[2(16-x)^{3/2}]$. Solving gives $16-x=4$.

3-3|What sets the width of a resonance?|Griffiths §§9.1–9.2 · Binney & Skinner §9.3
A weak periodic drive is left on for duration $T$. In the interaction picture the slowly varying term has detuning $\delta$ and coupling $v$. Integrating over the pulse means adding complex contributions whose phase advances uniformly.
c_f=-\frac{iv}{\hbar}\int_0^T e^{i\delta t}dt
Evaluate the endpoints and pull out the midpoint phase. Dividing by the zero-detuning probability removes the coupling and keeps only the shape of the peak. The ratio at zero is obtained by continuity.
\frac{P(\delta)}{P(0)}=\left[\frac{\sin(\delta T/2)}{\delta T/2}\right]^2
The first zeros occur when the phase sweeps through a full turn. Doubling the pulse duration halves their spacing and increases the peak by four while first-order perturbation theory remains valid. A predicted probability above one signals that this approximation has failed.
For the rectangular drive, find the fraction of the peak probability at $\delta=\pi/T$ to four decimals.|0.4053|Substitution gives $(2/\pi)^2$.

3-4|How can the same Hamiltonian return a different phase?|Griffiths §§10.1–10.2 · Binney & Skinner §11.1
Move a field direction slowly around a latitude at fixed polar angle $\theta$. Use a normalized aligned spinor with entries $\cos(\theta/2)$ and $e^{i\phi}\sin(\theta/2)$. Only the second component depends on the azimuth.
i\langle n|\partial_\phi n\rangle=-\sin^2(\theta/2)
Integrate from zero to $2\pi$. The dynamical phase still depends on energy and time, but this contribution depends only on the circuit. Use the half-angle identity to relate it to the solid angle.
\gamma=-2\pi\sin^2(\theta/2)=-\pi(1-\cos\theta)
At the equator a full loop contributes a minus sign. It would be invisible in a lone state. Comparing two coherent paths with equal dynamical contributions can turn the relative sign into a measurable change of output probabilities.
Two coherent paths follow opposite latitude circuits with $\cos\theta=3/4$ and equal dynamical phases. Find the sum-port probability for a balanced recombination with no extra phase.|0.5|Their geometric phases are $-\pi/4$ and $+\pi/4$. The cosine of their difference vanishes.

3-5|Why do small scatterers look isotropic at low energy?|Griffiths §§11.2–11.3 · Binney & Skinner §5.3
In the first Born approximation, every volume element of a weak scatterer contributes with a position-dependent phase. For a constant potential $V_0$ inside radius $a$, angular integration leaves a single radial integral. Write $q$ for the magnitude of the wave-vector transfer.
I(q)=4\pi V_0\int_0^a r^2\frac{\sin qr}{qr}dr
If $qa$ is small, the phase barely changes across the target. Expand the sine ratio as $1-(qr)^2/6$ to obtain the first correction to the volume contribution.
I(q)\simeq\frac{4\pi V_0 a^3}{3}\left(1-\frac{q^2a^2}{10}\right)
At leading order every angle receives the same amplitude, proportional to the integrated potential. Squaring the amplitude doubles the coefficient of the first relative correction. This conclusion also requires a weak enough potential for the Born approximation.
Using only the first nonconstant term in the differential cross section, estimate its ratio to the forward value when $qa=0.2$.|0.992|Through second order the ratio is $1-(qa)^2/5$. The square of the correction would be fourth order.

3-6|How can two different preparations look identical?|Binney & Skinner §§6.3, 6.5
Prepare equal numbers of $|0\rangle$ and $|1\rangle$. A second laboratory prepares equal numbers of the positive and negative x states. Their lists of preparations are different. Calculate the density operator of the second mixture by adding projectors.
\rho=\tfrac14\begin{bmatrix}1&1\\1&1\end{bmatrix}+\tfrac14\begin{bmatrix}1&-1\\-1&1\end{bmatrix}
The off-diagonal terms cancel. The result is $I/2$, which is exactly the first laboratory’s density operator. For any single-qubit measurement operator $M$, the prediction therefore depends only on its trace.
\langle M\rangle=\tfrac12\operatorname{tr}M
No measurement on the qubit alone can identify its preparation procedure. A separate record correlated with the preparation changes the question because joint measurements can access information that was traced out.
One laboratory now uses an 80 percent positive x and 20 percent negative x mixture. Find the magnitude of its off-diagonal entry in the z basis.|0.3|Weight the two off-diagonal entries $1/2$ and $-1/2$ by 0.8 and 0.2.

3-7|Where does the exchange contribution come from?|Griffiths §5.1 · Binney & Skinner §10.1
Take two particles in distinct orthonormal orbitals $a,b$. For indistinguishable particles the two assignments are alternatives within one state. A symmetric spatial wave adds them and an antisymmetric wave subtracts them. Expand the expectation of an exchange-symmetric interaction $V$.
D=\langle ab|V|ab\rangle,\quad K=\langle ab|V|ba\rangle
The two direct terms are equal. The two cross terms are complex conjugates. The factor of one half from normalization cancels the factor of two in each pair. The sign of the spatial state selects the sign of the interference contribution.
\langle V\rangle_\pm=D\pm\operatorname{Re}K
For electrons the spin singlet pairs with the plus spatial combination. The triplet pairs with the minus combination. The energy difference can appear even when the interaction contains no spin operators. If the orbitals have disjoint supports a local interaction gives zero exchange overlap.
A spin-independent interaction gives singlet and triplet expectations of 11 and 7 energy units. Find the direct term.|9|Average the two energies to cancel exchange. The half-difference would instead give the exchange term.

3-8|How can phase carry information if a measurement ignores it?|Binney & Skinner §6.2
Start a qubit at zero and apply a Hadamard. An unknown operation either leaves it alone or reverses the sign on the one component. In the computational basis both possible states still give equal probabilities, so measuring now wastes the distinction.
|\psi_\pm\rangle=\frac{|0\rangle\pm|1\rangle}{\sqrt2}
Use another Hadamard. The first output takes the sum and the second takes the difference. One combination interferes destructively in each case, making the result deterministic.
H|\psi_+\rangle=|0\rangle,\quad H|\psi_-\rangle=|1\rangle
Grover search uses the same principle on many amplitudes. The oracle writes a relative sign. The diffusion step converts it into larger probability on the marked items. Reading the register before this conversion would give no benefit from the phase oracle.
Instead of reversing the sign, multiply the one component by $i$. After the final Hadamard what is the probability of zero?|0.5|The zero amplitude is $(1+i)/2$. Its squared magnitude is $2/4$.

3-9|Why can a flux shift a spectrum periodically?|Binney & Skinner §3.3 · Griffiths §5.3
A wave on a ring of radius $R$ must agree after a full turn, so its angular dependence is $e^{in\phi}$ with integer $n$. A flux through the center gives tangential vector potential $A=\Phi/(2\pi R)$. Mechanical momentum includes the vector potential.
p_{\rm mech}=\frac{\hbar n}{R}-\frac{q\Phi}{2\pi R}
Square and divide by twice the mass. Put $\alpha=q\Phi/h$. Every allowed integer now defines a parabola as the flux varies. The ground state selects the integer closest to $\alpha$.
E_n=\frac{\hbar^2}{2mR^2}(n-\alpha)^2
Raising $\alpha$ by one and relabeling $n$ by one leaves every energy available. The spectrum repeats even though a fixed labeled state changes energy. At a half-integer flux the two nearest labels tie.
At $\alpha=2.3$ find the gap from the lowest to the next energy in units of $\hbar^2/(2mR^2)$.|0.4|The nearest labels are 2 and 3. Subtract $0.3^2$ from $0.7^2$.
`.trim().split(/\n\n/).map(block=>{
 const [head,intro,first,reason,second,check,exercise]=block.split('\n')
 const [key,title,reference]=head.split('|')
 return [key,{title,reference,intro,first,reason,second,check,exercise}]
}))
