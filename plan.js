// Bibelleseplan „In einem Jahr durch die Bibel“.
// Eine Zeile pro Tag: Morgens | Abends. Die erste Zeile eines Monats ist der 1.
// Abweichungen vom gedruckten Plan:
//   6. Februar:  gedruckt „Mt 23,23-29“, hier 23-39 (das Kapitel hat 39 Verse)
//   13. Mai:     gedruckt „Joh 3,19-38“, hier 19-36 (das Kapitel hat 36 Verse)
//   3. November: gedruckt „Phil“, hier Phlm (Philemon)
const PLAN = {
  id: "ein-jahr",
  name: "In einem Jahr durch die Bibel",
  monate: [
`Mt 1 | 1Mo 1, 2, 3
Mt 2 | 1Mo 4, 5, 6
Mt 3 | 1Mo 7, 8, 9
Mt 4 | 1Mo 10, 11, 12
Mt 5,1-26 | 1Mo 13, 14, 15
Mt 5,27-48 | 1Mo 16, 17
Mt 6,1-18 | 1Mo 18, 19
Mt 6,19-34 | 1Mo 20, 21, 22
Mt 7 | 1Mo 23, 24
Mt 8,1-17 | 1Mo 25, 26
Mt 8,18-34 | 1Mo 27, 28
Mt 9,1-17 | 1Mo 29, 30
Mt 9,18-38 | 1Mo 31, 32
Mt 10,1-20 | 1Mo 33, 34, 35
Mt 10,21-42 | 1Mo 36, 37, 38
Mt 11 | 1Mo 39, 40
Mt 12,1-23 | 1Mo 41, 42
Mt 12,24-50 | 1Mo 43, 44, 45
Mt 13,1-30 | 1Mo 46, 47, 48
Mt 13,31-58 | 1Mo 49, 50
Mt 14,1-21 | 2Mo 1, 2, 3
Mt 14,22-36 | 2Mo 4, 5, 6
Mt 15,1-20 | 2Mo 7, 8
Mt 15,21-39 | 2Mo 9, 10, 11
Mt 16 | 2Mo 12, 13
Mt 17 | 2Mo 14, 15
Mt 18,1-20 | 2Mo 16, 17, 18
Mt 18,21-35 | 2Mo 19, 20
Mt 19 | 2Mo 21, 22
Mt 20,1-16 | 2Mo 23, 24
Mt 20,17-34 | 2Mo 25, 26`,
`Mt 21,1-22 | 2Mo 27, 28
Mt 21,23-46 | 2Mo 29, 30
Mt 22,1-22 | 2Mo 31, 32, 33
Mt 22,23-46 | 2Mo 34, 35
Mt 23,1-22 | 2Mo 36, 37, 38
Mt 23,23-39 | 2Mo 39, 40
Mt 24,1-28 | 3Mo 1, 2, 3
Mt 24,29-51 | 3Mo 4, 5
Mt 25,1-30 | 3Mo 6, 7
Mt 25,31-46 | 3Mo 8, 9, 10
Mt 26,1-25 | 3Mo 11, 12
Mt 26,26-50 | 3Mo 13
Mt 26,51-75 | 3Mo 14
Mt 27,1-26 | 3Mo 15, 16
Mt 27,27-50 | 3Mo 17, 18
Mt 27,51-66 | 3Mo 19, 20
Mt 28 | 3Mo 21, 22
Mk 1,1-22 | 3Mo 23, 24
Mk 1,23-45 | 3Mo 25
Mk 2 | 3Mo 26, 27
Mk 3,1-19 | 4Mo 1, 2
Mk 3,20-35 | 4Mo 3, 4
Mk 4,1-20 | 4Mo 5, 6
Mk 4,21-41 | 4Mo 7, 8
Mk 5,1-20 | 4Mo 9, 10, 11
Mk 5,21-43 | 4Mo 12, 13, 14
Mk 6,1-29 | 4Mo 15, 16
Mk 6,30-56 | 4Mo 17, 18, 19
Mk 7,1-13 | 4Mo 20, 21, 22`,
`Mk 7,14-37 | 4Mo 23, 24, 25
Mk 8,1-21 | 4Mo 26, 27
Mk 8,22-38 | 4Mo 28, 29, 30
Mk 9,1-29 | 4Mo 31, 32, 33
Mk 9,30-50 | 4Mo 34, 35, 36
Mk 10,1-31 | 5Mo 1, 2
Mk 10,32-52 | 5Mo 3, 4
Mk 11,1-18 | 5Mo 5, 6, 7
Mk 11,19-33 | 5Mo 8, 9, 10
Mk 12,1-27 | 5Mo 11, 12, 13
Mk 12,28-44 | 5Mo 14, 15, 16
Mk 13,1-20 | 5Mo 17, 18, 19
Mk 13,21-37 | 5Mo 20, 21, 22
Mk 14,1-26 | 5Mo 23, 24, 25
Mk 14,27-53 | 5Mo 26, 27
Mk 14,54-72 | 5Mo 28, 29
Mk 15,1-25 | 5Mo 30, 31
Mk 15,26-47 | 5Mo 32, 33, 34
Mk 16 | Jos 1, 2, 3
Lk 1,1-20 | Jos 4, 5, 6
Lk 1,21-38 | Jos 7, 8, 9
Lk 1,39-56 | Jos 10, 11, 12
Lk 1,57-80 | Jos 13, 14, 15
Lk 2,1-24 | Jos 16, 17, 18
Lk 2,25-52 | Jos 19, 20, 21
Lk 3 | Jos 22, 23, 24
Lk 4,1-30 | Ri 1, 2, 3
Lk 4,31-44 | Ri 4, 5, 6
Lk 5,1-16 | Ri 7, 8
Lk 5,17-39 | Ri 9, 10
Lk 6,1-26 | Ri 11, 12`,
`Lk 6,27-49 | Ri 13, 14, 15
Lk 7,1-30 | Ri 16, 17, 18
Lk 7,31-50 | Ri 19, 20, 21
Lk 8,1-25 | Ruth
Lk 8,26-56 | 1Sam 1, 2, 3
Lk 9,1-17 | 1Sam 4, 5, 6
Lk 9,18-36 | 1Sam 7, 8, 9
Lk 9,37-62 | 1Sam 10, 11, 12
Lk 10,1-24 | 1Sam 13, 14
Lk 10,25-42 | 1Sam 15, 16
Lk 11,1-28 | 1Sam 17, 18
Lk 11,29-54 | 1Sam 19, 20, 21
Lk 12,1-31 | 1Sam 22, 23, 24
Lk 12,32-59 | 1Sam 25, 26
Lk 13,1-22 | 1Sam 27, 28, 29
Lk 13,23-35 | 1Sam 30, 31
Lk 14,1-24 | 2Sam 1, 2
Lk 14,25-35 | 2Sam 3, 4, 5
Lk 15,1-10 | 2Sam 6, 7, 8
Lk 15,11-32 | 2Sam 9, 10, 11
Lk 16 | 2Sam 12, 13
Lk 17,1-19 | 2Sam 14, 15
Lk 17,20-37 | 2Sam 16, 17, 18
Lk 18,1-23 | 2Sam 19, 20
Lk 18,24-43 | 2Sam 21, 22
Lk 19,1-27 | 2Sam 23, 24
Lk 19,28-48 | 1Kö 1, 2
Lk 20,1-26 | 1Kö 3, 4, 5
Lk 20,27-47 | 1Kö 6, 7
Lk 21,1-19 | 1Kö 8, 9`,
`Lk 21,20-38 | 1Kö 10, 11
Lk 22,1-20 | 1Kö 12, 13
Lk 22,21-46 | 1Kö 14, 15
Lk 22,47-71 | 1Kö 16, 17, 18
Lk 23,1-25 | 1Kö 19, 20
Lk 23,26-56 | 1Kö 21, 22
Lk 24,1-35 | 2Kö 1, 2, 3
Lk 24,36-53 | 2Kö 4, 5, 6
Joh 1,1-28 | 2Kö 7, 8, 9
Joh 1,29-51 | 2Kö 10, 11, 12
Joh 2 | 2Kö 13, 14
Joh 3,1-18 | 2Kö 15, 16
Joh 3,19-36 | 2Kö 17, 18
Joh 4,1-30 | 2Kö 19, 20, 21
Joh 4,31-54 | 2Kö 22, 23
Joh 5,1-24 | 2Kö 24, 25
Joh 5,25-47 | 1Chr 1, 2, 3
Joh 6,1-21 | 1Chr 4, 5, 6
Joh 6,22-44 | 1Chr 7, 8, 9
Joh 6,45-71 | 1Chr 10, 11, 12
Joh 7,1-27 | 1Chr 13, 14, 15
Joh 7,28-53 | 1Chr 16, 17, 18
Joh 8,1-27 | 1Chr 19, 20, 21
Joh 8,28-59 | 1Chr 22, 23, 24
Joh 9,1-23 | 1Chr 25, 26, 27
Joh 9,24-41 | 1Chr 28, 29
Joh 10,1-23 | 2Chr 1, 2, 3
Joh 10,24-42 | 2Chr 4, 5, 6
Joh 11,1-29 | 2Chr 7, 8, 9
Joh 11,30-57 | 2Chr 10, 11, 12
Joh 12,1-26 | 2Chr 13, 14`,
`Joh 12,27-50 | 2Chr 15, 16
Joh 13,1-20 | 2Chr 17, 18
Joh 13,21-38 | 2Chr 19, 20
Joh 14 | 2Chr 21, 22
Joh 15 | 2Chr 23, 24
Joh 16 | 2Chr 25, 26, 27
Joh 17 | 2Chr 28, 29
Joh 18,1-18 | 2Chr 30, 31
Joh 18,19-40 | 2Chr 32, 33
Joh 19,1-22 | 2Chr 34, 35, 36
Joh 19,23-42 | Esr 1, 2
Joh 20 | Esr 3, 4, 5
Joh 21 | Esr 6, 7, 8
Apg 1 | Esr 9, 10
Apg 2,1-21 | Neh 1, 2, 3
Apg 2,22-47 | Neh 4, 5, 6
Apg 3 | Neh 7, 8, 9
Apg 4,1-22 | Neh 10, 11
Apg 4,23-37 | Neh 12, 13
Apg 5,1-21 | Est 1, 2
Apg 5,22-42 | Est 3, 4, 5
Apg 6 | Est 6, 7, 8
Apg 7,1-21 | Est 9, 10
Apg 7,22-43 | Hi 1, 2
Apg 7,44-60 | Hi 3, 4
Apg 8,1-25 | Hi 5, 6, 7
Apg 8,26-40 | Hi 8, 9, 10
Apg 9,1-21 | Hi 11, 12, 13
Apg 9,22-43 | Hi 14, 15, 16
Apg 10,1-23 | Hi 17, 18, 19`,
`Apg 10,24-48 | Hi 20, 21
Apg 11 | Hi 22, 23, 24
Apg 12 | Hi 25, 26, 27
Apg 13,1-25 | Hi 28, 29
Apg 13,26-52 | Hi 30, 31
Apg 14 | Hi 32, 33
Apg 15,1-21 | Hi 34, 35
Apg 15,22-41 | Hi 36, 37
Apg 16,1-21 | Hi 38, 39, 40
Apg 16,22-40 | Hi 41, 42
Apg 17,1-15 | Ps 1, 2, 3
Apg 17,16-34 | Ps 4, 5, 6
Apg 18 | Ps 7, 8, 9
Apg 19,1-20 | Ps 10, 11, 12
Apg 19,21-41 | Ps 13, 14, 15
Apg 20,1-16 | Ps 16, 17
Apg 20,17-38 | Ps 18, 19
Apg 21,1-17 | Ps 20, 21, 22
Apg 21,18-40 | Ps 23, 24, 25
Apg 22 | Ps 26, 27, 28
Apg 23,1-15 | Ps 29, 30
Apg 23,16-35 | Ps 31, 32
Apg 24 | Ps 33, 34
Apg 25 | Ps 35, 36
Apg 26 | Ps 37, 38, 39
Apg 27,1-26 | Ps 40, 41, 42
Apg 27,27-44 | Ps 43, 44, 45
Apg 28 | Ps 46, 47, 48
Röm 1 | Ps 49, 50
Röm 2 | Ps 51, 52, 53
Röm 3 | Ps 54, 55, 56`,
`Röm 4 | Ps 57, 58, 59
Röm 5 | Ps 60, 61, 62
Röm 6 | Ps 63, 64, 65
Röm 7 | Ps 66, 67
Röm 8,1-21 | Ps 68, 69
Röm 8,22-39 | Ps 70, 71
Röm 9,1-15 | Ps 72, 73
Röm 9,16-33 | Ps 74, 75, 76
Röm 10 | Ps 77, 78
Röm 11,1-18 | Ps 79, 80
Röm 11,19-36 | Ps 81, 82, 83
Röm 12 | Ps 84, 85, 86
Röm 13 | Ps 87, 88
Röm 14 | Ps 89, 90
Röm 15,1-13 | Ps 91, 92, 93
Röm 15,14-33 | Ps 94, 95, 96
Röm 16 | Ps 97, 98, 99
1Kor 1 | Ps 100, 101, 102
1Kor 2 | Ps 103, 104
1Kor 3 | Ps 105, 106
1Kor 4 | Ps 107, 108, 109
1Kor 5 | Ps 110, 111, 112
1Kor 6 | Ps 113, 114, 115
1Kor 7,1-19 | Ps 116, 117, 118
1Kor 7,20-40 | Ps 119,1-88
1Kor 8 | Ps 119,89-176
1Kor 9 | Ps 120, 121, 122
1Kor 10,1-18 | Ps 123, 124, 125
1Kor 10,19-33 | Ps 126, 127, 128
1Kor 11,1-16 | Ps 129, 130, 131
1Kor 11,17-34 | Ps 132, 133, 134`,
`1Kor 12 | Ps 135, 136
1Kor 13 | Ps 137, 138, 139
1Kor 14,1-20 | Ps 140, 141, 142
1Kor 14,21-40 | Ps 143, 144, 145
1Kor 15,1-28 | Ps 146, 147
1Kor 15,29-58 | Ps 148, 149, 150
1Kor 16 | Spr 1, 2
2Kor 1 | Spr 3, 4, 5
2Kor 2 | Spr 6, 7
2Kor 3 | Spr 8, 9
2Kor 4 | Spr 10, 11, 12
2Kor 5 | Spr 13, 14, 15
2Kor 6 | Spr 16, 17, 18
2Kor 7 | Spr 19, 20, 21
2Kor 8 | Spr 22, 23, 24
2Kor 9 | Spr 25, 26
2Kor 10 | Spr 27, 28, 29
2Kor 11,1-15 | Spr 30, 31
2Kor 11,16-33 | Pred 1, 2, 3
2Kor 12 | Pred 4, 5, 6
2Kor 13 | Pred 7, 8, 9
Gal 1 | Pred 10, 11, 12
Gal 2 | Hl 1, 2, 3
Gal 3 | Hl 4, 5
Gal 4 | Hl 6, 7, 8
Gal 5 | Jes 1, 2
Gal 6 | Jes 3, 4
Eph 1 | Jes 5, 6
Eph 2 | Jes 7, 8
Eph 3 | Jes 9, 10`,
`Eph 4 | Jes 11, 12, 13
Eph 5,1-16 | Jes 14, 15, 16
Eph 5,17-33 | Jes 17, 18, 19
Eph 6 | Jes 20, 21, 22
Phil 1 | Jes 23, 24, 25
Phil 2 | Jes 26, 27
Phil 3 | Jes 28, 29
Phil 4 | Jes 30, 31
Kol 1 | Jes 32, 33
Kol 2 | Jes 34, 35, 36
Kol 3 | Jes 37, 38
Kol 4 | Jes 39, 40
1Th 1 | Jes 41, 42
1Th 2 | Jes 43, 44
1Th 3 | Jes 45, 46
1Th 4 | Jes 47, 48, 49
1Th 5 | Jes 50, 51, 52
2Th 1 | Jes 53, 54, 55
2Th 2 | Jes 56, 57, 58
2Th 3 | Jes 59, 60, 61
1Tim 1 | Jes 62, 63, 64
1Tim 2 | Jes 65, 66
1Tim 3 | Jer 1, 2
1Tim 4 | Jer 3, 4, 5
1Tim 5 | Jer 6, 7, 8
1Tim 6 | Jer 9, 10, 11
2Tim 1 | Jer 12, 13, 14
2Tim 2 | Jer 15, 16, 17
2Tim 3 | Jer 18, 19
2Tim 4 | Jer 20, 21
Tit 1 | Jer 22, 23`,
`Tit 2 | Jer 24, 25, 26
Tit 3 | Jer 27, 28, 29
Phlm | Jer 30, 31
Hebr 1 | Jer 32, 33
Hebr 2 | Jer 34, 35, 36
Hebr 3 | Jer 37, 38, 39
Hebr 4 | Jer 40, 41, 42
Hebr 5 | Jer 43, 44, 45
Hebr 6 | Jer 46, 47
Hebr 7 | Jer 48, 49
Hebr 8 | Jer 50
Hebr 9 | Jer 51, 52
Hebr 10,1-18 | Kla 1, 2
Hebr 10,19-39 | Kla 3, 4, 5
Hebr 11,1-19 | Hes 1, 2
Hebr 11,20-40 | Hes 3, 4
Hebr 12 | Hes 5, 6, 7
Hebr 13 | Hes 8, 9, 10
Jak 1 | Hes 11, 12, 13
Jak 2 | Hes 14, 15
Jak 3 | Hes 16, 17
Jak 4 | Hes 18, 19
Jak 5 | Hes 20, 21
1Pt 1 | Hes 22, 23
1Pt 2 | Hes 24, 25, 26
1Pt 3 | Hes 27, 28, 29
1Pt 4 | Hes 30, 31, 32
1Pt 5 | Hes 33, 34
2Pt 1 | Hes 35, 36
2Pt 2 | Hes 37, 38, 39`,
`2Pt 3 | Hes 40, 41
1Joh 1 | Hes 42, 43, 44
1Joh 2 | Hes 45, 46
1Joh 3 | Hes 47, 48
1Joh 4 | Dan 1, 2
1Joh 5 | Dan 3, 4
2Joh | Dan 5, 6, 7
3Joh | Dan 8, 9, 10
Jud | Dan 11, 12
Offb 1 | Hos 1, 2, 3, 4
Offb 2 | Hos 5, 6, 7, 8
Offb 3 | Hos 9, 10, 11
Offb 4 | Hos 12, 13, 14
Offb 5 | Joel
Offb 6 | Am 1, 2, 3
Offb 7 | Am 4, 5, 6
Offb 8 | Am 7, 8, 9
Offb 9 | Obadja
Offb 10 | Jona
Offb 11 | Mi 1, 2, 3
Offb 12 | Mi 4, 5
Offb 13 | Mi 6, 7
Offb 14 | Nahum
Offb 15 | Habakuk
Offb 16 | Zephanja
Offb 17 | Haggai
Offb 18 | Sach 1, 2, 3, 4
Offb 19 | Sach 5, 6, 7, 8
Offb 20 | Sach 9, 10, 11, 12
Offb 21 | Sach 13, 14
Offb 22 | Maleachi`
  ]
};

