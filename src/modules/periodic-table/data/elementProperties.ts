// AUTO-GENERATED from verified authoritative primary datasets on 2026-11-27:
// - CIAAW Standard Atomic Weights 2024 (https://www.ciaaw.org/atomic-weights.htm)
// - CIAAW Abridged Standard Atomic Weights 2024 (https://www.ciaaw.org/abridged-atomic-weights.htm)
// - NIST Atomic Spectra Database Ground States & Ionization Energies (https://physics.nist.gov/ASD)
// - NIH/NCBI PubChem Periodic Table JSON (https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON)
// Missing measurements are preserved as null; no values are fabricated.

import type { ElementPropertiesRecord } from '../domain/types'

export const ELEMENT_PROPERTIES: Readonly<Record<number, ElementPropertiesRecord>> = {
  "1": {
    "atomicWeight": {
      "kind": "interval",
      "low": 1.00784,
      "high": 1.00811,
      "footnotes": [
        "m"
      ],
      "raw": "[1.007 84, 1.008 11]"
    },
    "abridgedWeight": {
      "value": 1.008,
      "uncertainty": 0.0002,
      "raw": "1.0080 ± 0.0002"
    },
    "electronConfig": {
      "nistRaw": "1s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 13.598434599702,
      "uncertainty": 1.2e-11,
      "status": "predicted",
      "ref": "HDEL"
    },
    "electronegativityPauling": 2.2,
    "vanDerWaalsRadiusPm": 120,
    "electronAffinityEv": 0.754,
    "oxidationStates": [
      1,
      -1
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 13.81,
    "boilingPointK": 20.28,
    "densityKgM3": 0.08988,
    "discovery": {
      "kind": "year",
      "year": 1766,
      "label": "1766"
    }
  },
  "2": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 4.002602,
      "uncertainty": 0.000002,
      "footnotes": [
        "g",
        "r"
      ],
      "raw": "4.002602(2)"
    },
    "abridgedWeight": {
      "value": 4.0026,
      "uncertainty": 0.0001,
      "raw": "4.0026 ± 0.0001"
    },
    "electronConfig": {
      "nistRaw": "1s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 24.587389011,
      "uncertainty": 2.5e-8,
      "status": "measured",
      "ref": "L17714"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": 140,
    "electronAffinityEv": null,
    "oxidationStates": [
      0
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 0.95,
    "boilingPointK": 4.22,
    "densityKgM3": 0.1785,
    "discovery": {
      "kind": "year",
      "year": 1868,
      "label": "1868"
    }
  },
  "3": {
    "atomicWeight": {
      "kind": "interval",
      "low": 6.938,
      "high": 6.997,
      "footnotes": [
        "m"
      ],
      "raw": "[6.938, 6.997]"
    },
    "abridgedWeight": {
      "value": 6.94,
      "uncertainty": 0.06,
      "raw": "6.94 ± 0.06"
    },
    "electronConfig": {
      "nistRaw": "1s2.2s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.391714996,
      "uncertainty": 2.2e-8,
      "status": "measured",
      "ref": "L12261"
    },
    "electronegativityPauling": 0.98,
    "vanDerWaalsRadiusPm": 182,
    "electronAffinityEv": 0.618,
    "oxidationStates": [
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 453.65,
    "boilingPointK": 1615,
    "densityKgM3": 534,
    "discovery": {
      "kind": "year",
      "year": 1817,
      "label": "1817"
    }
  },
  "4": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 9.0121831,
      "uncertainty": 5e-7,
      "footnotes": [],
      "raw": "9.0121831(5)"
    },
    "abridgedWeight": {
      "value": 9.0122,
      "uncertainty": 0.0001,
      "raw": "9.0122 ± 0.0001"
    },
    "electronConfig": {
      "nistRaw": "1s2.2s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 9.322699,
      "uncertainty": 0.000007,
      "status": "measured",
      "ref": "L5964"
    },
    "electronegativityPauling": 1.57,
    "vanDerWaalsRadiusPm": 153,
    "electronAffinityEv": null,
    "oxidationStates": [
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1560,
    "boilingPointK": 2744,
    "densityKgM3": 1850,
    "discovery": {
      "kind": "year",
      "year": 1798,
      "label": "1798"
    }
  },
  "5": {
    "atomicWeight": {
      "kind": "interval",
      "low": 10.806,
      "high": 10.821,
      "footnotes": [
        "m"
      ],
      "raw": "[10.806, 10.821]"
    },
    "abridgedWeight": {
      "value": 10.81,
      "uncertainty": 0.02,
      "raw": "10.81 ± 0.02"
    },
    "electronConfig": {
      "nistRaw": "1s2.2s2.2p",
      "groundLevel": "2P*<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 8.298019,
      "uncertainty": 0.000003,
      "status": "measured",
      "ref": "L12312"
    },
    "electronegativityPauling": 2.04,
    "vanDerWaalsRadiusPm": 192,
    "electronAffinityEv": 0.277,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2348,
    "boilingPointK": 4273,
    "densityKgM3": 2370,
    "discovery": {
      "kind": "year",
      "year": 1808,
      "label": "1808"
    }
  },
  "6": {
    "atomicWeight": {
      "kind": "interval",
      "low": 12.0096,
      "high": 12.0116,
      "footnotes": [],
      "raw": "[12.0096, 12.0116]"
    },
    "abridgedWeight": {
      "value": 12.011,
      "uncertainty": 0.002,
      "raw": "12.011 ± 0.002"
    },
    "electronConfig": {
      "nistRaw": "1s2.2s2.2p2",
      "groundLevel": "3P0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 11.260288,
      "uncertainty": 0.0000011,
      "status": "measured",
      "ref": "L20057"
    },
    "electronegativityPauling": 2.55,
    "vanDerWaalsRadiusPm": 170,
    "electronAffinityEv": 1.263,
    "oxidationStates": [
      4,
      2,
      -4
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 3823,
    "boilingPointK": 4098,
    "densityKgM3": 2267,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "7": {
    "atomicWeight": {
      "kind": "interval",
      "low": 14.00643,
      "high": 14.00728,
      "footnotes": [
        "m"
      ],
      "raw": "[14.006 43, 14.007 28]"
    },
    "abridgedWeight": {
      "value": 14.007,
      "uncertainty": 0.001,
      "raw": "14.007 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "1s2.2s2.2p3",
      "groundLevel": "4S*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          3
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 14.53413,
      "uncertainty": 0.00004,
      "status": "measured",
      "ref": "L1411"
    },
    "electronegativityPauling": 3.04,
    "vanDerWaalsRadiusPm": 155,
    "electronAffinityEv": null,
    "oxidationStates": [
      5,
      4,
      3,
      2,
      1,
      -1,
      -2,
      -3
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 63.15,
    "boilingPointK": 77.36,
    "densityKgM3": 1.2506,
    "discovery": {
      "kind": "year",
      "year": 1772,
      "label": "1772"
    }
  },
  "8": {
    "atomicWeight": {
      "kind": "interval",
      "low": 15.99903,
      "high": 15.99977,
      "footnotes": [
        "m"
      ],
      "raw": "[15.999 03, 15.999 77]"
    },
    "abridgedWeight": {
      "value": 15.999,
      "uncertainty": 0.001,
      "raw": "15.999 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "1s2.2s2.2p4",
      "groundLevel": "3P<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          4
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 13.618055,
      "uncertainty": 0.000007,
      "status": "measured",
      "ref": "L74,L3760"
    },
    "electronegativityPauling": 3.44,
    "vanDerWaalsRadiusPm": 152,
    "electronAffinityEv": 1.461,
    "oxidationStates": [
      -2
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 54.36,
    "boilingPointK": 90.2,
    "densityKgM3": 1.429,
    "discovery": {
      "kind": "year",
      "year": 1774,
      "label": "1774"
    }
  },
  "9": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 18.998403162,
      "uncertainty": 5e-9,
      "footnotes": [],
      "raw": "18.998403162(5)"
    },
    "abridgedWeight": {
      "value": 18.998,
      "uncertainty": 0.001,
      "raw": "18.998 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "1s2.2s2.2p5",
      "groundLevel": "2P*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          5
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 17.42282,
      "uncertainty": 0.00005,
      "status": "measured",
      "ref": "L7481,L526"
    },
    "electronegativityPauling": 3.98,
    "vanDerWaalsRadiusPm": 135,
    "electronAffinityEv": 3.339,
    "oxidationStates": [
      -1
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 53.53,
    "boilingPointK": 85.03,
    "densityKgM3": 1.696,
    "discovery": {
      "kind": "year",
      "year": 1670,
      "label": "1670"
    }
  },
  "10": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 20.1797,
      "uncertainty": 0.0006,
      "footnotes": [
        "g",
        "m"
      ],
      "raw": "20.1797(6)"
    },
    "abridgedWeight": {
      "value": 20.18,
      "uncertainty": 0.001,
      "raw": "20.180 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "1s2.2s2.2p6",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 21.564541,
      "uncertainty": 0.000007,
      "status": "measured",
      "ref": "L8826,L1407"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": 154,
    "electronAffinityEv": null,
    "oxidationStates": [
      0
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 24.56,
    "boilingPointK": 27.07,
    "densityKgM3": 0.8999,
    "discovery": {
      "kind": "year",
      "year": 1898,
      "label": "1898"
    }
  },
  "11": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 22.98976928,
      "uncertainty": 2e-8,
      "footnotes": [],
      "raw": "22.98976928(2)"
    },
    "abridgedWeight": {
      "value": 22.99,
      "uncertainty": 0.001,
      "raw": "22.990 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ne].3s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.13907696,
      "uncertainty": 2.5e-7,
      "status": "measured",
      "ref": "L10921,L9648"
    },
    "electronegativityPauling": 0.93,
    "vanDerWaalsRadiusPm": 227,
    "electronAffinityEv": 0.548,
    "oxidationStates": [
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 370.95,
    "boilingPointK": 1156,
    "densityKgM3": 970,
    "discovery": {
      "kind": "year",
      "year": 1807,
      "label": "1807"
    }
  },
  "12": {
    "atomicWeight": {
      "kind": "interval",
      "low": 24.304,
      "high": 24.307,
      "footnotes": [],
      "raw": "[24.304, 24.307]"
    },
    "abridgedWeight": {
      "value": 24.305,
      "uncertainty": 0.002,
      "raw": "24.305 ± 0.002"
    },
    "electronConfig": {
      "nistRaw": "[Ne].3s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.646236,
      "uncertainty": 0.000004,
      "status": "measured",
      "ref": "L10635,L6969"
    },
    "electronegativityPauling": 1.31,
    "vanDerWaalsRadiusPm": 173,
    "electronAffinityEv": null,
    "oxidationStates": [
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 923,
    "boilingPointK": 1363,
    "densityKgM3": 1740,
    "discovery": {
      "kind": "year",
      "year": 1808,
      "label": "1808"
    }
  },
  "13": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 26.9815384,
      "uncertainty": 3e-7,
      "footnotes": [],
      "raw": "26.9815384(3)"
    },
    "abridgedWeight": {
      "value": 26.982,
      "uncertainty": 0.001,
      "raw": "26.982 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ne].3s2.3p",
      "groundLevel": "2P*<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.985769,
      "uncertainty": 0.000003,
      "status": "measured",
      "ref": "L7215,L10321"
    },
    "electronegativityPauling": 1.61,
    "vanDerWaalsRadiusPm": 184,
    "electronAffinityEv": 0.441,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 933.437,
    "boilingPointK": 2792,
    "densityKgM3": 2700,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "14": {
    "atomicWeight": {
      "kind": "interval",
      "low": 28.084,
      "high": 28.086,
      "footnotes": [],
      "raw": "[28.084, 28.086]"
    },
    "abridgedWeight": {
      "value": 28.085,
      "uncertainty": 0.001,
      "raw": "28.085 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ne].3s2.3p2",
      "groundLevel": "3P0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 8.15168,
      "uncertainty": 0.00003,
      "status": "measured",
      "ref": "L5815"
    },
    "electronegativityPauling": 1.9,
    "vanDerWaalsRadiusPm": 210,
    "electronAffinityEv": 1.385,
    "oxidationStates": [
      4,
      2,
      -4
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1687,
    "boilingPointK": 3538,
    "densityKgM3": 2329.6,
    "discovery": {
      "kind": "year",
      "year": 1854,
      "label": "1854"
    }
  },
  "15": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 30.973761998,
      "uncertainty": 5e-9,
      "footnotes": [],
      "raw": "30.973761998(5)"
    },
    "abridgedWeight": {
      "value": 30.974,
      "uncertainty": 0.001,
      "raw": "30.974 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ne].3s2.3p3",
      "groundLevel": "4S*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          3
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 10.486686,
      "uncertainty": 0.000015,
      "status": "measured",
      "ref": "L5148"
    },
    "electronegativityPauling": 2.19,
    "vanDerWaalsRadiusPm": 180,
    "electronAffinityEv": 0.746,
    "oxidationStates": [
      5,
      3,
      -3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 317.3,
    "boilingPointK": 553.65,
    "densityKgM3": 1820,
    "discovery": {
      "kind": "year",
      "year": 1669,
      "label": "1669"
    }
  },
  "16": {
    "atomicWeight": {
      "kind": "interval",
      "low": 32.059,
      "high": 32.076,
      "footnotes": [],
      "raw": "[32.059, 32.076]"
    },
    "abridgedWeight": {
      "value": 32.06,
      "uncertainty": 0.02,
      "raw": "32.06 ± 0.02"
    },
    "electronConfig": {
      "nistRaw": "[Ne].3s2.3p4",
      "groundLevel": "3P<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          4
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 10.3600167,
      "uncertainty": 0.0000014,
      "status": "measured",
      "ref": "L23116"
    },
    "electronegativityPauling": 2.58,
    "vanDerWaalsRadiusPm": 180,
    "electronAffinityEv": 2.077,
    "oxidationStates": [
      6,
      4,
      -2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 388.36,
    "boilingPointK": 717.75,
    "densityKgM3": 2067,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "17": {
    "atomicWeight": {
      "kind": "interval",
      "low": 35.446,
      "high": 35.457,
      "footnotes": [
        "m"
      ],
      "raw": "[35.446, 35.457]"
    },
    "abridgedWeight": {
      "value": 35.45,
      "uncertainty": 0.01,
      "raw": "35.45 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Ne].3s2.3p5",
      "groundLevel": "2P*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          5
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 12.967633,
      "uncertainty": 0.000016,
      "status": "measured",
      "ref": "L19191"
    },
    "electronegativityPauling": 3.16,
    "vanDerWaalsRadiusPm": 175,
    "electronAffinityEv": 3.617,
    "oxidationStates": [
      7,
      5,
      1,
      -1
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 171.65,
    "boilingPointK": 239.11,
    "densityKgM3": 3.214,
    "discovery": {
      "kind": "year",
      "year": 1774,
      "label": "1774"
    }
  },
  "18": {
    "atomicWeight": {
      "kind": "interval",
      "low": 39.792,
      "high": 39.963,
      "footnotes": [],
      "raw": "[39.792, 39.963]"
    },
    "abridgedWeight": {
      "value": 39.95,
      "uncertainty": 0.16,
      "raw": "39.95 ± 0.16"
    },
    "electronConfig": {
      "nistRaw": "[Ne].3s2.3p6",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 15.7596119,
      "uncertainty": 5e-7,
      "status": "measured",
      "ref": "L9217"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": 188,
    "electronAffinityEv": null,
    "oxidationStates": [
      0
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 83.8,
    "boilingPointK": 87.3,
    "densityKgM3": 1.7837,
    "discovery": {
      "kind": "year",
      "year": 1894,
      "label": "1894"
    }
  },
  "19": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 39.0983,
      "uncertainty": 0.0001,
      "footnotes": [],
      "raw": "39.0983(1)"
    },
    "abridgedWeight": {
      "value": 39.098,
      "uncertainty": 0.001,
      "raw": "39.098 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].4s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          4,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 4.34066373,
      "uncertainty": 9e-8,
      "status": "measured",
      "ref": "L5451,L5783,L7185"
    },
    "electronegativityPauling": 0.82,
    "vanDerWaalsRadiusPm": 275,
    "electronAffinityEv": 0.501,
    "oxidationStates": [
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 336.53,
    "boilingPointK": 1032,
    "densityKgM3": 890,
    "discovery": {
      "kind": "year",
      "year": 1807,
      "label": "1807"
    }
  },
  "20": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 40.078,
      "uncertainty": 0.004,
      "footnotes": [
        "g"
      ],
      "raw": "40.078(4)"
    },
    "abridgedWeight": {
      "value": 40.078,
      "uncertainty": 0.004,
      "raw": "40.078 ± 0.004"
    },
    "electronConfig": {
      "nistRaw": "[Ar].4s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          4,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.113154921,
      "uncertainty": 5e-10,
      "status": "measured",
      "ref": "L22848"
    },
    "electronegativityPauling": 1,
    "vanDerWaalsRadiusPm": 231,
    "electronAffinityEv": null,
    "oxidationStates": [
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1115,
    "boilingPointK": 1757,
    "densityKgM3": 1540,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "21": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 44.955907,
      "uncertainty": 0.000004,
      "footnotes": [],
      "raw": "44.955907(4)"
    },
    "abridgedWeight": {
      "value": 44.956,
      "uncertainty": 0.001,
      "raw": "44.956 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d.4s2",
      "groundLevel": "2D<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          1
        ],
        [
          4,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.56149,
      "uncertainty": 0.00006,
      "status": "measured",
      "ref": "L7185,L2110"
    },
    "electronegativityPauling": 1.36,
    "vanDerWaalsRadiusPm": 211,
    "electronAffinityEv": 0.188,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1814,
    "boilingPointK": 3109,
    "densityKgM3": 2990,
    "discovery": {
      "kind": "year",
      "year": 1879,
      "label": "1879"
    }
  },
  "22": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 47.867,
      "uncertainty": 0.001,
      "footnotes": [],
      "raw": "47.867(1)"
    },
    "abridgedWeight": {
      "value": 47.867,
      "uncertainty": 0.001,
      "raw": "47.867 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d2.4s2",
      "groundLevel": "3F<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          2
        ],
        [
          4,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.82812,
      "uncertainty": 0.000012,
      "status": "measured",
      "ref": "L17996"
    },
    "electronegativityPauling": 1.54,
    "vanDerWaalsRadiusPm": 187,
    "electronAffinityEv": 0.079,
    "oxidationStates": [
      4,
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1941,
    "boilingPointK": 3560,
    "densityKgM3": 4500,
    "discovery": {
      "kind": "year",
      "year": 1791,
      "label": "1791"
    }
  },
  "23": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 50.9415,
      "uncertainty": 0.0001,
      "footnotes": [],
      "raw": "50.9415(1)"
    },
    "abridgedWeight": {
      "value": 50.942,
      "uncertainty": 0.001,
      "raw": "50.942 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d3.4s2",
      "groundLevel": "4F<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          3
        ],
        [
          4,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.746187,
      "uncertainty": 0.000021,
      "status": "measured",
      "ref": "L17712,L20010"
    },
    "electronegativityPauling": 1.63,
    "vanDerWaalsRadiusPm": 179,
    "electronAffinityEv": 0.525,
    "oxidationStates": [
      5,
      4,
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2183,
    "boilingPointK": 3680,
    "densityKgM3": 6000,
    "discovery": {
      "kind": "year",
      "year": 1801,
      "label": "1801"
    }
  },
  "24": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 51.9961,
      "uncertainty": 0.0006,
      "footnotes": [],
      "raw": "51.9961(6)"
    },
    "abridgedWeight": {
      "value": 51.996,
      "uncertainty": 0.001,
      "raw": "51.996 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d5.4s",
      "groundLevel": "7S<3>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          5
        ],
        [
          4,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.76651,
      "uncertainty": 0.00004,
      "status": "measured",
      "ref": "L7185,L2832"
    },
    "electronegativityPauling": 1.66,
    "vanDerWaalsRadiusPm": 189,
    "electronAffinityEv": 0.666,
    "oxidationStates": [
      6,
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2180,
    "boilingPointK": 2944,
    "densityKgM3": 7150,
    "discovery": {
      "kind": "year",
      "year": 1797,
      "label": "1797"
    }
  },
  "25": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 54.938043,
      "uncertainty": 0.000002,
      "footnotes": [],
      "raw": "54.938043(2)"
    },
    "abridgedWeight": {
      "value": 54.938,
      "uncertainty": 0.001,
      "raw": "54.938 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d5.4s2",
      "groundLevel": "6S<5/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          5
        ],
        [
          4,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.434038,
      "uncertainty": 0.0000012,
      "status": "measured",
      "ref": "L19057"
    },
    "electronegativityPauling": 1.55,
    "vanDerWaalsRadiusPm": 197,
    "electronAffinityEv": null,
    "oxidationStates": [
      7,
      4,
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1519,
    "boilingPointK": 2334,
    "densityKgM3": 7300,
    "discovery": {
      "kind": "year",
      "year": 1774,
      "label": "1774"
    }
  },
  "26": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 55.845,
      "uncertainty": 0.002,
      "footnotes": [],
      "raw": "55.845(2)"
    },
    "abridgedWeight": {
      "value": 55.845,
      "uncertainty": 0.002,
      "raw": "55.845 ± 0.002"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d6.4s2",
      "groundLevel": "5D<4>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          6
        ],
        [
          4,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.9024681,
      "uncertainty": 0.0000012,
      "status": "measured",
      "ref": "L7743c109"
    },
    "electronegativityPauling": 1.83,
    "vanDerWaalsRadiusPm": 194,
    "electronAffinityEv": 0.163,
    "oxidationStates": [
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1811,
    "boilingPointK": 3134,
    "densityKgM3": 7874,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "27": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 58.933194,
      "uncertainty": 0.000003,
      "footnotes": [],
      "raw": "58.933194(3)"
    },
    "abridgedWeight": {
      "value": 58.933,
      "uncertainty": 0.001,
      "raw": "58.933 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d7.4s2",
      "groundLevel": "4F<9/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          7
        ],
        [
          4,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.88101,
      "uncertainty": 0.00012,
      "status": "measured",
      "ref": "L10545"
    },
    "electronegativityPauling": 1.88,
    "vanDerWaalsRadiusPm": 192,
    "electronAffinityEv": 0.661,
    "oxidationStates": [
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1768,
    "boilingPointK": 3200,
    "densityKgM3": 8860,
    "discovery": {
      "kind": "year",
      "year": 1735,
      "label": "1735"
    }
  },
  "28": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 58.6934,
      "uncertainty": 0.0004,
      "footnotes": [
        "r"
      ],
      "raw": "58.6934(4)"
    },
    "abridgedWeight": {
      "value": 58.693,
      "uncertainty": 0.001,
      "raw": "58.693 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d8.4s2",
      "groundLevel": "3F<4>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          8
        ],
        [
          4,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.639878,
      "uncertainty": 0.000017,
      "status": "measured",
      "ref": "L12369"
    },
    "electronegativityPauling": 1.91,
    "vanDerWaalsRadiusPm": 163,
    "electronAffinityEv": 1.156,
    "oxidationStates": [
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1728,
    "boilingPointK": 3186,
    "densityKgM3": 8912,
    "discovery": {
      "kind": "year",
      "year": 1751,
      "label": "1751"
    }
  },
  "29": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 63.546,
      "uncertainty": 0.003,
      "footnotes": [
        "r"
      ],
      "raw": "63.546(3)"
    },
    "abridgedWeight": {
      "value": 63.546,
      "uncertainty": 0.003,
      "raw": "63.546 ± 0.003"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d10.4s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.72638,
      "uncertainty": 0.000004,
      "status": "measured",
      "ref": "L14897"
    },
    "electronegativityPauling": 1.9,
    "vanDerWaalsRadiusPm": 140,
    "electronAffinityEv": 1.228,
    "oxidationStates": [
      2,
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1357.77,
    "boilingPointK": 2835,
    "densityKgM3": 8933,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "30": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 65.38,
      "uncertainty": 0.02,
      "footnotes": [
        "r"
      ],
      "raw": "65.38(2)"
    },
    "abridgedWeight": {
      "value": 65.38,
      "uncertainty": 0.02,
      "raw": "65.38 ± 0.02"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d10.4s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 9.394197,
      "uncertainty": 0.000006,
      "status": "measured",
      "ref": "L13951"
    },
    "electronegativityPauling": 1.65,
    "vanDerWaalsRadiusPm": 139,
    "electronAffinityEv": null,
    "oxidationStates": [
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 692.68,
    "boilingPointK": 1180,
    "densityKgM3": 7134,
    "discovery": {
      "kind": "year",
      "year": 1746,
      "label": "1746"
    }
  },
  "31": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 69.723,
      "uncertainty": 0.001,
      "footnotes": [],
      "raw": "69.723(1)"
    },
    "abridgedWeight": {
      "value": 69.723,
      "uncertainty": 0.001,
      "raw": "69.723 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d10.4s2.4p",
      "groundLevel": "2P*<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.999302,
      "uncertainty": 0.0000012,
      "status": "measured",
      "ref": "L5566"
    },
    "electronegativityPauling": 1.81,
    "vanDerWaalsRadiusPm": 187,
    "electronAffinityEv": 0.3,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 302.91,
    "boilingPointK": 2477,
    "densityKgM3": 5910,
    "discovery": {
      "kind": "year",
      "year": 1875,
      "label": "1875"
    }
  },
  "32": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 72.63,
      "uncertainty": 0.008,
      "footnotes": [],
      "raw": "72.630(8)"
    },
    "abridgedWeight": {
      "value": 72.63,
      "uncertainty": 0.008,
      "raw": "72.630 ± 0.008"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d10.4s2.4p2",
      "groundLevel": "3P0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.899435,
      "uncertainty": 0.000012,
      "status": "measured",
      "ref": "L3935,L12369"
    },
    "electronegativityPauling": 2.01,
    "vanDerWaalsRadiusPm": 211,
    "electronAffinityEv": 1.35,
    "oxidationStates": [
      4,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1211.4,
    "boilingPointK": 3106,
    "densityKgM3": 5323,
    "discovery": {
      "kind": "year",
      "year": 1886,
      "label": "1886"
    }
  },
  "33": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 74.921595,
      "uncertainty": 0.000006,
      "footnotes": [],
      "raw": "74.921595(6)"
    },
    "abridgedWeight": {
      "value": 74.922,
      "uncertainty": 0.001,
      "raw": "74.922 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d10.4s2.4p3",
      "groundLevel": "4S*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          3
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 9.78855,
      "uncertainty": 0.00025,
      "status": "measured",
      "ref": "L1351"
    },
    "electronegativityPauling": 2.18,
    "vanDerWaalsRadiusPm": 185,
    "electronAffinityEv": 0.81,
    "oxidationStates": [
      5,
      3,
      -3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1090,
    "boilingPointK": 887,
    "densityKgM3": 5776,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "34": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 78.971,
      "uncertainty": 0.008,
      "footnotes": [
        "r"
      ],
      "raw": "78.971(8)"
    },
    "abridgedWeight": {
      "value": 78.971,
      "uncertainty": 0.008,
      "raw": "78.971 ± 0.008"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d10.4s2.4p4",
      "groundLevel": "3P<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          4
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 9.752368,
      "uncertainty": 0.000006,
      "status": "measured",
      "ref": "L21645"
    },
    "electronegativityPauling": 2.55,
    "vanDerWaalsRadiusPm": 190,
    "electronAffinityEv": 2.021,
    "oxidationStates": [
      6,
      4,
      -2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 493.65,
    "boilingPointK": 958,
    "densityKgM3": 4809,
    "discovery": {
      "kind": "year",
      "year": 1817,
      "label": "1817"
    }
  },
  "35": {
    "atomicWeight": {
      "kind": "interval",
      "low": 79.901,
      "high": 79.907,
      "footnotes": [],
      "raw": "[79.901, 79.907]"
    },
    "abridgedWeight": {
      "value": 79.904,
      "uncertainty": 0.003,
      "raw": "79.904 ± 0.003"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d10.4s2.4p5",
      "groundLevel": "2P*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          5
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 11.81381,
      "uncertainty": 0.00006,
      "status": "measured",
      "ref": "L351,L67"
    },
    "electronegativityPauling": 2.96,
    "vanDerWaalsRadiusPm": 183,
    "electronAffinityEv": 3.365,
    "oxidationStates": [
      5,
      1,
      -1
    ],
    "standardState": {
      "value": "liquid",
      "status": "measured"
    },
    "meltingPointK": 265.95,
    "boilingPointK": 331.95,
    "densityKgM3": 3110,
    "discovery": {
      "kind": "year",
      "year": 1826,
      "label": "1826"
    }
  },
  "36": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 83.798,
      "uncertainty": 0.002,
      "footnotes": [
        "g",
        "m"
      ],
      "raw": "83.798(2)"
    },
    "abridgedWeight": {
      "value": 83.798,
      "uncertainty": 0.002,
      "raw": "83.798 ± 0.002"
    },
    "electronConfig": {
      "nistRaw": "[Ar].3d10.4s2.4p6",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 13.9996055,
      "uncertainty": 0.000002,
      "status": "measured",
      "ref": "L12196"
    },
    "electronegativityPauling": 3,
    "vanDerWaalsRadiusPm": 202,
    "electronAffinityEv": null,
    "oxidationStates": [
      0
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 115.79,
    "boilingPointK": 119.93,
    "densityKgM3": 3.733,
    "discovery": {
      "kind": "year",
      "year": 1898,
      "label": "1898"
    }
  },
  "37": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 85.4678,
      "uncertainty": 0.0003,
      "footnotes": [
        "g"
      ],
      "raw": "85.4678(3)"
    },
    "abridgedWeight": {
      "value": 85.468,
      "uncertainty": 0.001,
      "raw": "85.468 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Kr].5s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          5,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 4.1771281,
      "uncertainty": 0.0000012,
      "status": "measured",
      "ref": "L4740,L5783"
    },
    "electronegativityPauling": 0.82,
    "vanDerWaalsRadiusPm": 303,
    "electronAffinityEv": 0.468,
    "oxidationStates": [
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 312.46,
    "boilingPointK": 961,
    "densityKgM3": 1530,
    "discovery": {
      "kind": "year",
      "year": 1861,
      "label": "1861"
    }
  },
  "38": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 87.62,
      "uncertainty": 0.01,
      "footnotes": [
        "g",
        "r"
      ],
      "raw": "87.62(1)"
    },
    "abridgedWeight": {
      "value": 87.62,
      "uncertainty": 0.01,
      "raw": "87.62 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Kr].5s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          5,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.69486745,
      "uncertainty": 1.2e-7,
      "status": "measured",
      "ref": "L15350,L5644"
    },
    "electronegativityPauling": 0.95,
    "vanDerWaalsRadiusPm": 249,
    "electronAffinityEv": null,
    "oxidationStates": [
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1050,
    "boilingPointK": 1655,
    "densityKgM3": 2640,
    "discovery": {
      "kind": "year",
      "year": 1790,
      "label": "1790"
    }
  },
  "39": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 88.905838,
      "uncertainty": 0.000002,
      "footnotes": [],
      "raw": "88.905838(2)"
    },
    "abridgedWeight": {
      "value": 88.906,
      "uncertainty": 0.001,
      "raw": "88.906 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Kr].4d.5s2",
      "groundLevel": "2D<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          1
        ],
        [
          5,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.21726,
      "uncertainty": 0.0001,
      "status": "measured",
      "ref": "L8844,L2111,L9735"
    },
    "electronegativityPauling": 1.22,
    "vanDerWaalsRadiusPm": 219,
    "electronAffinityEv": 0.307,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1795,
    "boilingPointK": 3618,
    "densityKgM3": 4470,
    "discovery": {
      "kind": "year",
      "year": 1794,
      "label": "1794"
    }
  },
  "40": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 91.222,
      "uncertainty": 0.003,
      "footnotes": [
        "g"
      ],
      "raw": "91.222(3)"
    },
    "abridgedWeight": {
      "value": 91.222,
      "uncertainty": 0.003,
      "raw": "91.222 ± 0.003"
    },
    "electronConfig": {
      "nistRaw": "[Kr].4d2.5s2",
      "groundLevel": "3F<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          2
        ],
        [
          5,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.634126,
      "uncertainty": 0.000005,
      "status": "measured",
      "ref": "L21107"
    },
    "electronegativityPauling": 1.33,
    "vanDerWaalsRadiusPm": 186,
    "electronAffinityEv": 0.426,
    "oxidationStates": [
      4
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2128,
    "boilingPointK": 4682,
    "densityKgM3": 6520,
    "discovery": {
      "kind": "year",
      "year": 1789,
      "label": "1789"
    }
  },
  "41": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 92.90637,
      "uncertainty": 0.00001,
      "footnotes": [],
      "raw": "92.90637(1)"
    },
    "abridgedWeight": {
      "value": 92.906,
      "uncertainty": 0.001,
      "raw": "92.906 ± 0.001"
    },
    "electronConfig": {
      "nistRaw": "[Kr].4d4.5s",
      "groundLevel": "6D<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          4
        ],
        [
          5,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.75885,
      "uncertainty": 0.00004,
      "status": "measured",
      "ref": "L6829"
    },
    "electronegativityPauling": 1.6,
    "vanDerWaalsRadiusPm": 207,
    "electronAffinityEv": 0.893,
    "oxidationStates": [
      5,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2750,
    "boilingPointK": 5017,
    "densityKgM3": 8570,
    "discovery": {
      "kind": "year",
      "year": 1801,
      "label": "1801"
    }
  },
  "42": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 95.95,
      "uncertainty": 0.01,
      "footnotes": [
        "g"
      ],
      "raw": "95.95(1)"
    },
    "abridgedWeight": {
      "value": 95.95,
      "uncertainty": 0.01,
      "raw": "95.95 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Kr].4d5.5s",
      "groundLevel": "7S<3>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          5
        ],
        [
          5,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.09243,
      "uncertainty": 0.00004,
      "status": "measured",
      "ref": "L6829"
    },
    "electronegativityPauling": 2.16,
    "vanDerWaalsRadiusPm": 209,
    "electronAffinityEv": 0.746,
    "oxidationStates": [
      6
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2896,
    "boilingPointK": 4912,
    "densityKgM3": 10200,
    "discovery": {
      "kind": "year",
      "year": 1778,
      "label": "1778"
    }
  },
  "43": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Kr].4d5.5s2",
      "groundLevel": "6S<5/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          5
        ],
        [
          5,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.11938,
      "uncertainty": 0.00003,
      "status": "measured",
      "ref": "L15237"
    },
    "electronegativityPauling": 1.9,
    "vanDerWaalsRadiusPm": 209,
    "electronAffinityEv": 0.55,
    "oxidationStates": [
      7,
      6,
      4
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2430,
    "boilingPointK": 4538,
    "densityKgM3": 11000,
    "discovery": {
      "kind": "year",
      "year": 1937,
      "label": "1937"
    }
  },
  "44": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 101.07,
      "uncertainty": 0.02,
      "footnotes": [
        "g"
      ],
      "raw": "101.07(2)"
    },
    "abridgedWeight": {
      "value": 101.07,
      "uncertainty": 0.02,
      "raw": "101.07 ± 0.02"
    },
    "electronConfig": {
      "nistRaw": "[Kr].4d7.5s",
      "groundLevel": "5F<5>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          7
        ],
        [
          5,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.3605,
      "uncertainty": 0.00005,
      "status": "measured",
      "ref": "L10032"
    },
    "electronegativityPauling": 2.2,
    "vanDerWaalsRadiusPm": 207,
    "electronAffinityEv": 1.05,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2607,
    "boilingPointK": 4423,
    "densityKgM3": 12100,
    "discovery": {
      "kind": "year",
      "year": 1827,
      "label": "1827"
    }
  },
  "45": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 102.90549,
      "uncertainty": 0.00002,
      "footnotes": [],
      "raw": "102.90549(2)"
    },
    "abridgedWeight": {
      "value": 102.91,
      "uncertainty": 0.01,
      "raw": "102.91 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Kr].4d8.5s",
      "groundLevel": "4F<9/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          8
        ],
        [
          5,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.4589,
      "uncertainty": 0.00005,
      "status": "measured",
      "ref": "L10032"
    },
    "electronegativityPauling": 2.28,
    "vanDerWaalsRadiusPm": 195,
    "electronAffinityEv": 1.137,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2237,
    "boilingPointK": 3968,
    "densityKgM3": 12400,
    "discovery": {
      "kind": "year",
      "year": 1803,
      "label": "1803"
    }
  },
  "46": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 106.42,
      "uncertainty": 0.01,
      "footnotes": [
        "g"
      ],
      "raw": "106.42(1)"
    },
    "abridgedWeight": {
      "value": 106.42,
      "uncertainty": 0.01,
      "raw": "106.42 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Kr].4d10",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 8.336839,
      "uncertainty": 0.00001,
      "status": "measured",
      "ref": "L20363"
    },
    "electronegativityPauling": 2.2,
    "vanDerWaalsRadiusPm": 202,
    "electronAffinityEv": 0.557,
    "oxidationStates": [
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1828.05,
    "boilingPointK": 3236,
    "densityKgM3": 12000,
    "discovery": {
      "kind": "year",
      "year": 1803,
      "label": "1803"
    }
  },
  "47": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 107.8682,
      "uncertainty": 0.0002,
      "footnotes": [
        "g"
      ],
      "raw": "107.8682(2)"
    },
    "abridgedWeight": {
      "value": 107.87,
      "uncertainty": 0.01,
      "raw": "107.87 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Kr].4d10.5s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.576234,
      "uncertainty": 0.000025,
      "status": "measured",
      "ref": "L11835"
    },
    "electronegativityPauling": 1.93,
    "vanDerWaalsRadiusPm": 172,
    "electronAffinityEv": 1.302,
    "oxidationStates": [
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1234.93,
    "boilingPointK": 2435,
    "densityKgM3": 10501,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "48": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 112.414,
      "uncertainty": 0.004,
      "footnotes": [
        "g"
      ],
      "raw": "112.414(4)"
    },
    "abridgedWeight": {
      "value": 112.41,
      "uncertainty": 0.01,
      "raw": "112.41 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Kr].4d10.5s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 8.99382,
      "uncertainty": 0.000016,
      "status": "measured",
      "ref": "L18843"
    },
    "electronegativityPauling": 1.69,
    "vanDerWaalsRadiusPm": 158,
    "electronAffinityEv": null,
    "oxidationStates": [
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 594.22,
    "boilingPointK": 1040,
    "densityKgM3": 8690,
    "discovery": {
      "kind": "year",
      "year": 1817,
      "label": "1817"
    }
  },
  "49": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 114.818,
      "uncertainty": 0.001,
      "footnotes": [],
      "raw": "114.818(1)"
    },
    "abridgedWeight": {
      "value": 114.82,
      "uncertainty": 0.01,
      "raw": "114.82 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Cd].5p",
      "groundLevel": "2P*<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.7863558,
      "uncertainty": 5e-7,
      "status": "measured",
      "ref": "L21649"
    },
    "electronegativityPauling": 1.78,
    "vanDerWaalsRadiusPm": 193,
    "electronAffinityEv": 0.3,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 429.75,
    "boilingPointK": 2345,
    "densityKgM3": 7310,
    "discovery": {
      "kind": "year",
      "year": 1863,
      "label": "1863"
    }
  },
  "50": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 118.71,
      "uncertainty": 0.007,
      "footnotes": [
        "g"
      ],
      "raw": "118.710(7)"
    },
    "abridgedWeight": {
      "value": 118.71,
      "uncertainty": 0.01,
      "raw": "118.71 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Cd].5p2",
      "groundLevel": "3P0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.343918,
      "uncertainty": 0.000012,
      "status": "measured",
      "ref": "L3936"
    },
    "electronegativityPauling": 1.96,
    "vanDerWaalsRadiusPm": 217,
    "electronAffinityEv": 1.2,
    "oxidationStates": [
      4,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 505.08,
    "boilingPointK": 2875,
    "densityKgM3": 7287,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "51": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 121.76,
      "uncertainty": 0.001,
      "footnotes": [
        "g"
      ],
      "raw": "121.760(1)"
    },
    "abridgedWeight": {
      "value": 121.76,
      "uncertainty": 0.01,
      "raw": "121.76 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Cd].5p3",
      "groundLevel": "4S*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          3
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 8.608389,
      "uncertainty": 0.000012,
      "status": "measured",
      "ref": "L8844,L6684"
    },
    "electronegativityPauling": 2.05,
    "vanDerWaalsRadiusPm": 206,
    "electronAffinityEv": 1.07,
    "oxidationStates": [
      5,
      3,
      -3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 903.78,
    "boilingPointK": 1860,
    "densityKgM3": 6685,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "52": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 127.6,
      "uncertainty": 0.03,
      "footnotes": [
        "g"
      ],
      "raw": "127.60(3)"
    },
    "abridgedWeight": {
      "value": 127.6,
      "uncertainty": 0.03,
      "raw": "127.60 ± 0.03"
    },
    "electronConfig": {
      "nistRaw": "[Cd].5p4",
      "groundLevel": "3P<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          4
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 9.009808,
      "uncertainty": 0.000006,
      "status": "measured",
      "ref": "L21109"
    },
    "electronegativityPauling": 2.1,
    "vanDerWaalsRadiusPm": 206,
    "electronAffinityEv": 1.971,
    "oxidationStates": [
      6,
      4,
      -2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 722.66,
    "boilingPointK": 1261,
    "densityKgM3": 6232,
    "discovery": {
      "kind": "year",
      "year": 1782,
      "label": "1782"
    }
  },
  "53": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 126.90447,
      "uncertainty": 0.00003,
      "footnotes": [],
      "raw": "126.90447(3)"
    },
    "abridgedWeight": {
      "value": 126.9,
      "uncertainty": 0.01,
      "raw": "126.90 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Cd].5p5",
      "groundLevel": "2P*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          5
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 10.451236,
      "uncertainty": 0.000025,
      "status": "measured",
      "ref": "L13998,L22518"
    },
    "electronegativityPauling": 2.66,
    "vanDerWaalsRadiusPm": 198,
    "electronAffinityEv": 3.059,
    "oxidationStates": [
      7,
      5,
      1,
      -1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 386.85,
    "boilingPointK": 457.55,
    "densityKgM3": 4930,
    "discovery": {
      "kind": "year",
      "year": 1811,
      "label": "1811"
    }
  },
  "54": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 131.293,
      "uncertainty": 0.006,
      "footnotes": [
        "g",
        "m"
      ],
      "raw": "131.293(6)"
    },
    "abridgedWeight": {
      "value": 131.29,
      "uncertainty": 0.01,
      "raw": "131.29 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Cd].5p6",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 12.1298437,
      "uncertainty": 0.0000015,
      "status": "measured",
      "ref": "L12013,L9794,L6426"
    },
    "electronegativityPauling": 2.6,
    "vanDerWaalsRadiusPm": 216,
    "electronAffinityEv": null,
    "oxidationStates": [
      0
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 161.36,
    "boilingPointK": 165.03,
    "densityKgM3": 5.887,
    "discovery": {
      "kind": "year",
      "year": 1898,
      "label": "1898"
    }
  },
  "55": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 132.90545196,
      "uncertainty": 6e-8,
      "footnotes": [],
      "raw": "132.90545196(6)"
    },
    "abridgedWeight": {
      "value": 132.91,
      "uncertainty": 0.01,
      "raw": "132.91 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].6s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          6,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 3.89390572743,
      "uncertainty": 1.7e-10,
      "status": "measured",
      "ref": "L19479"
    },
    "electronegativityPauling": 0.79,
    "vanDerWaalsRadiusPm": 343,
    "electronAffinityEv": 0.472,
    "oxidationStates": [
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 301.59,
    "boilingPointK": 944,
    "densityKgM3": 1930,
    "discovery": {
      "kind": "year",
      "year": 1860,
      "label": "1860"
    }
  },
  "56": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 137.327,
      "uncertainty": 0.007,
      "footnotes": [],
      "raw": "137.327(7)"
    },
    "abridgedWeight": {
      "value": 137.33,
      "uncertainty": 0.01,
      "raw": "137.33 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].6s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.2116646,
      "uncertainty": 0.0000012,
      "status": "measured",
      "ref": "L6347,L9224"
    },
    "electronegativityPauling": 0.89,
    "vanDerWaalsRadiusPm": 268,
    "electronAffinityEv": null,
    "oxidationStates": [
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1000,
    "boilingPointK": 2170,
    "densityKgM3": 3620,
    "discovery": {
      "kind": "year",
      "year": 1808,
      "label": "1808"
    }
  },
  "57": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 138.90547,
      "uncertainty": 0.00007,
      "footnotes": [
        "g"
      ],
      "raw": "138.90547(7)"
    },
    "abridgedWeight": {
      "value": 138.91,
      "uncertainty": 0.01,
      "raw": "138.91 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].5d.6s2",
      "groundLevel": "2D<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          5,
          "d",
          1
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.5769,
      "uncertainty": 0.0006,
      "status": "measured",
      "ref": "L3974,L16228"
    },
    "electronegativityPauling": 1.1,
    "vanDerWaalsRadiusPm": 240,
    "electronAffinityEv": 0.5,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1191,
    "boilingPointK": 3737,
    "densityKgM3": 6150,
    "discovery": {
      "kind": "year",
      "year": 1839,
      "label": "1839"
    }
  },
  "58": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 140.116,
      "uncertainty": 0.001,
      "footnotes": [
        "g"
      ],
      "raw": "140.116(1)"
    },
    "abridgedWeight": {
      "value": 140.12,
      "uncertainty": 0.01,
      "raw": "140.12 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f.5d.6s2",
      "groundLevel": "1G*<4>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          1
        ],
        [
          5,
          "d",
          1
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.5386,
      "uncertainty": 0.0004,
      "status": "measured",
      "ref": "L4277"
    },
    "electronegativityPauling": 1.12,
    "vanDerWaalsRadiusPm": 235,
    "electronAffinityEv": 0.5,
    "oxidationStates": [
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1071,
    "boilingPointK": 3697,
    "densityKgM3": 6770,
    "discovery": {
      "kind": "year",
      "year": 1803,
      "label": "1803"
    }
  },
  "59": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 140.90766,
      "uncertainty": 0.00001,
      "footnotes": [],
      "raw": "140.90766(1)"
    },
    "abridgedWeight": {
      "value": 140.91,
      "uncertainty": 0.01,
      "raw": "140.91 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f3.6s2",
      "groundLevel": "4I*<9/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          3
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.4702,
      "uncertainty": 0.0004,
      "status": "evaluated",
      "ref": "L19006"
    },
    "electronegativityPauling": 1.13,
    "vanDerWaalsRadiusPm": 239,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1204,
    "boilingPointK": 3793,
    "densityKgM3": 6770,
    "discovery": {
      "kind": "year",
      "year": 1885,
      "label": "1885"
    }
  },
  "60": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 144.242,
      "uncertainty": 0.003,
      "footnotes": [
        "g"
      ],
      "raw": "144.242(3)"
    },
    "abridgedWeight": {
      "value": 144.24,
      "uncertainty": 0.01,
      "raw": "144.24 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f4.6s2",
      "groundLevel": "5I<4>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          4
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.52475,
      "uncertainty": 0.00005,
      "status": "measured",
      "ref": "L23155"
    },
    "electronegativityPauling": 1.14,
    "vanDerWaalsRadiusPm": 229,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1294,
    "boilingPointK": 3347,
    "densityKgM3": 7010,
    "discovery": {
      "kind": "year",
      "year": 1885,
      "label": "1885"
    }
  },
  "61": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Xe].4f5.6s2",
      "groundLevel": "6H*<5/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          5
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.58187,
      "uncertainty": 0.00004,
      "status": "measured",
      "ref": "L20992"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": 236,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1315,
    "boilingPointK": 3273,
    "densityKgM3": 7260,
    "discovery": {
      "kind": "year",
      "year": 1945,
      "label": "1945"
    }
  },
  "62": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 150.36,
      "uncertainty": 0.02,
      "footnotes": [
        "g"
      ],
      "raw": "150.36(2)"
    },
    "abridgedWeight": {
      "value": 150.36,
      "uncertainty": 0.02,
      "raw": "150.36 ± 0.02"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f6.6s2",
      "groundLevel": "7F0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          6
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.643722,
      "uncertainty": 0.000021,
      "status": "measured",
      "ref": "L21624"
    },
    "electronegativityPauling": 1.17,
    "vanDerWaalsRadiusPm": 229,
    "electronAffinityEv": null,
    "oxidationStates": [
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1347,
    "boilingPointK": 2067,
    "densityKgM3": 7520,
    "discovery": {
      "kind": "year",
      "year": 1879,
      "label": "1879"
    }
  },
  "63": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 151.964,
      "uncertainty": 0.001,
      "footnotes": [
        "g"
      ],
      "raw": "151.964(1)"
    },
    "abridgedWeight": {
      "value": 151.96,
      "uncertainty": 0.01,
      "raw": "151.96 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f7.6s2",
      "groundLevel": "8S*<7/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          7
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.670385,
      "uncertainty": 0.000005,
      "status": "measured",
      "ref": "L13382"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": 233,
    "electronAffinityEv": null,
    "oxidationStates": [
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1095,
    "boilingPointK": 1802,
    "densityKgM3": 5240,
    "discovery": {
      "kind": "year",
      "year": 1901,
      "label": "1901"
    }
  },
  "64": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 157.249,
      "uncertainty": 0.002,
      "footnotes": [
        "g"
      ],
      "raw": "157.249(2)"
    },
    "abridgedWeight": {
      "value": 157.25,
      "uncertainty": 0.01,
      "raw": "157.25 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f7.5d.6s2",
      "groundLevel": "9D*<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          7
        ],
        [
          5,
          "d",
          1
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.1498,
      "uncertainty": 0.00004,
      "status": "measured",
      "ref": "L11798"
    },
    "electronegativityPauling": 1.2,
    "vanDerWaalsRadiusPm": 237,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1586,
    "boilingPointK": 3546,
    "densityKgM3": 7900,
    "discovery": {
      "kind": "year",
      "year": 1880,
      "label": "1880"
    }
  },
  "65": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 158.925354,
      "uncertainty": 0.000007,
      "footnotes": [],
      "raw": "158.925354(7)"
    },
    "abridgedWeight": {
      "value": 158.93,
      "uncertainty": 0.01,
      "raw": "158.93 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f9.6s2",
      "groundLevel": "6H*<15/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          9
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.8638,
      "uncertainty": 0.0006,
      "status": "measured",
      "ref": "L4277"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": 221,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1629,
    "boilingPointK": 3503,
    "densityKgM3": 8230,
    "discovery": {
      "kind": "year",
      "year": 1843,
      "label": "1843"
    }
  },
  "66": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 162.5,
      "uncertainty": 0.001,
      "footnotes": [
        "g"
      ],
      "raw": "162.500(1)"
    },
    "abridgedWeight": {
      "value": 162.5,
      "uncertainty": 0.01,
      "raw": "162.50 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f10.6s2",
      "groundLevel": "5I<8>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          10
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.939061,
      "uncertainty": 0.000006,
      "status": "measured",
      "ref": "L22122"
    },
    "electronegativityPauling": 1.22,
    "vanDerWaalsRadiusPm": 229,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1685,
    "boilingPointK": 2840,
    "densityKgM3": 8550,
    "discovery": {
      "kind": "year",
      "year": 1886,
      "label": "1886"
    }
  },
  "67": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 164.930329,
      "uncertainty": 0.000005,
      "footnotes": [],
      "raw": "164.930329(5)"
    },
    "abridgedWeight": {
      "value": 164.93,
      "uncertainty": 0.01,
      "raw": "164.93 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f11.6s2",
      "groundLevel": "4I*<15/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          11
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.0215,
      "uncertainty": 0.0006,
      "status": "measured",
      "ref": "L4277"
    },
    "electronegativityPauling": 1.23,
    "vanDerWaalsRadiusPm": 216,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1747,
    "boilingPointK": 2973,
    "densityKgM3": 8800,
    "discovery": {
      "kind": "year",
      "year": 1878,
      "label": "1878"
    }
  },
  "68": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 167.259,
      "uncertainty": 0.003,
      "footnotes": [
        "g"
      ],
      "raw": "167.259(3)"
    },
    "abridgedWeight": {
      "value": 167.26,
      "uncertainty": 0.01,
      "raw": "167.26 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f12.6s2",
      "groundLevel": "3H<6>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          12
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.1077,
      "uncertainty": 0.001,
      "status": "measured",
      "ref": "L4277"
    },
    "electronegativityPauling": 1.24,
    "vanDerWaalsRadiusPm": 235,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1802,
    "boilingPointK": 3141,
    "densityKgM3": 9070,
    "discovery": {
      "kind": "year",
      "year": 1843,
      "label": "1843"
    }
  },
  "69": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 168.934219,
      "uncertainty": 0.000005,
      "footnotes": [],
      "raw": "168.934219(5)"
    },
    "abridgedWeight": {
      "value": 168.93,
      "uncertainty": 0.01,
      "raw": "168.93 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f13.6s2",
      "groundLevel": "2F*<7/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          13
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.184402,
      "uncertainty": 0.000009,
      "status": "measured",
      "ref": "L22274"
    },
    "electronegativityPauling": 1.25,
    "vanDerWaalsRadiusPm": 227,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1818,
    "boilingPointK": 2223,
    "densityKgM3": 9320,
    "discovery": {
      "kind": "year",
      "year": 1879,
      "label": "1879"
    }
  },
  "70": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 173.045,
      "uncertainty": 0.01,
      "footnotes": [
        "g"
      ],
      "raw": "173.045(10)"
    },
    "abridgedWeight": {
      "value": 173.05,
      "uncertainty": 0.02,
      "raw": "173.05 ± 0.02"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.6s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.25416,
      "uncertainty": 0.000012,
      "status": "measured",
      "ref": "L4980"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": 242,
    "electronAffinityEv": null,
    "oxidationStates": [
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1092,
    "boilingPointK": 1469,
    "densityKgM3": 6900,
    "discovery": {
      "kind": "year",
      "year": 1878,
      "label": "1878"
    }
  },
  "71": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 174.96669,
      "uncertainty": 0.00005,
      "footnotes": [
        "g"
      ],
      "raw": "174.96669(5)"
    },
    "abridgedWeight": {
      "value": 174.97,
      "uncertainty": 0.01,
      "raw": "174.97 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d.6s2",
      "groundLevel": "2D<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          1
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.425871,
      "uncertainty": 0.000012,
      "status": "measured",
      "ref": "L10494,L1638"
    },
    "electronegativityPauling": 1.27,
    "vanDerWaalsRadiusPm": 221,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1936,
    "boilingPointK": 3675,
    "densityKgM3": 9840,
    "discovery": {
      "kind": "year",
      "year": 1907,
      "label": "1907"
    }
  },
  "72": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 178.486,
      "uncertainty": 0.006,
      "footnotes": [
        "g"
      ],
      "raw": "178.486(6)"
    },
    "abridgedWeight": {
      "value": 178.49,
      "uncertainty": 0.01,
      "raw": "178.49 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d2.6s2",
      "groundLevel": "3F<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          2
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.82507,
      "uncertainty": 0.000012,
      "status": "measured",
      "ref": "L14027,L10033"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": 212,
    "electronAffinityEv": null,
    "oxidationStates": [
      4
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2506,
    "boilingPointK": 4876,
    "densityKgM3": 13300,
    "discovery": {
      "kind": "year",
      "year": 1923,
      "label": "1923"
    }
  },
  "73": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 180.94788,
      "uncertainty": 0.00002,
      "footnotes": [],
      "raw": "180.94788(2)"
    },
    "abridgedWeight": {
      "value": 180.95,
      "uncertainty": 0.01,
      "raw": "180.95 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d3.6s2",
      "groundLevel": "4F<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          3
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.549571,
      "uncertainty": 0.000025,
      "status": "measured",
      "ref": "L13153"
    },
    "electronegativityPauling": 1.5,
    "vanDerWaalsRadiusPm": 217,
    "electronAffinityEv": 0.322,
    "oxidationStates": [
      5
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 3290,
    "boilingPointK": 5731,
    "densityKgM3": 16400,
    "discovery": {
      "kind": "year",
      "year": 1802,
      "label": "1802"
    }
  },
  "74": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 183.84,
      "uncertainty": 0.01,
      "footnotes": [],
      "raw": "183.84(1)"
    },
    "abridgedWeight": {
      "value": 183.84,
      "uncertainty": 0.01,
      "raw": "183.84 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d4.6s2",
      "groundLevel": "5D0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          4
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.86403,
      "uncertainty": 0.0001,
      "status": "measured",
      "ref": "L11604"
    },
    "electronegativityPauling": 2.36,
    "vanDerWaalsRadiusPm": 210,
    "electronAffinityEv": 0.815,
    "oxidationStates": [
      6
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 3695,
    "boilingPointK": 5828,
    "densityKgM3": 19300,
    "discovery": {
      "kind": "year",
      "year": 1783,
      "label": "1783"
    }
  },
  "75": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 186.207,
      "uncertainty": 0.001,
      "footnotes": [],
      "raw": "186.207(1)"
    },
    "abridgedWeight": {
      "value": 186.21,
      "uncertainty": 0.01,
      "raw": "186.21 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d5.6s2",
      "groundLevel": "6S<5/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          5
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.83352,
      "uncertainty": 0.00011,
      "status": "measured",
      "ref": "L11604"
    },
    "electronegativityPauling": 1.9,
    "vanDerWaalsRadiusPm": 217,
    "electronAffinityEv": 0.15,
    "oxidationStates": [
      7,
      6,
      4
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 3459,
    "boilingPointK": 5869,
    "densityKgM3": 20800,
    "discovery": {
      "kind": "year",
      "year": 1925,
      "label": "1925"
    }
  },
  "76": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 190.23,
      "uncertainty": 0.03,
      "footnotes": [
        "g"
      ],
      "raw": "190.23(3)"
    },
    "abridgedWeight": {
      "value": 190.23,
      "uncertainty": 0.03,
      "raw": "190.23 ± 0.03"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d6.6s2",
      "groundLevel": "5D<4>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          6
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 8.43823,
      "uncertainty": 0.0002,
      "status": "measured",
      "ref": "L8105"
    },
    "electronegativityPauling": 2.2,
    "vanDerWaalsRadiusPm": 216,
    "electronAffinityEv": 1.1,
    "oxidationStates": [
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 3306,
    "boilingPointK": 5285,
    "densityKgM3": 22570,
    "discovery": {
      "kind": "year",
      "year": 1803,
      "label": "1803"
    }
  },
  "77": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 192.217,
      "uncertainty": 0.002,
      "footnotes": [],
      "raw": "192.217(2)"
    },
    "abridgedWeight": {
      "value": 192.22,
      "uncertainty": 0.01,
      "raw": "192.22 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d7.6s2",
      "groundLevel": "4F<9/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          7
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 8.96702,
      "uncertainty": 0.00022,
      "status": "measured",
      "ref": "L8105"
    },
    "electronegativityPauling": 2.2,
    "vanDerWaalsRadiusPm": 202,
    "electronAffinityEv": 1.565,
    "oxidationStates": [
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2719,
    "boilingPointK": 4701,
    "densityKgM3": 22420,
    "discovery": {
      "kind": "year",
      "year": 1803,
      "label": "1803"
    }
  },
  "78": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 195.084,
      "uncertainty": 0.009,
      "footnotes": [],
      "raw": "195.084(9)"
    },
    "abridgedWeight": {
      "value": 195.08,
      "uncertainty": 0.02,
      "raw": "195.08 ± 0.02"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d9.6s",
      "groundLevel": "3D<3>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          9
        ],
        [
          6,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 8.95883,
      "uncertainty": 0.0001,
      "status": "measured",
      "ref": "L9735,L11689"
    },
    "electronegativityPauling": 2.28,
    "vanDerWaalsRadiusPm": 209,
    "electronAffinityEv": 2.128,
    "oxidationStates": [
      4,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2041.55,
    "boilingPointK": 4098,
    "densityKgM3": 21460,
    "discovery": {
      "kind": "year",
      "year": 1735,
      "label": "1735"
    }
  },
  "79": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 196.96657,
      "uncertainty": 0.000004,
      "footnotes": [],
      "raw": "196.966570(4)"
    },
    "abridgedWeight": {
      "value": 196.97,
      "uncertainty": 0.01,
      "raw": "196.97 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d10.6s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 9.225554,
      "uncertainty": 0.000004,
      "status": "measured",
      "ref": "L12088"
    },
    "electronegativityPauling": 2.54,
    "vanDerWaalsRadiusPm": 166,
    "electronAffinityEv": 2.309,
    "oxidationStates": [
      3,
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1337.33,
    "boilingPointK": 3129,
    "densityKgM3": 19282,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "80": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 200.592,
      "uncertainty": 0.003,
      "footnotes": [],
      "raw": "200.592(3)"
    },
    "abridgedWeight": {
      "value": 200.59,
      "uncertainty": 0.01,
      "raw": "200.59 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Xe].4f14.5d10.6s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 10.437504,
      "uncertainty": 0.000006,
      "status": "measured",
      "ref": "L11931,L11984"
    },
    "electronegativityPauling": 2,
    "vanDerWaalsRadiusPm": 209,
    "electronAffinityEv": null,
    "oxidationStates": [
      2,
      1
    ],
    "standardState": {
      "value": "liquid",
      "status": "measured"
    },
    "meltingPointK": 234.32,
    "boilingPointK": 629.88,
    "densityKgM3": 13533.6,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "81": {
    "atomicWeight": {
      "kind": "interval",
      "low": 204.382,
      "high": 204.385,
      "footnotes": [],
      "raw": "[204.382, 204.385]"
    },
    "abridgedWeight": {
      "value": 204.38,
      "uncertainty": 0.01,
      "raw": "204.38 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Hg].6p",
      "groundLevel": "2P*<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.1082873,
      "uncertainty": 0.0000012,
      "status": "measured",
      "ref": "L16353"
    },
    "electronegativityPauling": 1.62,
    "vanDerWaalsRadiusPm": 196,
    "electronAffinityEv": 0.2,
    "oxidationStates": [
      3,
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 577,
    "boilingPointK": 1746,
    "densityKgM3": 11800,
    "discovery": {
      "kind": "year",
      "year": 1861,
      "label": "1861"
    }
  },
  "82": {
    "atomicWeight": {
      "kind": "interval",
      "low": 206.14,
      "high": 207.94,
      "footnotes": [],
      "raw": "[206.14, 207.94]"
    },
    "abridgedWeight": {
      "value": 207.2,
      "uncertainty": 1.1,
      "raw": "207.2 ± 1.1"
    },
    "electronConfig": {
      "nistRaw": "[Hg].6p2",
      "groundLevel": "(1/2,1/2)0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.4166799,
      "uncertainty": 6e-7,
      "status": "measured",
      "ref": "L11569"
    },
    "electronegativityPauling": 2.33,
    "vanDerWaalsRadiusPm": 202,
    "electronAffinityEv": 0.36,
    "oxidationStates": [
      4,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 600.61,
    "boilingPointK": 2022,
    "densityKgM3": 11342,
    "discovery": {
      "kind": "antiquity",
      "label": "Known since antiquity"
    }
  },
  "83": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 208.9804,
      "uncertainty": 0.00001,
      "footnotes": [],
      "raw": "208.98040(1)"
    },
    "abridgedWeight": {
      "value": 208.98,
      "uncertainty": 0.01,
      "raw": "208.98 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Hg].6p3",
      "groundLevel": "4S*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          3
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.285516,
      "uncertainty": 0.000006,
      "status": "measured",
      "ref": "L10664,L6247"
    },
    "electronegativityPauling": 2.02,
    "vanDerWaalsRadiusPm": 207,
    "electronAffinityEv": 0.946,
    "oxidationStates": [
      5,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 544.55,
    "boilingPointK": 1837,
    "densityKgM3": 9807,
    "discovery": {
      "kind": "year",
      "year": 1753,
      "label": "1753"
    }
  },
  "84": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Hg].6p4",
      "groundLevel": "3P<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          4
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 8.41807,
      "uncertainty": 0.000004,
      "status": "measured",
      "ref": "L20887,L20886"
    },
    "electronegativityPauling": 2,
    "vanDerWaalsRadiusPm": 197,
    "electronAffinityEv": 1.9,
    "oxidationStates": [
      4,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 527,
    "boilingPointK": 1235,
    "densityKgM3": 9320,
    "discovery": {
      "kind": "year",
      "year": 1898,
      "label": "1898"
    }
  },
  "85": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Hg].6p5",
      "groundLevel": "2P*<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          5
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 9.31751,
      "uncertainty": 0.00008,
      "status": "measured",
      "ref": "L18394"
    },
    "electronegativityPauling": 2.2,
    "vanDerWaalsRadiusPm": 202,
    "electronAffinityEv": 2.8,
    "oxidationStates": [
      7,
      5,
      3,
      1,
      -1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 575,
    "boilingPointK": null,
    "densityKgM3": 7000,
    "discovery": {
      "kind": "year",
      "year": 1940,
      "label": "1940"
    }
  },
  "86": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Hg].6p6",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 10.7485,
      "status": "measured",
      "ref": "L272,L7432"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": 220,
    "electronAffinityEv": null,
    "oxidationStates": [
      0
    ],
    "standardState": {
      "value": "gas",
      "status": "measured"
    },
    "meltingPointK": 202,
    "boilingPointK": 211.45,
    "densityKgM3": 9.73,
    "discovery": {
      "kind": "year",
      "year": 1900,
      "label": "1900"
    }
  },
  "87": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].7s",
      "groundLevel": "2S<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          7,
          "s",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 4.0727411,
      "uncertainty": 0.0000011,
      "status": "measured",
      "ref": "L10714"
    },
    "electronegativityPauling": 0.7,
    "vanDerWaalsRadiusPm": 348,
    "electronAffinityEv": 0.47,
    "oxidationStates": [
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 300,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1939,
      "label": "1939"
    }
  },
  "88": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].7s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.2784239,
      "uncertainty": 0.0000025,
      "status": "measured",
      "ref": "L4979"
    },
    "electronegativityPauling": 0.9,
    "vanDerWaalsRadiusPm": 283,
    "electronAffinityEv": null,
    "oxidationStates": [
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 973,
    "boilingPointK": 1413,
    "densityKgM3": 5000,
    "discovery": {
      "kind": "year",
      "year": 1898,
      "label": "1898"
    }
  },
  "89": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].6d.7s2",
      "groundLevel": "2D<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          6,
          "d",
          1
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.380235,
      "uncertainty": 0.000012,
      "status": "measured",
      "ref": "L22136,L17893"
    },
    "electronegativityPauling": 1.1,
    "vanDerWaalsRadiusPm": 260,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1324,
    "boilingPointK": 3471,
    "densityKgM3": 10070,
    "discovery": {
      "kind": "year",
      "year": 1899,
      "label": "1899"
    }
  },
  "90": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 232.0377,
      "uncertainty": 0.0004,
      "footnotes": [
        "g"
      ],
      "raw": "232.0377(4)"
    },
    "abridgedWeight": {
      "value": 232.04,
      "uncertainty": 0.01,
      "raw": "232.04 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Rn].6d2.7s2",
      "groundLevel": "3F<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          6,
          "d",
          2
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.3067,
      "uncertainty": 0.00025,
      "status": "measured",
      "ref": "L15992"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": 237,
    "electronAffinityEv": null,
    "oxidationStates": [
      4
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 2023,
    "boilingPointK": 5061,
    "densityKgM3": 11720,
    "discovery": {
      "kind": "year",
      "year": 1828,
      "label": "1828"
    }
  },
  "91": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 231.03588,
      "uncertainty": 0.00001,
      "footnotes": [],
      "raw": "231.03588(1)"
    },
    "abridgedWeight": {
      "value": 231.04,
      "uncertainty": 0.01,
      "raw": "231.04 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Rn].5f2.6d.7s2",
      "groundLevel": "4K<11/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          2
        ],
        [
          6,
          "d",
          1
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.89,
      "uncertainty": 0.12,
      "status": "evaluated",
      "ref": "L16359"
    },
    "electronegativityPauling": 1.5,
    "vanDerWaalsRadiusPm": 243,
    "electronAffinityEv": null,
    "oxidationStates": [
      5,
      4
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1845,
    "boilingPointK": null,
    "densityKgM3": 15370,
    "discovery": {
      "kind": "year",
      "year": 1913,
      "label": "1913"
    }
  },
  "92": {
    "atomicWeight": {
      "kind": "scalar",
      "value": 238.02891,
      "uncertainty": 0.00003,
      "footnotes": [
        "g",
        "m"
      ],
      "raw": "238.02891(3)"
    },
    "abridgedWeight": {
      "value": 238.03,
      "uncertainty": 0.01,
      "raw": "238.03 ± 0.01"
    },
    "electronConfig": {
      "nistRaw": "[Rn].5f3.6d.7s2",
      "groundLevel": "5L*<6>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          3
        ],
        [
          6,
          "d",
          1
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.19405,
      "uncertainty": 0.00006,
      "status": "measured",
      "ref": "L5494,L7765"
    },
    "electronegativityPauling": 1.38,
    "vanDerWaalsRadiusPm": 240,
    "electronAffinityEv": null,
    "oxidationStates": [
      6,
      5,
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1408,
    "boilingPointK": 4404,
    "densityKgM3": 18950,
    "discovery": {
      "kind": "year",
      "year": 1789,
      "label": "1789"
    }
  },
  "93": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f4.6d.7s2",
      "groundLevel": "6L<11/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          4
        ],
        [
          6,
          "d",
          1
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.265608,
      "uncertainty": 0.000019,
      "status": "measured",
      "ref": "L23048"
    },
    "electronegativityPauling": 1.36,
    "vanDerWaalsRadiusPm": 221,
    "electronAffinityEv": null,
    "oxidationStates": [
      6,
      5,
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 917,
    "boilingPointK": 4175,
    "densityKgM3": 20250,
    "discovery": {
      "kind": "year",
      "year": 1940,
      "label": "1940"
    }
  },
  "94": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f6.7s2",
      "groundLevel": "7F0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          6
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.02576,
      "uncertainty": 0.00025,
      "status": "measured",
      "ref": "L15992,L11260"
    },
    "electronegativityPauling": 1.28,
    "vanDerWaalsRadiusPm": 243,
    "electronAffinityEv": null,
    "oxidationStates": [
      6,
      5,
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 913,
    "boilingPointK": 3501,
    "densityKgM3": 19840,
    "discovery": {
      "kind": "year",
      "year": 1940,
      "label": "1940"
    }
  },
  "95": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f7.7s2",
      "groundLevel": "8S*<7/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          7
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.97381,
      "uncertainty": 0.00025,
      "status": "measured",
      "ref": "L15992"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": 244,
    "electronAffinityEv": null,
    "oxidationStates": [
      6,
      5,
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1449,
    "boilingPointK": 2284,
    "densityKgM3": 13690,
    "discovery": {
      "kind": "year",
      "year": 1944,
      "label": "1944"
    }
  },
  "96": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f7.6d.7s2",
      "groundLevel": "9D*<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          7
        ],
        [
          6,
          "d",
          1
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 5.992241,
      "uncertainty": 0.00002,
      "status": "measured",
      "ref": "L22423"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": 245,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1618,
    "boilingPointK": 3400,
    "densityKgM3": 13510,
    "discovery": {
      "kind": "year",
      "year": 1944,
      "label": "1944"
    }
  },
  "97": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f9.7s2",
      "groundLevel": "6H*<15/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          9
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.19785,
      "uncertainty": 0.00025,
      "status": "measured",
      "ref": "L15992"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": 244,
    "electronAffinityEv": null,
    "oxidationStates": [
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1323,
    "boilingPointK": null,
    "densityKgM3": 14000,
    "discovery": {
      "kind": "year",
      "year": 1949,
      "label": "1949"
    }
  },
  "98": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f10.7s2",
      "groundLevel": "5I<8>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          10
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.281878,
      "uncertainty": 0.000006,
      "status": "measured",
      "ref": "L22260"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": 245,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1173,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1950,
      "label": "1950"
    }
  },
  "99": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f11.7s2",
      "groundLevel": "4I*<15/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          11
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.3684,
      "uncertainty": 0.00006,
      "status": "measured",
      "ref": "L22449"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": 245,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1133,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1952,
      "label": "1952"
    }
  },
  "100": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f12.7s2",
      "groundLevel": "3H<6>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          12
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.5,
      "uncertainty": 0.07,
      "status": "evaluated",
      "ref": "L16359"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1800,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1952,
      "label": "1952"
    }
  },
  "101": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f13.7s2",
      "groundLevel": "2F*<7/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          13
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.58,
      "uncertainty": 0.07,
      "status": "evaluated",
      "ref": "L16359"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1100,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1955,
      "label": "1955"
    }
  },
  "102": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f14.7s2",
      "groundLevel": "1S0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          14
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.62621,
      "uncertainty": 0.00005,
      "status": "measured",
      "ref": "L20870"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1100,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1957,
      "label": "1957"
    }
  },
  "103": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f14.7s2.7p",
      "groundLevel": "2P*<1/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          14
        ],
        [
          7,
          "s",
          2
        ],
        [
          7,
          "p",
          1
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 4.96,
      "uncertainty": 0.05,
      "status": "measured",
      "ref": "L21372"
    },
    "electronegativityPauling": 1.3,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": 1900,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1961,
      "label": "1961"
    }
  },
  "104": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f14.6d2.7s2",
      "groundLevel": "3F<2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          14
        ],
        [
          6,
          "d",
          2
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.02,
      "uncertainty": 0.04,
      "status": "predicted",
      "ref": "L19691"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      4
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1964,
      "label": "1964"
    }
  },
  "105": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f14.6d3.7s2",
      "groundLevel": "4F<3/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          14
        ],
        [
          6,
          "d",
          3
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 6.8,
      "uncertainty": 0.5,
      "status": "predicted",
      "ref": "L12825"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      5,
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1967,
      "label": "1967"
    }
  },
  "106": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f14.6d4.7s2",
      "groundLevel": "0",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          14
        ],
        [
          6,
          "d",
          4
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.8,
      "uncertainty": 0.5,
      "status": "evaluated",
      "ref": "L7830"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      6,
      5,
      4,
      3,
      0
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1974,
      "label": "1974"
    }
  },
  "107": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f14.6d5.7s2",
      "groundLevel": "<5/2>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          14
        ],
        [
          6,
          "d",
          5
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.7,
      "uncertainty": 0.5,
      "status": "evaluated",
      "ref": "L13544"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      7,
      5,
      4,
      3
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1976,
      "label": "1976"
    }
  },
  "108": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": {
      "nistRaw": "[Rn].5f14.6d6.7s2",
      "groundLevel": "<4>",
      "subshells": [
        [
          1,
          "s",
          2
        ],
        [
          2,
          "s",
          2
        ],
        [
          2,
          "p",
          6
        ],
        [
          3,
          "s",
          2
        ],
        [
          3,
          "p",
          6
        ],
        [
          3,
          "d",
          10
        ],
        [
          4,
          "s",
          2
        ],
        [
          4,
          "p",
          6
        ],
        [
          4,
          "d",
          10
        ],
        [
          5,
          "s",
          2
        ],
        [
          5,
          "p",
          6
        ],
        [
          4,
          "f",
          14
        ],
        [
          5,
          "d",
          10
        ],
        [
          6,
          "s",
          2
        ],
        [
          6,
          "p",
          6
        ],
        [
          5,
          "f",
          14
        ],
        [
          6,
          "d",
          6
        ],
        [
          7,
          "s",
          2
        ]
      ]
    },
    "ionizationEnergyEv": {
      "value": 7.6,
      "uncertainty": 0.5,
      "status": "evaluated",
      "ref": "L13544"
    },
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      8,
      6,
      5,
      4,
      3,
      2
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1984,
      "label": "1984"
    }
  },
  "109": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      9,
      8,
      6,
      4,
      3,
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "measured"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1982,
      "label": "1982"
    }
  },
  "110": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      8,
      6,
      4,
      2,
      0
    ],
    "standardState": {
      "value": "solid",
      "status": "predicted"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1994,
      "label": "1994"
    }
  },
  "111": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      5,
      3,
      1,
      -1
    ],
    "standardState": {
      "value": "solid",
      "status": "predicted"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1994,
      "label": "1994"
    }
  },
  "112": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      2,
      1,
      0
    ],
    "standardState": {
      "value": "solid",
      "status": "predicted"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1996,
      "label": "1996"
    }
  },
  "113": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": null,
    "standardState": {
      "value": "solid",
      "status": "predicted"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 2004,
      "label": "2004"
    }
  },
  "114": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      6,
      4,
      2,
      1,
      0
    ],
    "standardState": {
      "value": "solid",
      "status": "predicted"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 1998,
      "label": "1998"
    }
  },
  "115": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      3,
      1
    ],
    "standardState": {
      "value": "solid",
      "status": "predicted"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 2003,
      "label": "2003"
    }
  },
  "116": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      4,
      2,
      -2
    ],
    "standardState": {
      "value": "solid",
      "status": "predicted"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 2000,
      "label": "2000"
    }
  },
  "117": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      5,
      3,
      1,
      -1
    ],
    "standardState": {
      "value": "solid",
      "status": "predicted"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 2010,
      "label": "2010"
    }
  },
  "118": {
    "atomicWeight": {
      "kind": "none",
      "footnotes": [],
      "raw": "—"
    },
    "abridgedWeight": null,
    "electronConfig": null,
    "ionizationEnergyEv": null,
    "electronegativityPauling": null,
    "vanDerWaalsRadiusPm": null,
    "electronAffinityEv": null,
    "oxidationStates": [
      6,
      4,
      2,
      1,
      0,
      -1
    ],
    "standardState": {
      "value": "gas",
      "status": "predicted"
    },
    "meltingPointK": null,
    "boilingPointK": null,
    "densityKgM3": null,
    "discovery": {
      "kind": "year",
      "year": 2006,
      "label": "2006"
    }
  }
} as const
