const chapter=[
  {
    "id": "1-1",
    "name": "单路接触",
    "mode": "基础布阵",
    "atp": 50,
    "interval": 19,
    "waves": [
      {
        "time": 12,
        "events": [
          {
            "lane": 3,
            "kind": "p",
            "col": 8
          }
        ]
      },
      {
        "time": 31,
        "events": [
          {
            "lane": 3,
            "kind": "p",
            "col": 8
          }
        ]
      },
      {
        "time": 50,
        "events": [
          {
            "lane": 3,
            "kind": "p",
            "col": 8
          }
        ]
      }
    ],
    "unlock": [
      0
    ],
    "suggested": [
      0
    ],
    "setup": "先在中路放一枚抗体，观察它如何结合经过的匹配颗粒。第二波把拦截点放得更靠右。",
    "play": "首次结合后，抗体与颗粒一同离场。后排还有时间补位。",
    "start": 12,
    "preview": 5
  },
  {
    "id": "1-2",
    "name": "两个目标",
    "mode": "接触点变化",
    "atp": 100,
    "interval": 19,
    "waves": [
      {
        "time": 12,
        "events": [
          {
            "lane": 2,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 3,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 31,
        "events": [
          {
            "lane": 4,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 3,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 50,
        "events": [
          {
            "lane": 2,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 4,
            "kind": "p",
            "col": 8
          }
        ]
      }
    ],
    "unlock": [
      1
    ],
    "suggested": [
      0,
      1
    ],
    "setup": "开启中间三路。第 3 路已有感染细胞，抗体只拦截细胞外的游离颗粒。",
    "play": "把效应 T 细胞放在红杠旁边。同一条线上两张卡可以同时起作用。",
    "start": 12,
    "preview": 5
  },
  {
    "id": "1-3",
    "name": "表面退了，下面呢",
    "mode": "区域配合",
    "atp": 100,
    "interval": 18,
    "waves": [
      {
        "time": 12,
        "events": [
          {
            "lane": 3,
            "kind": "u",
            "col": 5
          }
        ]
      },
      {
        "time": 30,
        "events": [
          {
            "lane": 2,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 4,
            "col": 5,
            "kind": "t"
          }
        ]
      },
      {
        "time": 48,
        "events": [
          {
            "lane": 3,
            "col": 5,
            "kind": "t"
          },
          {
            "lane": 4,
            "kind": "p",
            "col": 8
          }
        ]
      }
    ],
    "unlock": [],
    "suggested": [
      0,
      1
    ],
    "setup": "表面更新时橙点会离场。基底方框若一直没得到响应，第二波就会额外补一处红杠。",
    "play": "把效应 T 留在原位守基底。也可以先挡住外来接触，再回头处理来源。",
    "start": 12,
    "preview": 5
  },
  {
    "id": "1-4",
    "name": "清理接力",
    "mode": "识别新压力",
    "atp": 125,
    "interval": 18,
    "waves": [
      {
        "time": 12,
        "events": [
          {
            "lane": 2,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 3,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 30,
        "events": [
          {
            "lane": 3,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 4,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 48,
        "events": [
          {
            "lane": 1,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 3,
            "kind": "u",
            "col": 5
          },
          {
            "lane": 5,
            "kind": "p",
            "col": 8
          }
        ]
      }
    ],
    "unlock": [
      6
    ],
    "suggested": [
      0,
      1,
      6
    ],
    "setup": "五路全开。第 2、3 路响应后留下相邻两处残片，中央部署位可以同时照看。",
    "play": "巨噬细胞清理后返还一次抗体使用机会。残片不阻塞地格，直接增援也能过。",
    "start": 12,
    "preview": 5
  },
  {
    "id": "1-5",
    "name": "同拍更新",
    "mode": "资源选择",
    "atp": 100,
    "interval": 17,
    "waves": [
      {
        "time": 12,
        "events": [
          {
            "lane": 2,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 29,
        "events": [
          {
            "lane": 2,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 3,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 46,
        "events": [
          {
            "lane": 1,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 3,
            "kind": "u",
            "col": 5
          }
        ]
      },
      {
        "time": 63,
        "events": [
          {
            "lane": 2,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 3,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 5,
            "kind": "p",
            "col": 8
          }
        ]
      }
    ],
    "unlock": [
      7
    ],
    "suggested": [
      0,
      1,
      7
    ],
    "setup": "第 2 波两路红杠同时出现。时间紧时，可以对其中一路使用干扰素，给同一枚机动 T 多留换位时间。",
    "play": "用一次延时留出换路余量。若偏好固定防线，也可以等收入到账再布置第二枚效应 T。",
    "start": 12,
    "preview": 5
  },
  {
    "id": "1-6",
    "name": "分到哪一张",
    "mode": "传送带",
    "atp": 0,
    "interval": 18,
    "waves": [
      {
        "time": 12,
        "events": [
          {
            "lane": 3,
            "kind": "p",
            "col": 8
          }
        ]
      },
      {
        "time": 30,
        "events": [
          {
            "lane": 2,
            "kind": "u",
            "col": 5
          },
          {
            "lane": 4,
            "kind": "p",
            "col": 8
          }
        ]
      },
      {
        "time": 48,
        "events": [
          {
            "lane": 2,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 3,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 66,
        "events": [
          {
            "lane": 1,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 3,
            "kind": "u",
            "col": 5
          },
          {
            "lane": 5,
            "kind": "p",
            "col": 8
          }
        ]
      }
    ],
    "unlock": [],
    "suggested": [
      0,
      1,
      7,
      6
    ],
    "setup": "开场先发抗体和效应 T。第二波第 2 路出现基底来源，提前放好的效应 T 可以继续处理第三波同路短杠。",
    "play": "没有合适的即时卡时，先用干扰素争取处理红杠的时间。积攒的抗体留给末波外侧。",
    "belt": [
      0,
      1,
      0,
      7,
      0,
      1,
      0,
      6,
      0,
      0,
      1,
      0,
      0
    ],
    "start": 12,
    "preview": 5
  },
  {
    "id": "1-7",
    "name": "错位更新",
    "mode": "路线轮换",
    "atp": 150,
    "interval": 16,
    "waves": [
      {
        "time": 12,
        "events": [
          {
            "lane": 1,
            "kind": "u",
            "col": 5
          },
          {
            "lane": 4,
            "kind": "p",
            "col": 8
          }
        ]
      },
      {
        "time": 28,
        "events": [
          {
            "lane": 2,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 4,
            "kind": "u",
            "col": 5
          }
        ]
      },
      {
        "time": 44,
        "events": [
          {
            "lane": 1,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 3,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 4,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 60,
        "events": [
          {
            "lane": 2,
            "kind": "u",
            "col": 5
          },
          {
            "lane": 3,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 5,
            "kind": "p",
            "col": 8
          }
        ]
      }
    ],
    "unlock": [],
    "suggested": [
      0,
      1,
      6,
      7
    ],
    "setup": "第 1、4 路的基底来源先后出现。若超时会在下波补入短杠，原来的威胁就会和新一波重叠。",
    "play": "利用更新间隔把效应 T 从先结算的区域调往下一处。两路同时驻守也有效。",
    "start": 12,
    "preview": 5
  },
  {
    "id": "1-8",
    "name": "接管旧防线",
    "mode": "残局接防",
    "atp": 75,
    "interval": 16,
    "waves": [
      {
        "time": 12,
        "events": [
          {
            "lane": 2,
            "kind": "u",
            "col": 5
          },
          {
            "lane": 4,
            "kind": "p",
            "col": 8
          }
        ]
      },
      {
        "time": 28,
        "events": [
          {
            "lane": 2,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 3,
            "kind": "u",
            "col": 5
          }
        ]
      },
      {
        "time": 44,
        "events": [
          {
            "lane": 1,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 4,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 60,
        "events": [
          {
            "lane": 1,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 3,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 5,
            "kind": "p",
            "col": 8
          }
        ]
      }
    ],
    "unlock": [],
    "suggested": [
      0,
      1,
      6,
      7
    ],
    "setup": "原有两枚效应 T 和一枚巨噬细胞，但外侧没有抗体。只允许新增长驻单位一枚，消耗卡照常使用。",
    "play": "看第 3 路方框在哪里出现，再决定把名额给谁。先动旧卡可以省下名额。",
    "preplaced": "第 2、4 路各一枚效应 T，第 3 路巨噬细胞，均在第 5 列",
    "start": 12,
    "preview": 5
  },
  {
    "id": "1-9",
    "name": "封住最后一个入口",
    "mode": "综合防守",
    "atp": 150,
    "interval": 15,
    "waves": [
      {
        "time": 12,
        "events": [
          {
            "lane": 1,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 3,
            "kind": "u",
            "col": 5
          },
          {
            "lane": 5,
            "kind": "p",
            "col": 8
          }
        ]
      },
      {
        "time": 27,
        "events": [
          {
            "lane": 2,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 4,
            "kind": "u",
            "col": 5
          }
        ]
      },
      {
        "time": 42,
        "events": [
          {
            "lane": 1,
            "kind": "u",
            "col": 5
          },
          {
            "lane": 3,
            "kind": "p",
            "col": 8
          },
          {
            "lane": 5,
            "kind": "t",
            "col": 5
          }
        ]
      },
      {
        "time": 57,
        "events": [
          {
            "lane": 2,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 3,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 4,
            "kind": "p",
            "col": 8
          }
        ]
      },
      {
        "time": 72,
        "events": [
          {
            "lane": 1,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 4,
            "kind": "t",
            "col": 5
          },
          {
            "lane": 5,
            "kind": "u",
            "col": 5
          }
        ]
      }
    ],
    "unlock": [],
    "suggested": [
      0,
      1,
      6,
      7
    ],
    "setup": "前三波仍有外来接触，第四波只剩最后一枚外来颗粒。末波全部来自现有组织。",
    "play": "看预告把剩余 ATP 从外侧拦截转给细胞应答。守住末波后比较表层与基底。",
    "start": 12,
    "preview": 5
  }
];