const BUECHER = {
  "1Mo": "1. Mose", "2Mo": "2. Mose", "3Mo": "3. Mose", "4Mo": "4. Mose", "5Mo": "5. Mose",
  "Jos": "Josua", "Ri": "Richter", "Ruth": "Ruth", "1Sam": "1. Samuel", "2Sam": "2. Samuel",
  "1Kö": "1. Könige", "2Kö": "2. Könige", "1Chr": "1. Chronik", "2Chr": "2. Chronik",
  "Esr": "Esra", "Neh": "Nehemia", "Est": "Esther", "Hi": "Hiob", "Ps": "Psalm", "Spr": "Sprüche",
  "Pred": "Prediger", "Hl": "Hoheslied", "Jes": "Jesaja", "Jer": "Jeremia", "Kla": "Klagelieder",
  "Hes": "Hesekiel", "Dan": "Daniel", "Hos": "Hosea", "Joel": "Joel", "Am": "Amos", "Obadja": "Obadja",
  "Jona": "Jona", "Mi": "Micha", "Nahum": "Nahum", "Habakuk": "Habakuk", "Zephanja": "Zephanja",
  "Haggai": "Haggai", "Sach": "Sacharja", "Maleachi": "Maleachi",
  "Mt": "Matthäus", "Mk": "Markus", "Lk": "Lukas", "Joh": "Johannes", "Apg": "Apostelgeschichte",
  "Röm": "Römer", "1Kor": "1. Korinther", "2Kor": "2. Korinther", "Gal": "Galater", "Eph": "Epheser",
  "Phil": "Philipper", "Kol": "Kolosser", "1Th": "1. Thessalonicher", "2Th": "2. Thessalonicher",
  "1Tim": "1. Timotheus", "2Tim": "2. Timotheus", "Tit": "Titus", "Phlm": "Philemon", "Hebr": "Hebräer",
  "Jak": "Jakobus", "1Pt": "1. Petrus", "2Pt": "2. Petrus", "1Joh": "1. Johannes", "2Joh": "2. Johannes",
  "3Joh": "3. Johannes", "Jud": "Judas", "Offb": "Offenbarung"
};
