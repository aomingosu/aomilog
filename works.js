// 作品データ。images は assets 内、video は assets/videos 内。
// Archive は配列順。制作年月は year、過去作品の確認できた年月は date。
// featuredComic は漫画の特集。process はタイムラプス。
const WORKS = [
  {
    "id": "lucina",
    "title": "ルキナ｜イラスト",
    "categories": [
      "illustration",
      "motion"
    ],
    "year": "2026.03",
    "images": [
      "lucina.webp"
    ],
    "description": "篝火 #15／PKTA",
    "links": [],
    "process": true,
    "video": "lucina-timelapse.mp4",
    "fit": "contain"
  },
  {
    "id": "byleth",
    "title": "ベレト｜イラスト",
    "categories": [
      "illustration",
      "motion"
    ],
    "year": "2026.04",
    "images": [
      "byleth.webp"
    ],
    "description": "篝火 #15／PKTA",
    "links": [],
    "process": true,
    "video": "byleth-timelapse.mp4",
    "fit": "contain"
  },
  {
    "id": "ness",
    "title": "ネス｜イラスト",
    "categories": [
      "illustration",
      "motion"
    ],
    "year": "2026.04",
    "images": [
      "ness.webp"
    ],
    "description": "篝火 #15／PKTA",
    "links": [],
    "process": true,
    "video": "ness-timelapse.mp4",
    "fit": "contain"
  },
  {
    "id": "hamamatsu",
    "title": "浜松女子スマ キャラクターイラスト",
    "categories": [
      "motion",
      "illustration"
    ],
    "year": "2026.07",
    "images": [
      "hamamatsu-2.webp",
      "hamamatsu-1.webp",
      "hamamatsu-3.webp",
      "hamamatsu-4.webp"
    ],
    "description": "大会告知用イラスト・動画。",
    "links": [
      [
        "イラスト制作投稿（X）",
        "https://x.com/basasi_1/status/2082463646702256234"
      ],
      [
        "制作まとめ（note）",
        "https://note.com/arimakinenn/n/n9d4b007ce40d#7d950d87-7fae-4802-a1d0-41898e243027"
      ]
    ],
    "process": true,
    "video": "hamamatsu-timelapse.mp4",
    "fit": "contain"
  },
  {
    "id": "kuryu",
    "title": "九龍 #19 名札デザイン",
    "categories": [
      "graphic",
      "3d"
    ],
    "year": "2026.05",
    "images": [
      "kuryu-photo.webp",
      "kuryu-design.webp",
      "kuryu-building.webp",
      "kuryu-venue.webp"
    ],
    "focus": "center",
    "description": "九龍 #19の名札。会場の3Dモデリングも担当。",
    "frameCredit": "フレーム作成：九龍様／フレーム内デザイン：青み",
    "credit": "写真：ほろ",
    "links": [
      [
        "制作投稿（X）",
        "https://x.com/basasi_1/status/2059599748466942241"
      ],
      [
        "モデリング投稿（X）",
        "https://x.com/basasi_1/status/2059952573373890979"
      ],
      [
        "制作まとめ（note）",
        "https://note.com/arimakinenn/n/n9d4b007ce40d#6cd9685d-b32c-44c6-b48d-0e1bf6b4ead3"
      ]
    ],
    "fit": "cover"
  },
  {
    "id": "pkta",
    "title": "PKTA ブース・立体ロゴ",
    "categories": [
      "3d",
      "graphic"
    ],
    "year": "2025.10 / 2026.11",
    "images": [
      "pkta-logo.webp",
      "pkta-booth.webp",
      "pkta-keyrings.webp",
      "pkta-display.webp",
      "pkta-poster.webp",
      "pkta-vr.webp",
      "pkta-process.webp"
    ],
    "focus": "center 36%",
    "description": "青み・ほろが運営するMOTHER2ファンの非営利サークル。スマブラ大会で、ご提供いただいたイラストを使い、世界に1枚だけの記念ステッカーをその場でデザイン・制作しています。",
    "credit": "立体ロゴ：デザイン 青み・ほろ／モデリング 青み／3Dプリント Makoto",
    "links": [
      [
        "PKTA公式サイト",
        "https://aomingosu.github.io/PKTAbooth/index.html"
      ],
      [
        "制作投稿（X）",
        "https://x.com/basasi_1/status/2125197745090896289"
      ],
      [
        "制作まとめ（note）",
        "https://note.com/arimakinenn/n/n9d4b007ce40d#327f158e-e895-432d-a128-2822aedbd7f8"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "nenbusai",
    "title": "念舞祭 ポスター＆名札",
    "categories": [
      "graphic",
      "3d",
      "illustration"
    ],
    "year": "2026.10",
    "images": [
      "nenbu-01.webp",
      "nenbu-02.webp",
      "nenbu-03.webp",
      "nenbu-04.webp",
      "nenbu-05.webp",
      "nenbu-06.webp",
      "nenbu-07.webp",
      "nenbu-08.webp",
      "nenbu-model-1.webp",
      "nenbu-model-2.webp"
    ],
    "description": "3D背景と共同制作イラストを用いた名札・ポスター。",
    "links": [],
    "fit": "contain",
    "thumbnail": "nenbu-poster-thumbnail.webp",
    "leadImage": "nenbu-poster-thumbnail.webp"
  },
  {
    "id": "roy",
    "title": "ロイ｜イラスト",
    "categories": [
      "illustration"
    ],
    "year": "2026.04",
    "images": [
      "roy.webp"
    ],
    "description": "篝火 #15／PKTA",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "robin",
    "title": "ルフレ｜イラスト",
    "categories": [
      "illustration"
    ],
    "year": "2026.04",
    "images": [
      "robin.webp"
    ],
    "description": "篝火 #15／PKTA",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "chrom",
    "title": "クロム｜イラスト",
    "categories": [
      "illustration"
    ],
    "year": "2026.05",
    "images": [
      "chrom.webp"
    ],
    "description": "篝火 #15／PKTA",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "tea",
    "title": "アフタヌーンティーセット",
    "categories": [
      "3d"
    ],
    "year": "2025.05–06",
    "images": [
      "tea-interior.webp",
      "tea-render.webp"
    ],
    "description": "3Dモデリング・レンダリング。",
    "links": [],
    "fit": "cover"
  },
  {
    "id": "wedding",
    "title": "友人の結婚式イラスト",
    "categories": [
      "illustration"
    ],
    "year": "2026.10",
    "images": [
      "wedding.webp"
    ],
    "description": "友人の結婚を祝うイラスト。",
    "links": [
      [
        "制作投稿（X）",
        "https://x.com/basasi_1/status/2113918082083405868"
      ],
      [
        "制作まとめ（note）",
        "https://note.com/arimakinenn/n/n9d4b007ce40d#f63cce2d-7674-4bb0-a4b1-b46c778a23ea"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "vrc",
    "title": "VRC スマブラ観戦ワールド",
    "categories": [
      "3d",
      "graphic"
    ],
    "year": "2026.11",
    "images": [
      "vrc-goods.webp",
      "vrc-win.webp"
    ],
    "description": "SmashPavilionの観戦用素材・#〇〇WIN札を制作。",
    "links": [
      [
        "観戦ワールド告知（X）",
        "https://x.com/VRC_Smash/status/2123580835052085640"
      ],
      [
        "制作まとめ（note）",
        "https://note.com/arimakinenn/n/n9d4b007ce40d#7e8743cc-1f34-4bba-9549-5ad2d2acfa55"
      ]
    ],
    "fit": "cover"
  },
  {
    "id": "twitch2026",
    "title": "Twitchスタンプ",
    "categories": [
      "illustration"
    ],
    "year": "2026.12",
    "images": [
      "twitch-stamps.webp"
    ],
    "description": "配信用スタンプのイラスト制作。",
    "links": [
      [
        "ご依頼者様の投稿（X）",
        "https://x.com/NatsuPTic/status/2127710221846130971"
      ],
      [
        "制作まとめ（note）",
        "https://note.com/arimakinenn/n/n9d4b007ce40d#2635009f-ab4c-4ec7-8caf-87b8b8fa9980"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "event-tags",
    "title": "イベント名札・カード",
    "categories": [
      "graphic"
    ],
    "year": "2026.10",
    "images": [
      "event-tags.webp"
    ],
    "description": "イベント用の名札デザイン。",
    "links": [],
    "fit": "cover"
  },
  {
    "id": "chaka",
    "title": "Chaka Kitchen メニューデザイン",
    "categories": [
      "graphic",
      "illustration"
    ],
    "year": "2026.06",
    "images": [
      "chaka-kitchen.webp"
    ],
    "description": "イベント用メニュー。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "sword",
    "title": "武器の3Dモデリング",
    "categories": [
      "3d"
    ],
    "year": "2026.03–04",
    "images": [
      "sword-model-2.webp",
      "sword-model-1.webp",
      "sword-model-3.webp"
    ],
    "description": "剣の3Dモデル制作。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "charity",
    "title": "小児がんチャリティライブ グッズ",
    "categories": [
      "graphic"
    ],
    "year": "2026.08",
    "images": [],
    "description": "チャリティライブのグッズデザイン。売上全額を小児がん・熊本の被災地支援へ寄付。",
    "links": [
      [
        "2026年の制作投稿（X）",
        "https://x.com/basasi_1/status/2087193347475812728"
      ],
      [
        "制作まとめ（note）",
        "https://note.com/arimakinenn/n/n9d4b007ce40d#6e792c6a-3e21-4c44-bf55-b481ba2a3e3a"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "shiori",
    "title": "VRCオフ会のしおり",
    "categories": [
      "graphic",
      "illustration"
    ],
    "year": "2026.06",
    "images": [],
    "description": "しおりのデザイン・イラスト・入稿。",
    "links": [
      [
        "制作投稿（X）",
        "https://x.com/basasi_1/status/2071577250651361375"
      ],
      [
        "制作まとめ（note）",
        "https://note.com/arimakinenn/n/n9d4b007ce40d#c7877aa2-fddf-4c6b-b327-4c64acb1fba6"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "yumesuma",
    "title": "夢スマ ルール表",
    "categories": [
      "graphic"
    ],
    "year": "2026.06",
    "images": [],
    "description": "大会ルール表のデザイン。",
    "links": [
      [
        "制作投稿（X）",
        "https://x.com/basasi_1/status/2063263663520432261"
      ],
      [
        "制作まとめ（note）",
        "https://note.com/arimakinenn/n/n9d4b007ce40d#8a941ebd-4b7a-4505-8c79-11338b437f73"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "smash-school",
    "title": "スマブラ学園SP",
    "categories": [
      "comic"
    ],
    "year": "ARCHIVE",
    "images": [
      "manga-5.webp"
    ],
    "description": "スマブラの二次創作漫画。作画を担当。",
    "links": [
      [
        "Xで読む",
        "https://x.com/MeisterG_smash/status/1282303797839052800/photo/1"
      ]
    ],
    "fit": "contain",
    "date": "2020.07",
    "featuredComic": true
  },
  {
    "id": "comic-color-1",
    "title": "カラーWeb漫画 01",
    "categories": [
      "comic"
    ],
    "year": "ARCHIVE",
    "images": [
      "manga-2.webp"
    ],
    "description": "カラータテヨミギャグWeb漫画。",
    "links": [
      [
        "Pixivで読む",
        "https://www.pixiv.net/artworks/69505119"
      ]
    ],
    "fit": "contain",
    "featuredComic": true
  },
  {
    "id": "comic-color-2",
    "title": "カラーWeb漫画 02",
    "categories": [
      "comic"
    ],
    "year": "ARCHIVE",
    "images": [
      "manga-3.webp"
    ],
    "description": "カラータテヨミギャグWeb漫画。",
    "links": [
      [
        "Pixivで読む",
        "https://www.pixiv.net/artworks/69782005"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "comic-reprint",
    "title": "二次創作同人誌｜Web再録",
    "categories": [
      "comic"
    ],
    "year": "ARCHIVE",
    "images": [
      "manga-4.webp"
    ],
    "description": "ギャグ漫画のWeb再録。",
    "links": [
      [
        "Pixivで読む",
        "https://www.pixiv.net/artworks/70714256"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "comic-original",
    "title": "オリジナル少女漫画",
    "categories": [
      "comic"
    ],
    "year": "ARCHIVE",
    "images": [
      "manga-1.webp",
      "manga-page-1.webp",
      "manga-page-2.webp",
      "manga-page-3.webp",
      "manga-page-4.webp",
      "manga-page-5.webp",
      "manga-page-6.webp"
    ],
    "description": "ゲーマー×ファンの少女漫画。",
    "links": [
      [
        "Pixivで読む",
        "https://www.pixiv.net/artworks/85689134"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "comic-doujin",
    "title": "二次創作同人誌｜ギャグ漫画",
    "categories": [
      "comic"
    ],
    "year": "ARCHIVE",
    "images": [
      "manga-6.webp"
    ],
    "description": "同人誌のサンプル。",
    "links": [
      [
        "Pixivで読む",
        "https://www.pixiv.net/artworks/72631420"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "smash-fan",
    "title": "スマブラ大会 応援ファンアート",
    "categories": [
      "graphic",
      "illustration"
    ],
    "year": "ARCHIVE",
    "images": [
      "smash-fan.webp"
    ],
    "description": "スマブラ大会の応援ファンアート。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "cosmetics",
    "title": "架空の化粧品",
    "categories": [
      "3d"
    ],
    "year": "ARCHIVE",
    "images": [
      "cosmetics.webp"
    ],
    "description": "架空の化粧品の3DCGビジュアル。",
    "links": [],
    "fit": "cover"
  },
  {
    "id": "miniature",
    "title": "ミニチュアの箱庭",
    "categories": [
      "3d"
    ],
    "year": "ARCHIVE",
    "images": [
      "miniature.webp",
      "miniature-detail.webp"
    ],
    "description": "小さな部屋をテーマにした3DCG。",
    "links": [],
    "fit": "cover"
  },
  {
    "id": "ljl",
    "title": "LJL 応援ファンアート",
    "categories": [
      "graphic",
      "illustration"
    ],
    "year": "ARCHIVE",
    "images": [
      "ljl.webp",
      "ljl2.webp"
    ],
    "description": "LJL公式放送の応援ファンアート。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "nail",
    "title": "ネイルのイラスト",
    "categories": [
      "illustration"
    ],
    "year": "ARCHIVE",
    "images": [
      "nail.webp"
    ],
    "description": "知人に贈ったネイルのイラスト。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "stills",
    "title": "謎解きゲームのスチル・表情差分",
    "categories": [
      "illustration"
    ],
    "year": "ARCHIVE",
    "images": [
      "game-stills.webp"
    ],
    "description": "謎解きゲームのスチル・表情差分。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "office",
    "title": "オフィスの再現",
    "categories": [
      "3d",
      "motion"
    ],
    "year": "ARCHIVE",
    "images": [
      "office.webp",
      "old-3d.webp",
      "office-process.webp"
    ],
    "description": "3Dでオフィスを再現。動画の人物はAdobe Mixamoを使用。",
    "links": [],
    "video": "office-motion.mp4",
    "fit": "cover"
  },
  {
    "id": "charity-archive",
    "title": "小児がんチャリティライブ Tシャツ",
    "categories": [
      "graphic"
    ],
    "year": "ARCHIVE",
    "images": [
      "charity.webp"
    ],
    "description": "ゴールドリボンをモチーフにしたチャリティTシャツ。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "mimic",
    "title": "武器の3D再現",
    "categories": [
      "3d"
    ],
    "year": "ARCHIVE",
    "images": [
      "mimic.webp"
    ],
    "description": "ゲームの武器を3Dで再現。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "cloth",
    "title": "布の質感表現",
    "categories": [
      "3d"
    ],
    "year": "ARCHIVE",
    "images": [
      "cloth-render.webp"
    ],
    "description": "布地の3DCG。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "keyboard",
    "title": "CLIP STUDIO用3D素材",
    "categories": [
      "3d"
    ],
    "year": "ARCHIVE",
    "images": [
      "keyboard.webp"
    ],
    "description": "押してあるキーボード。",
    "links": [
      [
        "CLIP STUDIO ASSETS",
        "https://assets.clip-studio.com/ja-jp/detail?id=2137205"
      ]
    ],
    "fit": "contain"
  },
  {
    "id": "stamp-archive",
    "title": "配信スタンプ制作",
    "categories": [
      "illustration",
      "graphic"
    ],
    "year": "ARCHIVE",
    "images": [
      "stamps.webp"
    ],
    "description": "過去の募集デザイン。料金はご相談ください。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "making",
    "title": "イラストメイキング",
    "categories": [
      "illustration"
    ],
    "year": "ARCHIVE",
    "images": [
      "making.webp"
    ],
    "description": "イラストの制作工程。",
    "links": [],
    "fit": "contain"
  },
  {
    "id": "web",
    "title": "Webデザインと実装",
    "categories": [
      "web"
    ],
    "year": "ARCHIVE",
    "images": [],
    "description": "ウェブデザイン技能士取得（2025年）。",
    "links": [],
    "fit": "contain"
  }
];
