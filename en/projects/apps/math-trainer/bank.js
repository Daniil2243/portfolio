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
    "title": "Compound growth limit",
    "topic": "Limits",
    "level": "Advanced",
    "minutes": 25,
    "statement": "<p>Evaluate lim[x→∞] (1+2/x)^(x/2+3).</p>",
    "answer": {
      "kind": "number",
      "target": "e",
      "label": "Limit"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Let n=x/2."
      },
      {
        "title": "Step 2",
        "body": "Write the expression as (1+1/n)^n · (1+1/n)^3."
      },
      {
        "title": "Step 3",
        "body": "Use the standard exponential limit."
      }
    ],
    "solution": "<p>The first factor approaches e and the second approaches 1, so the limit is e.</p>"
  },
  {
    "id": "2022-2",
    "year": 2022,
    "no": 2,
    "title": "A triangular Gram matrix",
    "topic": "Linear algebra",
    "level": "Intermediate",
    "minutes": 20,
    "statement": "<p>Let B be a 50 × 50 lower triangular matrix with diagonal entries 1 and arbitrary real entries below the diagonal. Find det(BBᵀ).</p>",
    "answer": {
      "kind": "number",
      "target": "1",
      "label": "Determinant"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Use the determinant of a product."
      },
      {
        "title": "Step 2",
        "body": "The determinant of a triangular matrix is the product of its diagonal entries."
      },
      {
        "title": "Step 3",
        "body": "Transposition preserves determinant."
      }
    ],
    "solution": "<p>det(BBᵀ)=det(B)²=1.</p>"
  },
  {
    "id": "2022-3",
    "year": 2022,
    "no": 3,
    "title": "An exponential integral",
    "topic": "Calculus",
    "level": "Advanced",
    "minutes": 30,
    "statement": "<p>Evaluate π²∫₀¹ sinh(t) dt. Express your result exactly.</p>",
    "answer": {
      "kind": "number",
      "target": "pi^2*(cosh(1)-1)",
      "label": "Integral"
    },
    "hints": [
      {
        "title": "Step 1",
        "body": "Recall sinh(t)=(eᵗ−e⁻ᵗ)/2."
      },
      {
        "title": "Step 2",
        "body": "Its antiderivative is cosh(t)."
      },
      {
        "title": "Step 3",
        "body": "Evaluate at 1 and 0."
      }
    ],
    "solution": "<p>π²[cosh(t)]₀¹=π²(cosh(1)−1).</p>"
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
    "title": "Affine solutions with parameters",
    "topic": "Functional equations",
    "level": "Advanced",
    "minutes": 35,
    "statement": "<p>Find all affine functions f(x)=ax+b with rational coefficients satisfying a²=1 and b=r+a·s, where r and s are fixed rational parameters. Enter both functions.</p>",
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
        "body": "Solve a²=1."
      },
      {
        "title": "Step 2",
        "body": "If a=1, b=r+s."
      },
      {
        "title": "Step 3",
        "body": "If a=−1, b=r−s."
      }
    ],
    "solution": "<p>Using the explicit constraints gives f(x)=x+r+s or f(x)=−x+r−s.</p>"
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
