window.FEE_DB={
  "version": "1.0.1",
  "effectiveDate": "Tariff transcription based on supplied Lampiran E and P.U. (A) 363 (2014); current applicability requires KKM/PKPDJB confirmation",
  "sources": [
    "Lampiran E – Caj Pergigian dan Penjelasan Pelaksanaan (12 pages), items 1–70; cross-checked against the MOH Oral Health Programme publication.",
    "P.U. (A) 363 – Fees (Medical) (Cost of Services) Order 2014, Third Schedule Part 9 Dental, printed pages 246–251 (PDF pages 246–251)."
  ],
  "items": [
    {
      "id": "le01",
      "no": "1",
      "name": "Fluorida topikal (setiap arkus)",
      "en": "Topical fluoride (per arch)",
      "category": "Preventive",
      "unit": "arkus",
      "citizen": {
        "class1": 15,
        "class2": 10,
        "class3": 0,
        "outpatient": 5
      },
      "foreign": {
        "pua": 50,
        "lampiran": 5
      },
      "note": "Dicaj pada setiap arkus.",
      "source": "Lampiran E item 1; P.U. (A) 363 Part 9"
    },
    {
      "id": "le02",
      "no": "2",
      "name": "Pengapan fisur (setiap gigi)",
      "en": "Fissure sealant (per tooth)",
      "category": "Preventive",
      "unit": "gigi",
      "citizen": {
        "class1": 15,
        "class2": 10,
        "class3": 0,
        "outpatient": 5
      },
      "foreign": {
        "pua": 40,
        "lampiran": 5
      },
      "note": "Dicaj untuk sebatang gigi.",
      "source": "Lampiran E item 2; P.U. (A) 363 Part 9"
    },
    {
      "id": "le03",
      "no": "3",
      "name": "Penskaleran mulut penuh dan penggilapan",
      "en": "Full mouth scaling and polishing",
      "category": "Periodontics",
      "unit": "lawatan",
      "citizen": {
        "class1": 110,
        "class2": 80,
        "class3": 0,
        "outpatient": 2
      },
      "foreign": {
        "pua": null,
        "lampiran": 2
      },
      "note": "Dicaj mengikut setiap lawatan. P.U. (A) 363 menyenaraikan scaling and polishing per arch; unitnya berbeza, jadi tiada kadar PUA dipadankan.",
      "source": "Lampiran E item 3"
    },
    {
      "id": "le04",
      "no": "4",
      "name": "Cabutan sebatang gigi kekal / supernumerari / akar tertinggal",
      "en": "Extraction permanent tooth / supernumerary / retained root",
      "category": "Extraction",
      "unit": "gigi",
      "citizen": {
        "class1": 25,
        "class2": 20,
        "class3": 0,
        "outpatient": 1
      },
      "foreign": {
        "pua": 50,
        "lampiran": 1
      },
      "note": "Dicaj untuk sebatang gigi.",
      "source": "Lampiran E item 4; P.U. (A) 363 Part 9"
    },
    {
      "id": "le05",
      "no": "5",
      "name": "Pencabutan gigi desidus",
      "en": "Extraction deciduous (per tooth)",
      "category": "Extraction",
      "unit": "gigi",
      "citizen": {
        "class1": 20,
        "class2": 15,
        "class3": 0,
        "outpatient": 1
      },
      "foreign": {
        "pua": 25,
        "lampiran": 1
      },
      "note": "Dicaj untuk sebatang gigi.",
      "source": "Lampiran E item 5; P.U. (A) 363 Part 9"
    },
    {
      "id": "le06",
      "no": "6",
      "name": "Pembuangan melalui pembedahan (gigi terimpak mudah / akar tertinggal)",
      "en": "Surgical removal (simple impacted tooth / retained root)",
      "category": "Oral surgery",
      "unit": "gigi",
      "citizen": {
        "class1": 225,
        "class2": 80,
        "class3": 15,
        "outpatient": 15
      },
      "foreign": {
        "pua": null,
        "lampiran": 15
      },
      "note": "Dicaj untuk setiap gigi bagi kes yang dikenal pasti memerlukan surgical removal dari awal diagnosis. Tiada padanan PUA yang cukup khusus dalam Part 9.",
      "source": "Lampiran E item 6"
    },
    {
      "id": "le07",
      "no": "7",
      "name": "Pembuangan gigi terimpak melalui pembedahan (rumit)",
      "en": "Surgical removal of impacted tooth (complex)",
      "category": "Oral surgery",
      "unit": "gigi",
      "citizen": {
        "class1": 1200,
        "class2": 400,
        "class3": 50,
        "outpatient": 50
      },
      "foreign": {
        "pua": null,
        "lampiran": 50
      },
      "note": "Dicaj untuk sebatang gigi. Tiada kadar PUA yang jelas sepadan dalam Part 9.",
      "source": "Lampiran E item 7"
    },
    {
      "id": "le08",
      "no": "8",
      "name": "Kawalan pendarahan selepas pencabutan",
      "en": "Control of post-extraction haemorrhage",
      "category": "Extraction",
      "unit": "prosedur",
      "citizen": {
        "class1": 40,
        "class2": 30,
        "class3": 0,
        "outpatient": 5
      },
      "foreign": {
        "pua": 50,
        "lampiran": 5
      },
      "note": "Untuk pendarahan berterusan/tidak berhenti selepas cabutan (contoh: sutur/agen hemostatik); dicaj bagi setiap prosedur rawatan. Jika pesakit datang semula pada hari sama selepas cabutan di klinik sama, caj lawatan tidak dikenakan semula; caj lawatan dikenakan jika cabutan dibuat di klinik lain.",
      "source": "Lampiran E item 8; P.U. (A) 363 Part 9"
    },
    {
      "id": "le09",
      "no": "9",
      "name": "Komplikasi selepas pencabutan",
      "en": "Post-extraction complication",
      "category": "Extraction",
      "unit": "rawatan",
      "citizen": {
        "class1": 15,
        "class2": 10,
        "class3": 0,
        "outpatient": 5
      },
      "foreign": {
        "pua": 50,
        "lampiran": 5
      },
      "note": "Termasuk sakit, bengkak, dry socket dan bony spicule. Caj rawatan tidak dikenakan jika cabutan dilakukan di klinik sama; dikenakan jika cabutan dari klinik lain. PUA menyenaraikan komplikasi cabutan sebagai kadar tersendiri.",
      "source": "Lampiran E item 9; P.U. (A) 363 Part 9"
    },
    {
      "id": "le10",
      "no": "10",
      "name": "Operkulektomi gingiva",
      "en": "Gingival operculectomy",
      "category": "Oral surgery",
      "unit": "lawatan",
      "citizen": {
        "class1": 20,
        "class2": 15,
        "class3": 0,
        "outpatient": 5
      },
      "foreign": {
        "pua": null,
        "lampiran": 5
      },
      "note": "Pembuangan lebihan gusi yang menyeliputi sebahagian gigi; dicaj pada setiap lawatan.",
      "source": "Lampiran E item 10"
    },
    {
      "id": "le11",
      "no": "11",
      "name": "Pendawaian gigi (setiap arkus)",
      "en": "Dental wiring (per arch)",
      "category": "Oral surgery",
      "unit": "arkus",
      "citizen": {
        "class1": 40,
        "class2": 30,
        "class3": 0,
        "outpatient": 15
      },
      "foreign": {
        "pua": null,
        "lampiran": 15
      },
      "note": "Termasuk splint, archbar, eyelet, composite splint dan lain-lain bagi tujuan immobilisasi; dicaj pada setiap lawatan.",
      "source": "Lampiran E item 11"
    },
    {
      "id": "le12",
      "no": "12",
      "name": "Tampalan gigi kekal (satu permukaan)",
      "en": "Restoration of permanent tooth (one surface)",
      "category": "Restorative",
      "unit": "tampalan",
      "citizen": {
        "class1": 40,
        "class2": 30,
        "class3": 0,
        "outpatient": 2
      },
      "foreign": {
        "pua": 75,
        "lampiran": 2
      },
      "note": "Tampalan gigi kekal pada setiap satu permukaan; dicaj mengikut bilangan tampalan.",
      "source": "Lampiran E item 12; P.U. (A) 363 Part 9"
    },
    {
      "id": "le13",
      "no": "13",
      "name": "Tampalan gigi kekal (permukaan berganda / dengan pin pegangan)",
      "en": "Permanent tooth restoration (multiple surfaces / with pin retention)",
      "category": "Restorative",
      "unit": "tampalan",
      "citizen": {
        "class1": 50,
        "class2": 40,
        "class3": 0,
        "outpatient": 2
      },
      "foreign": {
        "pua": 100,
        "lampiran": 2
      },
      "note": "Permukaan lebih daripada satu dan bercantum; dicaj mengikut bilangan tampalan (contoh MOD = 1 tampalan; MOD dan bukal = 2 tampalan).",
      "source": "Lampiran E item 13; P.U. (A) 363 Part 9"
    },
    {
      "id": "le14",
      "no": "14",
      "name": "Tampalan gigi desidus",
      "en": "Restoration of deciduous tooth",
      "category": "Restorative",
      "unit": "tampalan",
      "citizen": {
        "class1": 20,
        "class2": 15,
        "class3": 0,
        "outpatient": 2
      },
      "foreign": {
        "pua": 30,
        "lampiran": 2
      },
      "note": "Dicaj mengikut bilangan tampalan.",
      "source": "Lampiran E item 14; P.U. (A) 363 Part 9"
    },
    {
      "id": "le15",
      "no": "15",
      "name": "Tampalan sementara",
      "en": "Temporary restoration",
      "category": "Restorative",
      "unit": "gigi",
      "citizen": {
        "class1": 20,
        "class2": 15,
        "class3": 0,
        "outpatient": 2
      },
      "foreign": {
        "pua": 30,
        "lampiran": 2
      },
      "note": "Dicaj untuk sebatang gigi.",
      "source": "Lampiran E item 15; P.U. (A) 363 Part 9"
    },
    {
      "id": "le16",
      "no": "16",
      "name": "Inlai (setiap gigi; tidak termasuk harga logam)",
      "en": "Inlay (per tooth; excluding metal charge)",
      "category": "Restorative",
      "unit": "gigi",
      "citizen": {
        "class1": 60,
        "class2": 45,
        "class3": 0,
        "outpatient": 3
      },
      "foreign": {
        "pua": 120,
        "lampiran": 3
      },
      "note": "Dicaj mengikut bilangan gigi. PUA menyebut inlay/onlay dan mengecualikan bahan serta caj makmal.",
      "source": "Lampiran E item 16; P.U. (A) 363 Part 9"
    },
    {
      "id": "le17",
      "no": "17",
      "name": "Korona (setiap gigi; termasuk korona sementara, tidak termasuk caj logam)",
      "en": "Crown (per tooth; including temporary crown, excluding metal charge)",
      "category": "Prosthodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 100,
        "class2": 75,
        "class3": 0,
        "outpatient": 3
      },
      "foreign": {
        "pua": 200,
        "lampiran": 3
      },
      "note": "Dicaj mengikut bilangan gigi. Skop PUA: crown/veneer per unit, termasuk temporary crown tetapi tidak termasuk bahan dan caj makmal.",
      "source": "Lampiran E item 17; P.U. (A) 363 Part 9"
    },
    {
      "id": "le18",
      "no": "18",
      "name": "Jambatan (setiap gigi tupang; tidak termasuk bahan dan makmal)",
      "en": "Bridge (per abutment tooth; excluding material and laboratory charges)",
      "category": "Prosthodontics",
      "unit": "gigi tupang",
      "citizen": {
        "class1": 100,
        "class2": 75,
        "class3": 0,
        "outpatient": 50
      },
      "foreign": {
        "pua": null,
        "lampiran": 50
      },
      "note": "Dicaj mengikut bilangan gigi tupang. PUA menggunakan unit abutment/pontic; tidak dipadankan kerana asas unit berbeza.",
      "source": "Lampiran E item 18"
    },
    {
      "id": "le19",
      "no": "19",
      "name": "Rawatan kanal akar (gigi anterior)",
      "en": "Root canal treatment (anterior tooth)",
      "category": "Endodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 75,
        "class2": 60,
        "class3": 0,
        "outpatient": 4
      },
      "foreign": {
        "pua": 150,
        "lampiran": 4
      },
      "note": "Dicaj mengikut bilangan gigi. Lampiran E item 26 menyatakan caj ekstirpasi perlu dikenakan dalam setiap rawatan kanal akar. P.U. (A) 363 also lists treatment of pulp removal (extirpasi pulp) separately at RM50; whether an additional fee is to be charged with its RCT tariff should follow the applicable KKM billing direction, not be assumed by this calculator.",
      "source": "Lampiran E item 19; P.U. (A) 363 Part 9"
    },
    {
      "id": "le20",
      "no": "20",
      "name": "Rawatan kanal akar (gigi posterior)",
      "en": "Root canal treatment (posterior tooth)",
      "category": "Endodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 150,
        "class2": 115,
        "class3": 0,
        "outpatient": 4
      },
      "foreign": {
        "pua": null,
        "lampiran": 4
      },
      "note": "Dicaj mengikut bilangan gigi. PUA membezakan premolar (RM200) dan molar (RM300), manakala Lampiran E hanya menyatakan posterior; tiada satu kadar PUA tunggal dipadankan.",
      "source": "Lampiran E item 20"
    },
    {
      "id": "le21",
      "no": "21",
      "name": "Pengapeksan (setiap gigi)",
      "en": "Apexification (per tooth)",
      "category": "Endodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 100,
        "class2": 75,
        "class3": 0,
        "outpatient": 4
      },
      "foreign": {
        "pua": 200,
        "lampiran": 4
      },
      "note": "Dicaj bagi setiap gigi.",
      "source": "Lampiran E item 21; P.U. (A) 363 Part 9"
    },
    {
      "id": "le22",
      "no": "22",
      "name": "Pemberhentian resorpsi gigi (setiap gigi)",
      "en": "Arrest of tooth resorption (per tooth)",
      "category": "Endodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 75,
        "class2": 60,
        "class3": 0,
        "outpatient": 40
      },
      "foreign": {
        "pua": 150,
        "lampiran": 40
      },
      "note": "Dicaj bagi setiap gigi.",
      "source": "Lampiran E item 22; P.U. (A) 363 Part 9"
    },
    {
      "id": "le23",
      "no": "23",
      "name": "Pulpotomi korona (setiap gigi kekal)",
      "en": "Coronal pulpotomy (permanent tooth)",
      "category": "Endodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 75,
        "class2": 60,
        "class3": 0,
        "outpatient": 4
      },
      "foreign": {
        "pua": null,
        "lampiran": 4
      },
      "note": "Dicaj bagi setiap gigi. PUA menggunakan istilah Cvek pulpotomi per permanent tooth. Lampiran E item 23 is coronal pulpotomy; P.U. (A) 363 lists Cvek pulpotomy. These are not assumed to be the same procedure, so no direct PUA match is assigned.",
      "source": "Lampiran E item 23; P.U. (A) 363 Part 9"
    },
    {
      "id": "le24",
      "no": "24",
      "name": "Pulpotomi (setiap gigi desidus)",
      "en": "Pulpotomy (per deciduous tooth)",
      "category": "Endodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 75,
        "class2": 60,
        "class3": 0,
        "outpatient": 4
      },
      "foreign": {
        "pua": 150,
        "lampiran": 4
      },
      "note": "Dicaj bagi setiap gigi.",
      "source": "Lampiran E item 24; P.U. (A) 363 Part 9"
    },
    {
      "id": "le25",
      "no": "25",
      "name": "Pulpektomi (setiap gigi desidus)",
      "en": "Pulpectomy (per deciduous tooth)",
      "category": "Endodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 100,
        "class2": 75,
        "class3": 0,
        "outpatient": 4
      },
      "foreign": {
        "pua": 200,
        "lampiran": 4
      },
      "note": "Dicaj bagi setiap gigi.",
      "source": "Lampiran E item 25; P.U. (A) 363 Part 9"
    },
    {
      "id": "le26",
      "no": "26",
      "name": "Ekstirpasi pulpa (setiap gigi)",
      "en": "Pulp extirpation (per tooth)",
      "category": "Endodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 25,
        "class2": 20,
        "class3": 0,
        "outpatient": 4
      },
      "foreign": {
        "pua": 50,
        "lampiran": 4
      },
      "note": "Dicaj bagi setiap gigi. Lampiran E menyatakan caj ekstirpasi perlu dikenakan dalam setiap rawatan kanal akar.",
      "source": "Lampiran E item 26; P.U. (A) 363 Part 9"
    },
    {
      "id": "le27",
      "no": "27",
      "name": "Pelunturan gigi (eksternal) (setiap rahang)",
      "en": "Tooth bleaching (external) (per arch)",
      "category": "Cosmetic",
      "unit": "arkus",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 500
      },
      "foreign": {
        "pua": 500,
        "lampiran": 500
      },
      "note": "Untuk gigi vital. Arkus atas dan bawah dicaj secara berasingan.",
      "source": "Lampiran E item 27; P.U. (A) 363 Part 9"
    },
    {
      "id": "le28",
      "no": "28",
      "name": "Pelunturan gigi (internal) (setiap gigi)",
      "en": "Tooth bleaching (internal) (per tooth)",
      "category": "Cosmetic",
      "unit": "gigi",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 50
      },
      "foreign": {
        "pua": 50,
        "lampiran": 50
      },
      "note": "Untuk gigi yang telah menjalani rawatan akar; dicaj bagi setiap gigi.",
      "source": "Lampiran E item 28; P.U. (A) 363 Part 9"
    },
    {
      "id": "le29",
      "no": "29",
      "name": "Mikrolelasan (setiap gigi)",
      "en": "Microabrasion (per tooth)",
      "category": "Cosmetic",
      "unit": "gigi",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 50
      },
      "foreign": {
        "pua": 50,
        "lampiran": 50
      },
      "note": "Rawatan untuk menghilangkan stain seperti fluorosis; dicaj bagi setiap gigi.",
      "source": "Lampiran E item 29; P.U. (A) 363 Part 9"
    },
    {
      "id": "le30",
      "no": "30",
      "name": "Penyahpekaan (setiap arkus)",
      "en": "Desensitisation (per arch)",
      "category": "Preventive",
      "unit": "arkus",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 20
      },
      "foreign": {
        "pua": null,
        "lampiran": 20
      },
      "note": "Dicaj pada setiap arkus. PUA menyatakan desensitisation per tooth; unit berbeza.",
      "source": "Lampiran E item 30"
    },
    {
      "id": "le31",
      "no": "31",
      "name": "Pembentukan gigi palsu penuh (setiap rahang; tidak termasuk logam)",
      "en": "Full denture construction (per jaw; excluding metal)",
      "category": "Prosthodontics",
      "unit": "rahang",
      "citizen": {
        "class1": 225,
        "class2": 170,
        "class3": 25,
        "outpatient": 50
      },
      "foreign": {
        "pua": 900,
        "lampiran": 50
      },
      "note": "Dicaj pada setiap rahang; rahang atas dan bawah dicaj secara berasingan. PUA menyatakan full acrylic denture per jaw termasuk bahan, maka skop caj tidak serupa sepenuhnya. PUA fee includes materials; Lampiran E wording excludes metal. Compare scope before choosing a tariff.",
      "source": "Lampiran E item 31; P.U. (A) 363 Part 9"
    },
    {
      "id": "le32",
      "no": "32",
      "name": "Pembentukan gigi palsu sebahagian (setiap rahang; tidak termasuk logam)",
      "en": "Partial denture construction (per jaw; excluding metal)",
      "category": "Prosthodontics",
      "unit": "rahang",
      "citizen": {
        "class1": 100,
        "class2": 75,
        "class3": 5,
        "outpatient": 10
      },
      "foreign": {
        "pua": null,
        "lampiran": 10
      },
      "note": "Dicaj RM10 bagi tapak akrilik dan RM2 bagi setiap gigi akrilik; rahang atas dan bawah dicaj berasingan; tiada caj maksimum bagi gigi palsu separa. PUA menggunakan struktur first tooth, maximum dan additional tooth yang berlainan.",
      "source": "Lampiran E item 32"
    },
    {
      "id": "le33",
      "no": "33",
      "name": "Penambahan setiap gigi akrilik",
      "en": "Addition of each acrylic tooth",
      "category": "Prosthodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 15,
        "class2": 10,
        "class3": 1,
        "outpatient": 2
      },
      "foreign": {
        "pua": null,
        "lampiran": 2
      },
      "note": "Dicaj bagi setiap gigi akrilik yang ditambah. PUA mempunyai kadar additional tooth dalam konteks partial denture, tetapi asas caj tidak cukup sepadan untuk dipadankan.",
      "source": "Lampiran E item 33"
    },
    {
      "id": "le34",
      "no": "34",
      "name": "Pembaikan dentur tanpa mengganti plat landas",
      "en": "Denture repair without changing the base plate",
      "category": "Prosthodontics",
      "unit": "pembaikan",
      "citizen": {
        "class1": 35,
        "class2": 30,
        "class3": 1,
        "outpatient": 2
      },
      "foreign": {
        "pua": 70,
        "lampiran": 2
      },
      "note": "Dicaj pada setiap pembaikan. Denture adjustment (trimming flanges) selepas isu dentur tidak dikenakan caj. PUA menyenaraikan repair of denture plate.",
      "source": "Lampiran E item 34; P.U. (A) 363 Part 9"
    },
    {
      "id": "le35",
      "no": "35",
      "name": "Pembaikan dentur (penambahan setiap gigi akrilik)",
      "en": "Denture repair (addition of each acrylic tooth)",
      "category": "Prosthodontics",
      "unit": "gigi",
      "citizen": {
        "class1": 15,
        "class2": 10,
        "class3": 1,
        "outpatient": 2
      },
      "foreign": {
        "pua": 20,
        "lampiran": 2
      },
      "note": "Dicaj bagi setiap gigi akrilik yang ditambah; caj pembaikan dentur item 34 juga perlu dikenakan.",
      "source": "Lampiran E item 35; P.U. (A) 363 Part 9"
    },
    {
      "id": "le36",
      "no": "36",
      "name": "Lapikan semula / landasan semula (setiap dentur)",
      "en": "Relining / rebasing (per denture)",
      "category": "Prosthodontics",
      "unit": "dentur",
      "citizen": {
        "class1": 60,
        "class2": 45,
        "class3": 0,
        "outpatient": 30
      },
      "foreign": {
        "pua": 120,
        "lampiran": 30
      },
      "note": "Dicaj pada setiap dentur.",
      "source": "Lampiran E item 36; P.U. (A) 363 Part 9"
    },
    {
      "id": "le37",
      "no": "37",
      "name": "Impresi bagi model kerja (setiap set)",
      "en": "Impression for working model (per set)",
      "category": "Prosthodontics",
      "unit": "set",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 40
      },
      "foreign": {
        "pua": null,
        "lampiran": 40
      },
      "note": "Untuk impresi menggunakan bahan Polyether dan silicone. Berbeza daripada impresi study model; diambil selepas penyediaan gigi bagi rawatan korona, jambatan dan implan. Satu set meliputi arkus atas dan bawah. PUA menyatakan per arch (upper/lower), jadi unit berbeza.",
      "source": "Lampiran E item 37; P.U. (A) 363 Part 9"
    },
    {
      "id": "le38",
      "no": "38",
      "name": "Splin lembut",
      "en": "Soft splint",
      "category": "Other",
      "unit": "unit",
      "citizen": {
        "class1": 25,
        "class2": 20,
        "class3": 0,
        "outpatient": 15
      },
      "foreign": {
        "pua": 50,
        "lampiran": 15
      },
      "note": "Diperbuat daripada bahan thermoplastic menggunakan mesin thermoforming; dicaj bagi setiap unit.",
      "source": "Lampiran E item 38; P.U. (A) 363 Part 9"
    },
    {
      "id": "le39",
      "no": "39",
      "name": "Splin keras",
      "en": "Hard splint",
      "category": "Other",
      "unit": "unit",
      "citizen": {
        "class1": 100,
        "class2": 75,
        "class3": 0,
        "outpatient": 50
      },
      "foreign": {
        "pua": 200,
        "lampiran": 50
      },
      "note": "Michigan splint daripada akrilik; digunakan bagi kes full mouth reconstruction, bruxism dan masalah TMJ; dicaj bagi setiap unit.",
      "source": "Lampiran E item 39; P.U. (A) 363 Part 9"
    },
    {
      "id": "le40",
      "no": "40",
      "name": "Splin lain",
      "en": "Other splint",
      "category": "Other",
      "unit": "unit",
      "citizen": {
        "class1": 25,
        "class2": 20,
        "class3": 0,
        "outpatient": 10
      },
      "foreign": {
        "pua": 50,
        "lampiran": 10
      },
      "note": "Contoh: surgical stent.",
      "source": "Lampiran E item 40; P.U. (A) 363 Part 9"
    },
    {
      "id": "le41",
      "no": "41",
      "name": "Aplians atau obturator kecil",
      "en": "Dental appliance or obturator (small)",
      "category": "Prosthodontics",
      "unit": "unit",
      "citizen": {
        "class1": 115,
        "class2": 30,
        "class3": 15,
        "outpatient": 15
      },
      "foreign": {
        "pua": null,
        "lampiran": 15
      },
      "note": "Kategori saiz kecil dalam Lampiran E.",
      "source": "Lampiran E item 41"
    },
    {
      "id": "le42",
      "no": "42",
      "name": "Aplians atau obturator sederhana",
      "en": "Dental appliance or obturator (medium)",
      "category": "Prosthodontics",
      "unit": "unit",
      "citizen": {
        "class1": 150,
        "class2": 40,
        "class3": 20,
        "outpatient": 20
      },
      "foreign": {
        "pua": null,
        "lampiran": 20
      },
      "note": "Kategori saiz sederhana dalam Lampiran E.",
      "source": "Lampiran E item 42"
    },
    {
      "id": "le43",
      "no": "43",
      "name": "Aplians atau obturator besar",
      "en": "Dental appliance or obturator (large)",
      "category": "Prosthodontics",
      "unit": "unit",
      "citizen": {
        "class1": 190,
        "class2": 50,
        "class3": 25,
        "outpatient": 25
      },
      "foreign": {
        "pua": null,
        "lampiran": 25
      },
      "note": "Kategori saiz besar dalam Lampiran E.",
      "source": "Lampiran E item 43"
    },
    {
      "id": "le44",
      "no": "44",
      "name": "Aplians tetap (setiap arkus)",
      "en": "Fixed appliance (per arch)",
      "category": "Orthodontics",
      "unit": "arkus",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 500
      },
      "foreign": {
        "pua": null,
        "lampiran": 500
      },
      "note": "Caj impresi termasuk dalam pakej. Cabutan ortodontik dibayar berasingan kecuali pesakit dengan GL. Rahang atas dan bawah dicaj berasingan. PUA mempunyai pakej rawatan fixed appliance single arch/both arches, tetapi struktur pakej tidak setara dengan kadar Lampiran E.",
      "source": "Lampiran E item 44"
    },
    {
      "id": "le45",
      "no": "45",
      "name": "Aplians sebahagian tetap (setiap arkus)",
      "en": "Partial fixed appliance (per arch)",
      "category": "Orthodontics",
      "unit": "arkus",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 200
      },
      "foreign": {
        "pua": null,
        "lampiran": 200
      },
      "note": "Boleh melibatkan beberapa gigi yang difikirkan perlu tetapi tidak melebihi 8 gigi pada satu arkus.",
      "source": "Lampiran E item 45"
    },
    {
      "id": "le46",
      "no": "46",
      "name": "Aplians boleh tanggal (pasif) (setiap arkus)",
      "en": "Removable appliance (passive) (per arch)",
      "category": "Orthodontics",
      "unit": "arkus",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 100
      },
      "foreign": {
        "pua": null,
        "lampiran": 100
      },
      "note": "Tiada komponen aktif; contoh alat pemegang/retainer termasuk bite plane. PUA menyenaraikan replacement, bukan pembentukan asal.",
      "source": "Lampiran E item 46"
    },
    {
      "id": "le47",
      "no": "47",
      "name": "Aplians boleh tanggal (aktif) (setiap arkus)",
      "en": "Removable appliance (active) (per arch)",
      "category": "Orthodontics",
      "unit": "arkus",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 200
      },
      "foreign": {
        "pua": null,
        "lampiran": 200
      },
      "note": "Melibatkan komponen aktif seperti Z-spring, T-spring, screws dan labial bow. PUA menyenaraikan replacement, bukan pembentukan asal.",
      "source": "Lampiran E item 47"
    },
    {
      "id": "le48",
      "no": "48",
      "name": "Aplians fungsi tetap",
      "en": "Fixed functional appliance",
      "category": "Orthodontics",
      "unit": "unit",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 350
      },
      "foreign": {
        "pua": null,
        "lampiran": 350
      },
      "note": "Aplians fungsi yang dilekat tetap pada gigi dan memerlukan komponen dibeli daripada pembekal (contoh Herbst, Jasper Jumper, Advance-Sync, Forsus). Caj merangkumi aplians dan rawatan. Khidmat makmal luar ditanggung pesakit.",
      "source": "Lampiran E item 48"
    },
    {
      "id": "le49",
      "no": "49",
      "name": "Aplians fungsi boleh tanggal",
      "en": "Removable functional appliance",
      "category": "Orthodontics",
      "unit": "unit",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 200
      },
      "foreign": {
        "pua": null,
        "lampiran": 200
      },
      "note": "Contoh Twin Block, Bionator dan Medium Opening Activator.",
      "source": "Lampiran E item 49"
    },
    {
      "id": "le50",
      "no": "50",
      "name": "Penggantian komponen aplians tetap (setiap komponen)",
      "en": "Fixed appliance components replacement (per component)",
      "category": "Orthodontics",
      "unit": "komponen",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 10
      },
      "foreign": {
        "pua": null,
        "lampiran": 10
      },
      "note": "Penggantian akibat kerosakan atau kehilangan; termasuk bracket, band, archwire, buccal tubes dan button. Komponen TAD tidak termasuk dan perlu dibeli pesakit.",
      "source": "Lampiran E item 50"
    },
    {
      "id": "le51",
      "no": "51",
      "name": "Pembaikan komponen aplians boleh tanggal",
      "en": "Repair of removable appliance component",
      "category": "Orthodontics",
      "unit": "pembaikan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 10
      },
      "foreign": {
        "pua": null,
        "lampiran": 10
      },
      "note": "Pembaikan komponen alat boleh tanggal seperti dawai, akrilik dan skru; mungkin memerlukan impresi baharu.",
      "source": "Lampiran E item 51"
    },
    {
      "id": "le52",
      "no": "52",
      "name": "Pembaikan aplians patah (semua jenis aplians boleh tanggal / obturator)",
      "en": "Repair of broken appliance (all removable appliances / obturator)",
      "category": "Orthodontics",
      "unit": "pembaikan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 10
      },
      "foreign": {
        "pua": null,
        "lampiran": 10
      },
      "note": "Pembaikan yang memerlukan pengambilan impresi baharu.",
      "source": "Lampiran E item 52"
    },
    {
      "id": "le53",
      "no": "53",
      "name": "Pembaikan aplians fungsi boleh tanggal",
      "en": "Removable functional appliance repair",
      "category": "Orthodontics",
      "unit": "pembaikan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 50
      },
      "foreign": {
        "pua": null,
        "lampiran": 50
      },
      "note": "Pembaikan komponen dawai, akrilik dan skru. Advancement/activation tidak perlu dicaj.",
      "source": "Lampiran E item 53"
    },
    {
      "id": "le54",
      "no": "54",
      "name": "Auksiliari ortodontik",
      "en": "Orthodontic auxiliary",
      "category": "Orthodontics",
      "unit": "rawatan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 75
      },
      "foreign": {
        "pua": null,
        "lampiran": 75
      },
      "note": "Aksesori/attachment seperti NiTi coil, open/close spring, TAD spring, crimpable hooks, bite turbo dan surgical hooks. Caj sekali dalam rawatan; caj semula jika komponen diganti akibat hilang/rosak.",
      "source": "Lampiran E item 54"
    },
    {
      "id": "le55",
      "no": "55",
      "name": "Arkus transpalatal",
      "en": "Transpalatal arch",
      "category": "Orthodontics",
      "unit": "unit",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 100
      },
      "foreign": {
        "pua": 250,
        "lampiran": 100
      },
      "note": "Untuk kes kompleks yang memerlukan anchorage tambahan di rahang atas, termasuk Nance Palatal Arch. PUA menyenaraikan palatal/lingual accessory arch.",
      "source": "Lampiran E item 55; P.U. (A) 363 Part 9"
    },
    {
      "id": "le56",
      "no": "56",
      "name": "Arkus lingual",
      "en": "Lingual arch",
      "category": "Orthodontics",
      "unit": "unit",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 100
      },
      "foreign": {
        "pua": 250,
        "lampiran": 100
      },
      "note": "Untuk kes kompleks yang memerlukan anchorage tambahan di rahang bawah. PUA menyenaraikan palatal/lingual accessory arch.",
      "source": "Lampiran E item 56; P.U. (A) 363 Part 9"
    },
    {
      "id": "le57",
      "no": "57",
      "name": "Arkus transpalatal (setiap pembaikan)",
      "en": "Transpalatal arch (each repair)",
      "category": "Orthodontics",
      "unit": "pembaikan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 50
      },
      "foreign": {
        "pua": null,
        "lampiran": 50
      },
      "note": "Pembaikan alat patah serta penyimenannya; proses pembaikan memerlukan kerja makmal. PUA menyenaraikan fixed connector appliance repair.",
      "source": "Lampiran E item 57; P.U. (A) 363 Part 9"
    },
    {
      "id": "le58",
      "no": "58",
      "name": "Arkus lingual (setiap pembaikan)",
      "en": "Lingual arch (each repair)",
      "category": "Orthodontics",
      "unit": "pembaikan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 50
      },
      "foreign": {
        "pua": null,
        "lampiran": 50
      },
      "note": "Pembaikan alat patah serta penyimenannya; proses pembaikan memerlukan kerja makmal. PUA menyenaraikan fixed connector appliance repair.",
      "source": "Lampiran E item 58; P.U. (A) 363 Part 9"
    },
    {
      "id": "le59",
      "no": "59",
      "name": "Arkus transpalatal (setiap penyimenan semula)",
      "en": "Transpalatal arch (each re-cementation)",
      "category": "Orthodontics",
      "unit": "penyimenan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 50
      },
      "foreign": {
        "pua": 100,
        "lampiran": 50
      },
      "note": "Penyimenan alat baharu untuk menggantikan alat longgar. Penyimenan semula aplians yang longgar tidak perlu dicaj; caj dikenakan bagi pembuatan semula apabila alat tidak berfungsi.",
      "source": "Lampiran E item 59; P.U. (A) 363 Part 9"
    },
    {
      "id": "le60",
      "no": "60",
      "name": "Arkus lingual (setiap penyimenan semula)",
      "en": "Lingual arch (each re-cementation)",
      "category": "Orthodontics",
      "unit": "penyimenan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 50
      },
      "foreign": {
        "pua": 100,
        "lampiran": 50
      },
      "note": "Penyimenan alat baharu untuk menggantikan alat longgar. Penyimenan semula aplians yang longgar tidak perlu dicaj; caj dikenakan bagi pembuatan semula apabila alat tidak berfungsi.",
      "source": "Lampiran E item 60; P.U. (A) 363 Part 9"
    },
    {
      "id": "le61",
      "no": "61",
      "name": "Penyenggara ruang boleh tanggal (setiap arkus)",
      "en": "Removable space maintainer (per arch)",
      "category": "Orthodontics",
      "unit": "arkus",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 100
      },
      "foreign": {
        "pua": 400,
        "lampiran": 100
      },
      "note": "Aplians boleh tanggal untuk menyelenggara ruang bagi pertumbuhan gigi kekal.",
      "source": "Lampiran E item 61; P.U. (A) 363 Part 9"
    },
    {
      "id": "le62",
      "no": "62",
      "name": "Retainer tetap (setiap arkus)",
      "en": "Fixed retainer (per arch)",
      "category": "Orthodontics",
      "unit": "arkus",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 100
      },
      "foreign": {
        "pua": 300,
        "lampiran": 100
      },
      "note": "Retainer yang dipasang tetap pada gigi setelah selesai rawatan aplians tetap.",
      "source": "Lampiran E item 62; P.U. (A) 363 Part 9"
    },
    {
      "id": "le63",
      "no": "63",
      "name": "Retainer Essix",
      "en": "Essix retainer",
      "category": "Orthodontics",
      "unit": "unit",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 100
      },
      "foreign": {
        "pua": 300,
        "lampiran": 100
      },
      "note": "Retainer daripada bahan thermoforming untuk setiap arkus seperti Erkodent. PUA tidak menyatakan unit arkus dalam entri Essix; kadar dipaparkan sebagai rujukan sahaja. PUA entry does not specify a per-arch unit; confirm the intended billing unit locally.",
      "source": "Lampiran E item 63; P.U. (A) 363 Part 9"
    },
    {
      "id": "le64",
      "no": "64",
      "name": "Retainer tetap (pembaikan setiap gigi)",
      "en": "Fixed retainer (repair per tooth)",
      "category": "Orthodontics",
      "unit": "gigi",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 50
      },
      "foreign": {
        "pua": null,
        "lampiran": 50
      },
      "note": "Pembaikan retainer tetap; caj tidak bergantung kepada bilangan gigi. PUA menyatakan repair per tooth. Lampiran E item 64 states that the repair charge does not depend on the number of teeth; P.U. (A) 363 lists fixed retainer repair per tooth. The charging basis differs, so no direct PUA match is assigned.",
      "source": "Lampiran E item 64; P.U. (A) 363 Part 9"
    },
    {
      "id": "le65",
      "no": "65",
      "name": "Retainer tetap (nyahlekat setiap arkus)",
      "en": "Fixed retainer (debond per arch)",
      "category": "Orthodontics",
      "unit": "arkus",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 100
      },
      "foreign": {
        "pua": 200,
        "lampiran": 100
      },
      "note": "Nyahlekat dawai retainer bagi setiap arkus; termasuk penskaleran dan profilaksis. PUA menyenaraikan fixed retainer removal per arch.",
      "source": "Lampiran E item 65; P.U. (A) 363 Part 9"
    },
    {
      "id": "le66",
      "no": "66",
      "name": "Peralatan pengangkoran sementara (setiap alat)",
      "en": "Temporary anchorage devices (per device)",
      "category": "Orthodontics",
      "unit": "alat",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 150
      },
      "foreign": {
        "pua": null,
        "lampiran": 150
      },
      "note": "Termasuk pemasangan mini screw, mini implant, plat mini dan peralatan untuk memasangnya. Caj setiap alat; komponen yang dibekalkan klinik tetapi dibeli daripada pembekal ditanggung pesakit. PUA menyenaraikan placement of traction device (on plant) per device.",
      "source": "Lampiran E item 66; P.U. (A) 363 Part 9"
    },
    {
      "id": "le67",
      "no": "67",
      "name": "Rantai emas untuk gigi terimpak",
      "en": "Gold chain for impacted tooth",
      "category": "Orthodontics",
      "unit": "rawatan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 400
      },
      "foreign": {
        "pua": null,
        "lampiran": 400
      },
      "note": "Caj rawatan termasuk pemasangan, nyahlekat dan surgeri. Rantai biocompatible digunakan untuk menarik gigi terimpak teruk; komponen yang dibeli daripada pembekal ditanggung pesakit. PUA menyenaraikan placement of traction chain - impacted tooth. Lampiran E item 67 covers gold-chain treatment including placement, debonding and surgery, with supplier component costs borne by the patient. P.U. (A) 363 lists placement of traction chain for an impacted tooth; the scope is not confirmed as equivalent.",
      "source": "Lampiran E item 67; P.U. (A) 363 Part 9"
    },
    {
      "id": "le68",
      "no": "68",
      "name": "Rantai traksi untuk pergerakan gigi minor (setiap gigi)",
      "en": "Traction chain for minor tooth movement (per tooth)",
      "category": "Orthodontics",
      "unit": "gigi",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 50
      },
      "foreign": {
        "pua": null,
        "lampiran": 50
      },
      "note": "Proses menarik gigi terimpak/tersasar ke dalam arkus; caj sekali sepanjang rawatan. Contoh power thread, elastomeric power chain, NiTi wire dan elastic. PUA menyenaraikan activation of traction chain for minor tooth movement per tooth. Lampiran E item 68 charges once throughout treatment. P.U. (A) 363 lists activation of traction chain per tooth. The charging basis differs, so no direct PUA match is assigned.",
      "source": "Lampiran E item 68; P.U. (A) 363 Part 9"
    },
    {
      "id": "le69",
      "no": "69",
      "name": "Rawatan pengembang palatal",
      "en": "Palatal expander treatment",
      "category": "Orthodontics",
      "unit": "rawatan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 100
      },
      "foreign": {
        "pua": 400,
        "lampiran": 100
      },
      "note": "Penggunaan Quadhelix, RME dan alat pengembangan palatal lain; caj sekali sepanjang rawatan; pembaikan tidak boleh dicaj.",
      "source": "Lampiran E item 69; P.U. (A) 363 Part 9"
    },
    {
      "id": "le70",
      "no": "70",
      "name": "Rawatan alat kepala",
      "en": "Headgear treatment",
      "category": "Orthodontics",
      "unit": "rawatan",
      "citizen": {
        "class1": null,
        "class2": null,
        "class3": null,
        "outpatient": 100
      },
      "foreign": {
        "pua": 400,
        "lampiran": 100
      },
      "note": "Untuk kes kompleks yang memerlukan anchorage tambahan extraoral (contoh headgear, reverse headgear dan facemask). Caj sekali sepanjang rawatan; komponen yang perlu dibeli daripada pembekal ditanggung pesakit.",
      "source": "Lampiran E item 70; P.U. (A) 363 Part 9"
    }
  ]
};
