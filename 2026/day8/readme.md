# --- Day 8: Word Pass ---

- [Task](#task)
  - [Solution](./)
- [Part Two](#part-two)
- [7 Thinking Steps](#7-thinking-steps)

## Task

---

## --- Part Two ---

## 7 Thinking Steps

| Position im Stück | 0       | 1       | 2       |
|-------------------|---------|---------|---------|
| vor dem Umdrehen  | Index 2 | Index 3 | Index 4 |
| nach dem Umdrehen	 | Index 4 | Index 3 | Index 2 |

Index p = 59
Schritt N = 10
Sequenzlänge = 50

p = 59, N = 10, L = 50 → muss 9 ergeben
p = 9, N = 3, L = 8 → muss 3 ergeben

|           | p  | L (Länge vorher) | Position |
|-----------|----|------------------|----------|
| Schritt 1 | 59 | 50               | 9        |
| Schritt 2 | 9  | 8                | 1        |
| Schritt 3 | 9  | 8                | 1        |

Schritt 3: Das Stück startet bei 3 - 1 = 2. Position 1 -> 2 + 1 = 3

