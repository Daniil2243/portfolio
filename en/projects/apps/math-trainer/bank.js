// Independent practice formulations; archive links retained for further study.
export const SOURCES={"2020":"https://disk.yandex.ru/i/FGkuU3WKPcONvw","2021":"https://disk.yandex.ru/i/mEoJ41XdwVNYHg","2022":"https://disk.yandex.ru/i/6f2oku--NvAq_Q","2023":"https://disk.yandex.ru/i/YWmKmM6gqWU7PQ","2024":"https://disk.yandex.ru/i/PSM2Df_rmuWJsw","2025":"https://disk.yandex.ru/i/CG938uLLEve2fw"};
export const TASKS=[
  {
    "id": "2025-1",
    "year": 2025,
    "no": 1,
    "title": "Distance ratio locus",
    "topic": "Coordinate geometry",
    "level": "Intro",
    "minutes": 20,
    "statement": "<p>Two radio beacons are at A(0,0) and B(400,0). A survey point K satisfies KA = 3KB. What is the circumference of the locus of K, in meters?</p>",
    "answer": {
      "kind": "number",
      "target": "300*pi",
      "label": "Circumference (m)"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Write the squared distance equation: x² + y² = 9((x − 400)² + y²)."
      },
      {
        "title": "Step 2",
        "body": "Expand the right side and collect like terms.",
        "quiz": {
          "kind": "number",
          "prompt": "What is 400 squared?",
          "target": 160000
        }
      },
      {
        "title": "Step 3",
        "body": "Divide by 8: x² + y² − 900x + 180000 = 0."
      },
      {
        "title": "Step 4",
        "body": "Complete the square using 450²."
      },
      {
        "title": "Step 5",
        "body": "The radius is 150. Use L = 2πR."
      }
    ],
    "solution": "<p>Completing the square gives (x − 450)² + y² = 150². This circle has circumference 300π meters.</p>",
    "diagnostic": "treasure"
  },
  {
    "id": "2025-2",
    "year": 2025,
    "no": 2,
    "title": "Signs of derivative products",
    "topic": "Logic",
    "level": "Intermediate",
    "minutes": 15,
    "statement": "<p>Can seven distinct linear functions have the property that the product of the slopes of any four of them exceeds the product of the remaining three?</p>",
    "answer": {
      "kind": "yesno"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Choose all slopes negative first."
      },
      {
        "title": "Step 2",
        "body": "Four negative factors give a positive product."
      },
      {
        "title": "Step 3",
        "body": "Three negative factors give a negative product."
      }
    ],
    "solution": "<p>Yes. Choose fₖ(x)=−x+k for k=1,…,7. Any four slopes multiply to 1; the remaining three multiply to −1.</p>"
  },
  {
    "id": "2025-5",
    "year": 2025,
    "no": 5,
    "title": "Parity and rank",
    "topic": "Linear algebra",
    "level": "Intermediate",
    "minutes": 15,
    "statement": "<p>Let A be a 17 × 17 matrix whose entries vanish whenever i+j is even. Determine det A.</p>",
    "answer": {
      "kind": "number",
      "target": "0",
      "label": "det A"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Count odd rows and even columns."
      },
      {
        "title": "Step 2",
        "body": "Nine odd rows can be nonzero in only eight even columns."
      },
      {
        "title": "Step 3",
        "body": "Use linear dependence."
      }
    ],
    "solution": "<p>Nine vectors in an eight-dimensional subspace must be dependent. Thus det A=0.</p>"
  },
  {
    "id": "2024-2",
    "year": 2024,
    "no": 2,
    "title": "A vanishing product",
    "topic": "Limits",
    "level": "Intro",
    "minutes": 10,
    "statement": "<p>Let aₙ=∏ₖ₌₁ⁿ sin(kπ/17). Find the limit as n approaches infinity.</p>",
    "answer": {
      "kind": "number",
      "target": "0",
      "label": "Limit"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Look for an exact zero factor."
      },
      {
        "title": "Step 2",
        "body": "At k=17 the sine argument is π."
      },
      {
        "title": "Step 3",
        "body": "All later partial products include that factor."
      }
    ],
    "solution": "<p>sin(17π/17)=0, so aₙ=0 whenever n≥17. The limit is 0.</p>"
  },
  {
    "id": "2024-4",
    "year": 2024,
    "no": 4,
    "title": "Recover an antiderivative",
    "topic": "Calculus",
    "level": "Intermediate",
    "minutes": 20,
    "statement": "<p>Find all functions f on (0,1) satisfying f′(x)=1/(1−x)−2x. Include an arbitrary constant C.</p>",
    "answer": {
      "kind": "expressions",
      "values": [
        "-x^2-ln(1-x)+c"
      ],
      "labels": [
        "Expression"
      ]
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Integrate each term separately."
      },
      {
        "title": "Step 2",
        "body": "The integral of −2x is −x²."
      },
      {
        "title": "Step 3",
        "body": "Use the chain rule to check the sign of ln(1−x)."
      }
    ],
    "solution": "<p>f(x)=−x²−ln(1−x)+C. Differentiating restores the given derivative.</p>"
  },
  {
    "id": "2023-1",
    "year": 2023,
    "no": 1,
    "title": "Grid robot",
    "topic": "Coordinate geometry",
    "level": "Intermediate",
    "minutes": 20,
    "statement": "<p>A robot starts at (0,0); each move is a vector of integer coordinates with length 5. Determine the minimum moves to (2021,2021).</p>",
    "answer": {
      "kind": "number",
      "target": "578",
      "label": "Number of moves"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "List vectors of length 5: (±5,0), (0,±5), (±3,±4), (±4,±3)."
      },
      {
        "title": "Step 2",
        "body": "Each move increases x+y by at most 7; the target sum is 4042.",
        "quiz": {
          "kind": "number",
          "prompt": "What is 2021 + 2021?",
          "target": 4042
        }
      },
      {
        "title": "Step 3",
        "body": "288 pairs (3,4),(4,3) give (2016,2016)."
      },
      {
        "title": "Step 4",
        "body": "Complete the route using (5,0),(0,5)."
      }
    ],
    "solution": "<p>At least ceil(4042/7)=578 moves are needed. The constructed route uses 576+2=578, proving optimality.</p>"
  },
  {
    "id": "2023-2",
    "year": 2023,
    "no": 2,
    "title": "Impossible distances",
    "topic": "Coordinate geometry",
    "level": "Intermediate",
    "minutes": 20,
    "statement": "<p>Can four points in three-dimensional Euclidean space have AB=CD=5, AC=BD=5, and AD=BC=9?</p>",
    "answer": {
      "kind": "yesno"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Place A=(0,0,0), B=(5,0,0)."
      },
      {
        "title": "Step 2",
        "body": "Subtract squared distance equations to find the first coordinates of C and D."
      },
      {
        "title": "Step 3",
        "body": "Compare their separation along the first axis to CD."
      }
    ],
    "solution": "<p>For C, 81−25=25−10c, so c=−3.1. For D, 25−81=25−10d, so d=8.1. Therefore CD≥11.2, contradicting CD=5. No.</p>"
  },
  {
    "id": "2023-3",
    "year": 2023,
    "no": 3,
    "title": "A nested exponential limit",
    "topic": "Limits",
    "level": "Advanced",
    "minutes": 25,
    "statement": "<p>For x&gt;0, define g(x)=lim[r→0](((x+2)^(r+1)−x^(r+1))/2)^(1/r). Determine lim[x→∞] g(x)/x.</p>",
    "answer": {
      "kind": "number",
      "target": "e",
      "label": "Limit"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Take a logarithm. At r=0 the expression inside the outer power is 1."
      },
      {
        "title": "Step 2",
        "body": "Differentiate the numerator of the logarithmic quotient with respect to r at zero."
      },
      {
        "title": "Step 3",
        "body": "Obtain ln g(x)=((x+2)ln(x+2)−x ln x)/2. Subtract ln x."
      },
      {
        "title": "Step 4",
        "body": "Simplify to ((x+2)/2) ln(1+2/x) and apply ln(1+t)/t→1."
      }
    ],
    "solution": "<p>L’Hôpital’s rule gives ln g(x)=((x+2)ln(x+2)−x ln x)/2. Therefore ln(g(x)/x)=((x+2)/2)ln(1+2/x)→1 as x→∞. Exponentiating gives e.</p>"
  },
  {
    "id": "2022-2",
    "year": 2022,
    "no": 2,
    "title": "The divisor Gram matrix",
    "topic": "Linear algebra",
    "level": "Intermediate",
    "minutes": 20,
    "statement": "<p>Define a square matrix A of order 50. Its entry Aᵢⱼ counts the positive integers d which divide both i and j. Compute det A.</p>",
    "answer": {
      "kind": "number",
      "target": "1",
      "label": "Determinant"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Introduce a matrix B whose (i,d) entry is 1 when d divides i, and 0 otherwise."
      },
      {
        "title": "Step 2",
        "body": "Interpret the dot product of rows i and j of B."
      },
      {
        "title": "Step 3",
        "body": "Determine whether B is triangular, and examine its diagonal."
      },
      {
        "title": "Step 4",
        "body": "Apply multiplicativity of determinants and invariance under transposition."
      }
    ],
    "solution": "<p>A=BBᵀ because the dot product counts the common divisors. Since d divides i only if d≤i, B is lower triangular with diagonal 1. Therefore det A=(det B)²=1.</p>"
  },
  {
    "id": "2022-3",
    "year": 2022,
    "no": 3,
    "title": "Radial integral in four dimensions",
    "topic": "Calculus",
    "level": "Advanced",
    "minutes": 30,
    "statement": "<p>Evaluate the integral of exp(x²+y²−z²−w²) over the unit ball x²+y²+z²+w²≤1 in four-dimensional Euclidean space.</p>",
    "answer": {
      "kind": "number",
      "target": "pi^2*(cosh(1)-1)",
      "label": "Integral"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Use polar coordinates separately in the (x,y) and (z,w) planes. Each contributes an angular factor 2π and a radial Jacobian."
      },
      {
        "title": "Step 2",
        "body": "Set u=x²+y² and v=z²+w². Then the domain becomes u≥0, v≥0, u+v≤1. The factor from the two angular integrations and substitutions is π²."
      },
      {
        "title": "Step 3",
        "body": "Integrate e^(u−v) first over v from 0 to 1−u."
      },
      {
        "title": "Step 4",
        "body": "Simplify the resulting integral over u and use cosh(1)=(e+e⁻¹)/2."
      }
    ],
    "solution": "<p>I=π²∫₀¹∫₀^(1−u) e^(u−v) dv du = π²∫₀¹(e^u−e^(2u−1))du = π²[(e−1)−(e−e⁻¹)/2]=π²(cosh(1)−1).</p>"
  },
  {
    "id": "2021-2",
    "year": 2021,
    "no": 2,
    "title": "Squeeze in three dimensions",
    "topic": "Limits",
    "level": "Advanced",
    "minutes": 15,
    "statement": "<p>Determine lim[(x,y,z)→(0,0,0)] (x sin x+y sin y+z sin z)/(x²+y²+z²).</p>",
    "answer": {
      "kind": "number",
      "target": "1",
      "label": "Limit"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Write each term as x²(sin x/x), etc."
      },
      {
        "title": "Step 2",
        "body": "Each ratio tends to 1 (extend it continuously at zero)."
      },
      {
        "title": "Step 3",
        "body": "The expression is a weighted average."
      }
    ],
    "solution": "<p>The weights are nonnegative and sum to 1. As all ratios approach 1, the weighted average does too.</p>"
  },
  {
    "id": "2021-9",
    "year": 2021,
    "no": 9,
    "title": "Parameterized function equation",
    "topic": "Functional equations",
    "level": "Advanced",
    "minutes": 35,
    "statement": "<p>Let r and s be fixed rational numbers. Find all maps f: ℚ→ℚ such that f(x+f(y))=f(x+r)+y+s for every rational x and y. Express both solutions using r and s.</p>",
    "answer": {
      "kind": "expressions",
      "values": [
        "x+r+s",
        "-x+r-s"
      ],
      "labels": [
        "First function f(x)",
        "Second function f(x)"
      ]
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Put c=f(0). Substitute y=0 and compare with the original equation."
      },
      {
        "title": "Step 2",
        "body": "Shift x and define h(x)=f(x)−c to obtain h(x+h(y))=h(x)+y."
      },
      {
        "title": "Step 3",
        "body": "Set x=0 to obtain h(h(y))=y; then substitute h(y) for y in the equation."
      },
      {
        "title": "Step 4",
        "body": "The resulting function is additive on the rationals, so h(x)=ax. The involution forces a²=1."
      },
      {
        "title": "Step 5",
        "body": "Substitute f(x)=ax+c in the initial equation to determine c."
      }
    ],
    "solution": "<p>The y=0 substitution yields f(x+c)=f(x+r)+s. A shift gives h(x+h(y))=h(x)+y. Hence h(h(y))=y and h(x+y)=h(x)+h(y). On ℚ every additive h is ax, so a²=1. Substitution gives ac=ar+s, thus c=r+a·s. The two solutions are f(x)=x+r+s and f(x)=−x+r−s. Both satisfy the equation.</p>"
  },
  {
    "id": "2020-1",
    "year": 2020,
    "no": 1,
    "title": "Factorial remainder bound",
    "topic": "Series",
    "level": "Advanced",
    "minutes": 20,
    "statement": "<p>Is 10!·e−⌊10!·e⌋ less than 1/10?</p>",
    "answer": {
      "kind": "yesno"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Expand e=∑ₖ₌₀∞1/k!."
      },
      {
        "title": "Step 2",
        "body": "The terms through k=10 become integers after multiplying by 10!."
      },
      {
        "title": "Step 3",
        "body": "Bound the tail by (1/11)∑ⱼ₌₀∞(1/12)^j &lt; 1/10."
      }
    ],
    "solution": "<p>The positive remainder is bounded by 12/121&lt;0.1. It is less than 1, so it is the fractional part. Yes.</p>"
  },
  {
    "id": "2020-2",
    "year": 2020,
    "no": 2,
    "title": "A continuous idempotent value",
    "topic": "Functional equations",
    "level": "Intermediate",
    "minutes": 25,
    "statement": "<p>Find all continuous real-valued functions f on ℝ with f(x)²=f(x) for every real x. Enter both functions.</p>",
    "answer": {
      "kind": "expressions",
      "values": [
        "0",
        "1"
      ],
      "labels": [
        "First function f(x)",
        "Second function f(x)"
      ]
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Factor the relation as f(x)(f(x)−1)=0."
      },
      {
        "title": "Step 2",
        "body": "Every value is 0 or 1."
      },
      {
        "title": "Step 3",
        "body": "A continuous function on a connected interval cannot jump between these values."
      }
    ],
    "solution": "<p>By the intermediate value theorem, f is constant. The two solutions are f(x)=0 and f(x)=1.</p>"
  },
  {
    "id": "2020-5",
    "year": 2020,
    "no": 5,
    "title": "Straight paths on a surface",
    "topic": "Coordinate geometry",
    "level": "Advanced",
    "minutes": 25,
    "statement": "<p>On 2z=x²−y², find a point joining (0,0,0) and (2,0,2) by two straight segments lying on the surface.</p>",
    "answer": {
      "kind": "points",
      "count": 1,
      "dimensions": 3,
      "alternatives": [
        [
          [
            1,
            1,
            0
          ]
        ],
        [
          [
            1,
            -1,
            0
          ]
        ]
      ],
      "labels": [
        "Intermediate point"
      ]
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Factor x²−y²=(x−y)(x+y)."
      },
      {
        "title": "Step 2",
        "body": "Through the origin, try y=x, z=0 or y=−x, z=0."
      },
      {
        "title": "Step 3",
        "body": "Intersect y=x with x+y=2."
      }
    ],
    "solution": "<p>The point (1,1,0) works: first use (t,t,0), then (1+t,1−t,2t) for 0≤t≤1. By symmetry (1,−1,0) also works.</p>"
  },
  {
    "id": "warm-square",
    "year": "warm",
    "no": 1,
    "title": "Missing middle term",
    "topic": "Algebra",
    "level": "Warm-up",
    "minutes": 7,
    "statement": "<p>Expand (x−2)².</p>",
    "answer": {
      "kind": "expressions",
      "values": [
        "x^2-4*x+4"
      ],
      "labels": [
        "Expression"
      ]
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Write (x−2)(x−2)."
      },
      {
        "title": "Step 2",
        "body": "Multiply all four pairs of terms.",
        "quiz": {
          "kind": "number",
          "prompt": "What is (−2) × (−2)?",
          "target": 4
        }
      },
      {
        "title": "Step 3",
        "body": "Combine −2x and −2x."
      }
    ],
    "solution": "<p>x²−4x+4.</p>",
    "diagnostic": "square"
  },
  {
    "id": "warm-circles",
    "year": "warm",
    "no": 2,
    "title": "Intersecting circles",
    "topic": "Coordinate geometry",
    "level": "Warm-up",
    "minutes": 12,
    "statement": "<p>Find both intersections of x²+y²=25 and (x−8)²+y²=25.</p>",
    "answer": {
      "kind": "points",
      "count": 2,
      "dimensions": 2,
      "alternatives": [
        [
          [
            4,
            3
          ],
          [
            4,
            -3
          ]
        ]
      ],
      "labels": [
        "First point",
        "Second point"
      ]
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Subtract the two equations."
      },
      {
        "title": "Step 2",
        "body": "The result is −16x+64=0.",
        "quiz": {
          "kind": "number",
          "prompt": "What is 64 / 16?",
          "target": 4
        }
      },
      {
        "title": "Step 3",
        "body": "Use x=4 in the first equation; remember both square roots."
      }
    ],
    "solution": "<p>x=4 and y=±3, so (4,3) and (4,−3).</p>"
  },
  {
    "id": "warm-function",
    "year": "warm",
    "no": 3,
    "title": "Additive functions",
    "topic": "Functional equations",
    "level": "Warm-up",
    "minutes": 10,
    "statement": "<p>For an additive function f:ℚ→ℚ with f(1)=3, find f(x).</p>",
    "answer": {
      "kind": "expressions",
      "values": [
        "3*x"
      ],
      "labels": [
        "Expression"
      ]
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Additivity gives f(0)=0 and f(n)=3n."
      },
      {
        "title": "Step 2",
        "body": "For an integer q>0, qf(1/q)=3."
      },
      {
        "title": "Step 3",
        "body": "Use f(p/q)=pf(1/q)."
      }
    ],
    "solution": "<p>For every rational p/q, f(p/q)=3p/q. Thus f(x)=3x.</p>"
  },
  {
    "id": "warm-distance",
    "year": "warm",
    "no": 4,
    "title": "Distance on a map",
    "topic": "Coordinate geometry",
    "level": "Warm-up",
    "minutes": 5,
    "statement": "<p>Find the distance from A(2,1) to B(5,5).</p>",
    "answer": {
      "kind": "number",
      "target": "5",
      "label": "Distance"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Coordinate differences are 3 and 4.",
        "quiz": {
          "kind": "number",
          "prompt": "What is 3² + 4²?",
          "target": 25
        }
      },
      {
        "title": "Step 2",
        "body": "Apply the Pythagorean theorem."
      }
    ],
    "solution": "<p>√(3²+4²)=5.</p>"
  }
];
