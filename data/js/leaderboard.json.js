(window.__FARER_DATA=window.__FARER_DATA||{})["leaderboard.json"]={
 "updated": "2026-12-17",
 "n_cases_per_lang": 60,
 "n_cases_total": 300,
 "case_sets": {
  "300": "The 300 evaluation cases (60 per language) on which every model, open-weight and frontier, was run; the primary leaderboard.",
  "h32": "The 32 test cases that native speakers solved with the agents' question and search tool; open-weight runs are those of the full test split on these cases, frontier runs a separate run on them.",
  "full": "The full test split (1,237 cases, 244-250 per language), open-weight models only; the 'all' rows reproduce the paper's Table 1."
 },
 "measures": [
  {
   "key": "sound",
   "label": "Sound",
   "ability": "grounding",
   "description": "Share of runs whose answer names the murderer and cites at least one decisive record.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "strict_sound",
   "label": "Strict Sound",
   "ability": "overall",
   "description": "Share of runs that name the murderer, cite a proving record under each of means, motive and opportunity, cite no record outside the case's own evidence, and whose cited records alone lead the same model to the murderer again.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "accuracy",
   "label": "Accuracy",
   "ability": "overall",
   "description": "Share of runs whose answer names the murderer.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "decisive_retrieved",
   "label": "Decisive record retrieved",
   "ability": "grounding",
   "description": "Share of runs whose searches return at least one decisive record.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "first_decisive_search_median",
   "label": "First decisive search (median)",
   "ability": "grounding",
   "description": "Median index of the search that first returns a decisive record, over runs that find one.",
   "higher_is_better": false,
   "unit": "count"
  },
  {
   "key": "strict_given_sound",
   "label": "Strict / Sound",
   "ability": "integration",
   "description": "Share of Sound answers that are also Strict Sound.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "strict_lenient",
   "label": "Strict Sound, lenient",
   "ability": "integration",
   "description": "Murderer named and a proving record cited under each element, allowing records outside the case (but no record of the decoy pair) and without the re-judge.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "pivot_retrieved",
   "label": "Pivot record retrieved",
   "ability": "verifying",
   "description": "Share of runs whose searches return at least one record of the pivot pair.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "corroborating_given_one",
   "label": "Corroborating record, given one",
   "ability": "verifying",
   "description": "Of the runs that hold one record of the pivot pair, the share whose searches also retrieve the corroborating record.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "sound_both_pivots",
   "label": "Sound, both pivots cited",
   "ability": "verifying",
   "description": "Of the Sound runs, the share whose cited (for humans: marked) records include both records of the pivot pair.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "rarest_followup",
   "label": "Rarest word queried, given one",
   "ability": "verifying",
   "description": "Of the runs that hold a pivot record, the share that later query one of the five rarest words of the first pivot record returned.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "clearing_retrieved",
   "label": "Clearing record retrieved",
   "ability": "revising",
   "description": "Share of runs whose searches return the clearing record of the decoy pair.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "neglect",
   "label": "Clearing-record neglect",
   "ability": "revising",
   "description": "Of the runs retrieving both decoy records, the share that still accuse the innocent suspect.",
   "higher_is_better": false,
   "unit": "percent"
  },
  {
   "key": "keeps_first",
   "label": "Keeps first",
   "ability": "revising",
   "description": "Of the runs whose first query naming a suspect names the innocent one, the share that accuse that suspect.",
   "higher_is_better": false,
   "unit": "percent"
  },
  {
   "key": "both_suspects_queried",
   "label": "Both suspects queried",
   "ability": "revising",
   "description": "Of the runs whose queries name a suspect, the share whose queries name both suspects.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "gives_answer",
   "label": "Gives an answer",
   "ability": "stopping",
   "description": "Share of runs that end with an answer naming a suspect.",
   "higher_is_better": true,
   "unit": "percent"
  },
  {
   "key": "reaches_answer_request",
   "label": "Reaches the answer request",
   "ability": "stopping",
   "description": "Share of runs still searching at step 50, after which an answer is requested (agents only).",
   "higher_is_better": false,
   "unit": "percent"
  },
  {
   "key": "searches_median",
   "label": "Searches (median)",
   "ability": "stopping",
   "description": "Median number of search queries per run.",
   "higher_is_better": null,
   "unit": "count"
  }
 ],
 "rows": [
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 75.0,
    "strict_sound": 48.3,
    "accuracy": 88.3,
    "decisive_retrieved": 85.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 64.4,
    "strict_lenient": 48.3,
    "pivot_retrieved": 51.7,
    "corroborating_given_one": 38.7,
    "sound_both_pivots": 17.8,
    "rarest_followup": 45.2,
    "clearing_retrieved": 18.3,
    "neglect": 12.5,
    "keeps_first": 37.5,
    "both_suspects_queried": 61.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     62.8,
     84.2
    ],
    "strict_sound": [
     36.2,
     60.7
    ],
    "accuracy": [
     77.8,
     94.2
    ],
    "decisive_retrieved": [
     73.9,
     91.9
    ],
    "strict_given_sound": [
     49.8,
     76.8
    ],
    "strict_lenient": [
     36.2,
     60.7
    ],
    "pivot_retrieved": [
     39.3,
     63.8
    ],
    "corroborating_given_one": [
     23.7,
     56.2
    ],
    "sound_both_pivots": [
     9.3,
     31.3
    ],
    "rarest_followup": [
     29.2,
     62.2
    ],
    "clearing_retrieved": [
     10.6,
     29.9
    ],
    "neglect": [
     2.2,
     47.1
    ],
    "keeps_first": [
     18.5,
     61.4
    ],
    "both_suspects_queried": [
     48.3,
     72.4
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 51,
    "strict_given_sound": 45,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 31,
    "sound_both_pivots": 45,
    "rarest_followup": 31,
    "clearing_retrieved": 60,
    "neglect": 8,
    "keeps_first": 16,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 68.3,
    "strict_sound": 45.0,
    "accuracy": 83.3,
    "decisive_retrieved": 90.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 65.9,
    "strict_lenient": 50.0,
    "pivot_retrieved": 63.3,
    "corroborating_given_one": 44.7,
    "sound_both_pivots": 26.8,
    "rarest_followup": 36.8,
    "clearing_retrieved": 28.3,
    "neglect": 30.8,
    "keeps_first": 26.7,
    "both_suspects_queried": 78.3,
    "gives_answer": 98.3,
    "reaches_answer_request": 0.0,
    "searches_median": 11.5
   },
   "ci": {
    "sound": [
     55.8,
     78.7
    ],
    "strict_sound": [
     33.1,
     57.5
    ],
    "accuracy": [
     72.0,
     90.7
    ],
    "decisive_retrieved": [
     79.9,
     95.3
    ],
    "strict_given_sound": [
     50.5,
     78.4
    ],
    "strict_lenient": [
     37.7,
     62.3
    ],
    "pivot_retrieved": [
     50.7,
     74.4
    ],
    "corroborating_given_one": [
     30.1,
     60.3
    ],
    "sound_both_pivots": [
     15.7,
     41.9
    ],
    "rarest_followup": [
     23.4,
     52.7
    ],
    "clearing_retrieved": [
     18.5,
     40.8
    ],
    "neglect": [
     12.7,
     57.6
    ],
    "keeps_first": [
     10.9,
     52.0
    ],
    "both_suspects_queried": [
     66.4,
     86.9
    ],
    "gives_answer": [
     91.1,
     99.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 54,
    "strict_given_sound": 41,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 38,
    "sound_both_pivots": 41,
    "rarest_followup": 38,
    "clearing_retrieved": 60,
    "neglect": 13,
    "keeps_first": 15,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 58.3,
    "strict_sound": 40.0,
    "accuracy": 76.7,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 68.6,
    "strict_lenient": 43.3,
    "pivot_retrieved": 45.0,
    "corroborating_given_one": 25.9,
    "sound_both_pivots": 11.4,
    "rarest_followup": 14.8,
    "clearing_retrieved": 13.3,
    "neglect": 33.3,
    "keeps_first": 43.8,
    "both_suspects_queried": 50.0,
    "gives_answer": 95.0,
    "reaches_answer_request": 0.0,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     45.7,
     69.9
    ],
    "strict_sound": [
     28.6,
     52.6
    ],
    "accuracy": [
     64.6,
     85.6
    ],
    "decisive_retrieved": [
     62.8,
     84.2
    ],
    "strict_given_sound": [
     52.0,
     81.4
    ],
    "strict_lenient": [
     31.6,
     55.9
    ],
    "pivot_retrieved": [
     33.1,
     57.5
    ],
    "corroborating_given_one": [
     13.2,
     44.7
    ],
    "sound_both_pivots": [
     4.5,
     26.0
    ],
    "rarest_followup": [
     5.9,
     32.5
    ],
    "clearing_retrieved": [
     6.9,
     24.2
    ],
    "neglect": [
     9.7,
     70.0
    ],
    "keeps_first": [
     23.1,
     66.8
    ],
    "both_suspects_queried": [
     37.5,
     62.5
    ],
    "gives_answer": [
     86.3,
     98.3
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 45,
    "strict_given_sound": 35,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 27,
    "sound_both_pivots": 35,
    "rarest_followup": 27,
    "clearing_retrieved": 60,
    "neglect": 6,
    "keeps_first": 16,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 55.0,
    "strict_sound": 20.0,
    "accuracy": 75.0,
    "decisive_retrieved": 81.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 36.4,
    "strict_lenient": 20.0,
    "pivot_retrieved": 61.7,
    "corroborating_given_one": 45.9,
    "sound_both_pivots": 30.3,
    "rarest_followup": 13.5,
    "clearing_retrieved": 28.3,
    "neglect": 25.0,
    "keeps_first": 35.3,
    "both_suspects_queried": 50.9,
    "gives_answer": 91.7,
    "reaches_answer_request": 6.7,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     42.5,
     66.9
    ],
    "strict_sound": [
     11.8,
     31.8
    ],
    "accuracy": [
     62.8,
     84.2
    ],
    "decisive_retrieved": [
     70.1,
     89.4
    ],
    "strict_given_sound": [
     22.2,
     53.4
    ],
    "strict_lenient": [
     11.8,
     31.8
    ],
    "pivot_retrieved": [
     49.0,
     72.9
    ],
    "corroborating_given_one": [
     31.0,
     61.6
    ],
    "sound_both_pivots": [
     17.4,
     47.3
    ],
    "rarest_followup": [
     5.9,
     28.0
    ],
    "clearing_retrieved": [
     18.5,
     40.8
    ],
    "neglect": [
     8.9,
     53.2
    ],
    "keeps_first": [
     17.3,
     58.7
    ],
    "both_suspects_queried": [
     38.1,
     63.6
    ],
    "gives_answer": [
     81.9,
     96.4
    ],
    "reaches_answer_request": [
     2.6,
     15.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 49,
    "strict_given_sound": 33,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 37,
    "sound_both_pivots": 33,
    "rarest_followup": 37,
    "clearing_retrieved": 60,
    "neglect": 12,
    "keeps_first": 17,
    "both_suspects_queried": 55,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 81.7,
    "strict_sound": 61.7,
    "accuracy": 88.3,
    "decisive_retrieved": 95.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 75.5,
    "strict_lenient": 70.0,
    "pivot_retrieved": 41.7,
    "corroborating_given_one": 16.0,
    "sound_both_pivots": 2.0,
    "rarest_followup": 12.0,
    "clearing_retrieved": 15.0,
    "neglect": 25.0,
    "keeps_first": 24.0,
    "both_suspects_queried": 96.7,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 6
   },
   "ci": {
    "sound": [
     70.1,
     89.4
    ],
    "strict_sound": [
     49.0,
     72.9
    ],
    "accuracy": [
     77.8,
     94.2
    ],
    "decisive_retrieved": [
     86.3,
     98.3
    ],
    "strict_given_sound": [
     61.9,
     85.4
    ],
    "strict_lenient": [
     57.5,
     80.1
    ],
    "pivot_retrieved": [
     30.1,
     54.3
    ],
    "corroborating_given_one": [
     6.4,
     34.7
    ],
    "sound_both_pivots": [
     0.4,
     10.7
    ],
    "rarest_followup": [
     4.2,
     30.0
    ],
    "clearing_retrieved": [
     8.1,
     26.1
    ],
    "neglect": [
     4.6,
     69.9
    ],
    "keeps_first": [
     11.5,
     43.4
    ],
    "both_suspects_queried": [
     88.6,
     99.1
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 57,
    "strict_given_sound": 49,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 25,
    "sound_both_pivots": 49,
    "rarest_followup": 25,
    "clearing_retrieved": 60,
    "neglect": 4,
    "keeps_first": 25,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 67.7,
    "strict_sound": 43.0,
    "accuracy": 82.3,
    "decisive_retrieved": 85.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 63.5,
    "strict_lenient": 46.3,
    "pivot_retrieved": 52.7,
    "corroborating_given_one": 36.1,
    "sound_both_pivots": 16.7,
    "rarest_followup": 25.3,
    "clearing_retrieved": 20.7,
    "neglect": 25.6,
    "keeps_first": 32.6,
    "both_suspects_queried": 67.8,
    "gives_answer": 97.0,
    "reaches_answer_request": 1.3,
    "searches_median": 9
   },
   "ci": {
    "sound": [
     62.2,
     72.7
    ],
    "strict_sound": [
     37.5,
     48.7
    ],
    "accuracy": [
     77.6,
     86.2
    ],
    "decisive_retrieved": [
     80.9,
     88.9
    ],
    "strict_given_sound": [
     56.7,
     69.9
    ],
    "strict_lenient": [
     40.8,
     52.0
    ],
    "pivot_retrieved": [
     47.0,
     58.2
    ],
    "corroborating_given_one": [
     29.0,
     43.8
    ],
    "sound_both_pivots": [
     12.2,
     22.5
    ],
    "rarest_followup": [
     19.2,
     32.6
    ],
    "clearing_retrieved": [
     16.5,
     25.6
    ],
    "neglect": [
     14.9,
     40.2
    ],
    "keeps_first": [
     23.7,
     42.9
    ],
    "both_suspects_queried": [
     62.2,
     72.9
    ],
    "gives_answer": [
     94.4,
     98.4
    ],
    "reaches_answer_request": [
     0.5,
     3.4
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 256,
    "strict_given_sound": 203,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 158,
    "sound_both_pivots": 203,
    "rarest_followup": 158,
    "clearing_retrieved": 300,
    "neglect": 43,
    "keeps_first": 89,
    "both_suspects_queried": 292,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 63.3,
    "strict_sound": 38.3,
    "accuracy": 76.7,
    "decisive_retrieved": 86.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 60.5,
    "strict_lenient": 50.0,
    "pivot_retrieved": 60.0,
    "corroborating_given_one": 38.9,
    "sound_both_pivots": 13.2,
    "rarest_followup": 22.2,
    "clearing_retrieved": 13.3,
    "neglect": 42.9,
    "keeps_first": 35.0,
    "both_suspects_queried": 57.6,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 13
   },
   "ci": {
    "sound": [
     50.7,
     74.4
    ],
    "strict_sound": [
     27.1,
     51.0
    ],
    "accuracy": [
     64.6,
     85.6
    ],
    "decisive_retrieved": [
     75.8,
     93.1
    ],
    "strict_given_sound": [
     44.7,
     74.4
    ],
    "strict_lenient": [
     37.7,
     62.3
    ],
    "pivot_retrieved": [
     47.4,
     71.4
    ],
    "corroborating_given_one": [
     24.8,
     55.1
    ],
    "sound_both_pivots": [
     5.8,
     27.3
    ],
    "rarest_followup": [
     11.7,
     38.1
    ],
    "clearing_retrieved": [
     6.9,
     24.2
    ],
    "neglect": [
     15.8,
     75.0
    ],
    "keeps_first": [
     18.1,
     56.7
    ],
    "both_suspects_queried": [
     44.9,
     69.4
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 52,
    "strict_given_sound": 38,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 36,
    "sound_both_pivots": 38,
    "rarest_followup": 36,
    "clearing_retrieved": 60,
    "neglect": 7,
    "keeps_first": 20,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 70.0,
    "strict_sound": 45.0,
    "accuracy": 80.0,
    "decisive_retrieved": 91.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 64.3,
    "strict_lenient": 48.3,
    "pivot_retrieved": 65.0,
    "corroborating_given_one": 59.0,
    "sound_both_pivots": 31.0,
    "rarest_followup": 41.0,
    "clearing_retrieved": 40.0,
    "neglect": 26.3,
    "keeps_first": 50.0,
    "both_suspects_queried": 78.3,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 22.5
   },
   "ci": {
    "sound": [
     57.5,
     80.1
    ],
    "strict_sound": [
     33.1,
     57.5
    ],
    "accuracy": [
     68.2,
     88.2
    ],
    "decisive_retrieved": [
     81.9,
     96.4
    ],
    "strict_given_sound": [
     49.2,
     77.0
    ],
    "strict_lenient": [
     36.2,
     60.7
    ],
    "pivot_retrieved": [
     52.4,
     75.8
    ],
    "corroborating_given_one": [
     43.4,
     72.9
    ],
    "sound_both_pivots": [
     19.1,
     46.0
    ],
    "rarest_followup": [
     27.1,
     56.6
    ],
    "clearing_retrieved": [
     28.6,
     52.6
    ],
    "neglect": [
     11.8,
     48.8
    ],
    "keeps_first": [
     28.0,
     72.0
    ],
    "both_suspects_queried": [
     66.4,
     86.9
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 55,
    "strict_given_sound": 42,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 39,
    "sound_both_pivots": 42,
    "rarest_followup": 39,
    "clearing_retrieved": 60,
    "neglect": 19,
    "keeps_first": 16,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 60.0,
    "strict_sound": 31.7,
    "accuracy": 73.3,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 52.8,
    "strict_lenient": 35.0,
    "pivot_retrieved": 48.3,
    "corroborating_given_one": 31.0,
    "sound_both_pivots": 13.9,
    "rarest_followup": 24.1,
    "clearing_retrieved": 18.3,
    "neglect": 40.0,
    "keeps_first": 64.7,
    "both_suspects_queried": 47.5,
    "gives_answer": 98.3,
    "reaches_answer_request": 0.0,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     47.4,
     71.4
    ],
    "strict_sound": [
     21.3,
     44.2
    ],
    "accuracy": [
     61.0,
     82.9
    ],
    "decisive_retrieved": [
     62.8,
     84.2
    ],
    "strict_given_sound": [
     37.0,
     68.0
    ],
    "strict_lenient": [
     24.2,
     47.6
    ],
    "pivot_retrieved": [
     36.2,
     60.7
    ],
    "corroborating_given_one": [
     17.3,
     49.2
    ],
    "sound_both_pivots": [
     6.1,
     28.7
    ],
    "rarest_followup": [
     12.2,
     42.1
    ],
    "clearing_retrieved": [
     10.6,
     29.9
    ],
    "neglect": [
     16.8,
     68.7
    ],
    "keeps_first": [
     41.3,
     82.7
    ],
    "both_suspects_queried": [
     35.3,
     60.0
    ],
    "gives_answer": [
     91.1,
     99.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 45,
    "strict_given_sound": 36,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 29,
    "sound_both_pivots": 36,
    "rarest_followup": 29,
    "clearing_retrieved": 60,
    "neglect": 10,
    "keeps_first": 17,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 46.7,
    "strict_sound": 15.0,
    "accuracy": 70.0,
    "decisive_retrieved": 70.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 32.1,
    "strict_lenient": 18.3,
    "pivot_retrieved": 43.3,
    "corroborating_given_one": 42.3,
    "sound_both_pivots": 35.7,
    "rarest_followup": 11.5,
    "clearing_retrieved": 21.7,
    "neglect": 9.1,
    "keeps_first": 32.0,
    "both_suspects_queried": 57.1,
    "gives_answer": 91.7,
    "reaches_answer_request": 0.0,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     34.6,
     59.1
    ],
    "strict_sound": [
     8.1,
     26.1
    ],
    "accuracy": [
     57.5,
     80.1
    ],
    "decisive_retrieved": [
     57.5,
     80.1
    ],
    "strict_given_sound": [
     17.9,
     50.7
    ],
    "strict_lenient": [
     10.6,
     29.9
    ],
    "pivot_retrieved": [
     31.6,
     55.9
    ],
    "corroborating_given_one": [
     25.5,
     61.1
    ],
    "sound_both_pivots": [
     20.7,
     54.2
    ],
    "rarest_followup": [
     4.0,
     29.0
    ],
    "clearing_retrieved": [
     13.1,
     33.6
    ],
    "neglect": [
     1.6,
     37.7
    ],
    "keeps_first": [
     17.2,
     51.6
    ],
    "both_suspects_queried": [
     44.1,
     69.2
    ],
    "gives_answer": [
     81.9,
     96.4
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 42,
    "strict_given_sound": 28,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 26,
    "sound_both_pivots": 28,
    "rarest_followup": 26,
    "clearing_retrieved": 60,
    "neglect": 11,
    "keeps_first": 25,
    "both_suspects_queried": 56,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 65.0,
    "strict_sound": 41.7,
    "accuracy": 76.7,
    "decisive_retrieved": 78.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 64.1,
    "strict_lenient": 43.3,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 15.0,
    "sound_both_pivots": 5.1,
    "rarest_followup": 5.0,
    "clearing_retrieved": 10.0,
    "neglect": 0.0,
    "keeps_first": 41.2,
    "both_suspects_queried": 91.4,
    "gives_answer": 93.3,
    "reaches_answer_request": 0.0,
    "searches_median": 3
   },
   "ci": {
    "sound": [
     52.4,
     75.8
    ],
    "strict_sound": [
     30.1,
     54.3
    ],
    "accuracy": [
     64.6,
     85.6
    ],
    "decisive_retrieved": [
     66.4,
     86.9
    ],
    "strict_given_sound": [
     48.4,
     77.3
    ],
    "strict_lenient": [
     31.6,
     55.9
    ],
    "pivot_retrieved": [
     22.7,
     45.9
    ],
    "corroborating_given_one": [
     5.2,
     36.0
    ],
    "sound_both_pivots": [
     1.4,
     16.9
    ],
    "rarest_followup": [
     0.9,
     23.6
    ],
    "clearing_retrieved": [
     4.7,
     20.1
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     21.6,
     64.0
    ],
    "both_suspects_queried": [
     81.4,
     96.3
    ],
    "gives_answer": [
     84.1,
     97.4
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 47,
    "strict_given_sound": 39,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 20,
    "sound_both_pivots": 39,
    "rarest_followup": 20,
    "clearing_retrieved": 60,
    "neglect": 2,
    "keeps_first": 17,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 61.0,
    "strict_sound": 34.3,
    "accuracy": 75.3,
    "decisive_retrieved": 80.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 56.3,
    "strict_lenient": 39.0,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 40.0,
    "sound_both_pivots": 19.1,
    "rarest_followup": 23.3,
    "clearing_retrieved": 20.7,
    "neglect": 26.5,
    "keeps_first": 43.2,
    "both_suspects_queried": 66.4,
    "gives_answer": 96.7,
    "reaches_answer_request": 0.0,
    "searches_median": 12
   },
   "ci": {
    "sound": [
     55.4,
     66.3
    ],
    "strict_sound": [
     29.2,
     39.9
    ],
    "accuracy": [
     70.2,
     79.9
    ],
    "decisive_retrieved": [
     75.5,
     84.4
    ],
    "strict_given_sound": [
     49.0,
     63.3
    ],
    "strict_lenient": [
     33.7,
     44.6
    ],
    "pivot_retrieved": [
     44.4,
     55.6
    ],
    "corroborating_given_one": [
     32.5,
     48.0
    ],
    "sound_both_pivots": [
     14.1,
     25.4
    ],
    "rarest_followup": [
     17.3,
     30.7
    ],
    "clearing_retrieved": [
     16.5,
     25.6
    ],
    "neglect": [
     16.2,
     40.3
    ],
    "keeps_first": [
     33.7,
     53.2
    ],
    "both_suspects_queried": [
     60.8,
     71.6
    ],
    "gives_answer": [
     94.0,
     98.2
    ],
    "reaches_answer_request": [
     0.0,
     1.3
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 241,
    "strict_given_sound": 183,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 150,
    "sound_both_pivots": 183,
    "rarest_followup": 150,
    "clearing_retrieved": 300,
    "neglect": 49,
    "keeps_first": 95,
    "both_suspects_queried": 292,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 66.7,
    "strict_sound": 40.0,
    "accuracy": 80.0,
    "decisive_retrieved": 86.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 60.0,
    "strict_lenient": 41.7,
    "pivot_retrieved": 45.0,
    "corroborating_given_one": 29.6,
    "sound_both_pivots": 7.5,
    "rarest_followup": 29.6,
    "clearing_retrieved": 15.0,
    "neglect": 40.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 45.0,
    "gives_answer": 98.3,
    "reaches_answer_request": 0.0,
    "searches_median": 6
   },
   "ci": {
    "sound": [
     54.1,
     77.3
    ],
    "strict_sound": [
     28.6,
     52.6
    ],
    "accuracy": [
     68.2,
     88.2
    ],
    "decisive_retrieved": [
     75.8,
     93.1
    ],
    "strict_given_sound": [
     44.6,
     73.7
    ],
    "strict_lenient": [
     30.1,
     54.3
    ],
    "pivot_retrieved": [
     33.1,
     57.5
    ],
    "corroborating_given_one": [
     15.9,
     48.5
    ],
    "sound_both_pivots": [
     2.6,
     19.9
    ],
    "rarest_followup": [
     15.9,
     48.5
    ],
    "clearing_retrieved": [
     8.1,
     26.1
    ],
    "neglect": [
     11.8,
     76.9
    ],
    "keeps_first": [
     23.7,
     76.3
    ],
    "both_suspects_queried": [
     33.1,
     57.5
    ],
    "gives_answer": [
     91.1,
     99.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 52,
    "strict_given_sound": 40,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 27,
    "sound_both_pivots": 40,
    "rarest_followup": 27,
    "clearing_retrieved": 60,
    "neglect": 5,
    "keeps_first": 10,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 56.7,
    "strict_sound": 31.7,
    "accuracy": 70.0,
    "decisive_retrieved": 86.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 55.9,
    "strict_lenient": 33.3,
    "pivot_retrieved": 56.7,
    "corroborating_given_one": 35.3,
    "sound_both_pivots": 26.5,
    "rarest_followup": 14.7,
    "clearing_retrieved": 20.0,
    "neglect": 25.0,
    "keeps_first": 42.1,
    "both_suspects_queried": 63.3,
    "gives_answer": 86.7,
    "reaches_answer_request": 1.7,
    "searches_median": 12
   },
   "ci": {
    "sound": [
     44.1,
     68.4
    ],
    "strict_sound": [
     21.3,
     44.2
    ],
    "accuracy": [
     57.5,
     80.1
    ],
    "decisive_retrieved": [
     75.8,
     93.1
    ],
    "strict_given_sound": [
     39.5,
     71.1
    ],
    "strict_lenient": [
     22.7,
     45.9
    ],
    "pivot_retrieved": [
     44.1,
     68.4
    ],
    "corroborating_given_one": [
     21.5,
     52.1
    ],
    "sound_both_pivots": [
     14.6,
     43.1
    ],
    "rarest_followup": [
     6.4,
     30.1
    ],
    "clearing_retrieved": [
     11.8,
     31.8
    ],
    "neglect": [
     7.1,
     59.1
    ],
    "keeps_first": [
     23.1,
     63.7
    ],
    "both_suspects_queried": [
     50.7,
     74.4
    ],
    "gives_answer": [
     75.8,
     93.1
    ],
    "reaches_answer_request": [
     0.3,
     8.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 52,
    "strict_given_sound": 34,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 34,
    "sound_both_pivots": 34,
    "rarest_followup": 34,
    "clearing_retrieved": 60,
    "neglect": 8,
    "keeps_first": 19,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 56.7,
    "strict_sound": 35.0,
    "accuracy": 73.3,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 61.8,
    "strict_lenient": 40.0,
    "pivot_retrieved": 43.3,
    "corroborating_given_one": 30.8,
    "sound_both_pivots": 8.8,
    "rarest_followup": 26.9,
    "clearing_retrieved": 21.7,
    "neglect": 41.7,
    "keeps_first": 70.6,
    "both_suspects_queried": 36.8,
    "gives_answer": 96.7,
    "reaches_answer_request": 3.3,
    "searches_median": 20.5
   },
   "ci": {
    "sound": [
     44.1,
     68.4
    ],
    "strict_sound": [
     24.2,
     47.6
    ],
    "accuracy": [
     61.0,
     82.9
    ],
    "decisive_retrieved": [
     62.8,
     84.2
    ],
    "strict_given_sound": [
     45.0,
     76.1
    ],
    "strict_lenient": [
     28.6,
     52.6
    ],
    "pivot_retrieved": [
     31.6,
     55.9
    ],
    "corroborating_given_one": [
     16.5,
     50.0
    ],
    "sound_both_pivots": [
     3.0,
     23.0
    ],
    "rarest_followup": [
     13.7,
     46.1
    ],
    "clearing_retrieved": [
     13.1,
     33.6
    ],
    "neglect": [
     19.3,
     68.0
    ],
    "keeps_first": [
     46.9,
     86.7
    ],
    "both_suspects_queried": [
     25.5,
     49.8
    ],
    "gives_answer": [
     88.6,
     99.1
    ],
    "reaches_answer_request": [
     0.9,
     11.4
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 45,
    "strict_given_sound": 34,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 26,
    "sound_both_pivots": 34,
    "rarest_followup": 26,
    "clearing_retrieved": 60,
    "neglect": 12,
    "keeps_first": 17,
    "both_suspects_queried": 57,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 50.0,
    "strict_sound": 15.0,
    "accuracy": 75.0,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 30.0,
    "strict_lenient": 16.7,
    "pivot_retrieved": 45.0,
    "corroborating_given_one": 55.6,
    "sound_both_pivots": 33.3,
    "rarest_followup": 14.8,
    "clearing_retrieved": 26.7,
    "neglect": 7.7,
    "keeps_first": 21.7,
    "both_suspects_queried": 60.3,
    "gives_answer": 86.7,
    "reaches_answer_request": 0.0,
    "searches_median": 17
   },
   "ci": {
    "sound": [
     37.7,
     62.3
    ],
    "strict_sound": [
     8.1,
     26.1
    ],
    "accuracy": [
     62.8,
     84.2
    ],
    "decisive_retrieved": [
     62.8,
     84.2
    ],
    "strict_given_sound": [
     16.7,
     47.9
    ],
    "strict_lenient": [
     9.3,
     28.0
    ],
    "pivot_retrieved": [
     33.1,
     57.5
    ],
    "corroborating_given_one": [
     37.3,
     72.4
    ],
    "sound_both_pivots": [
     19.2,
     51.2
    ],
    "rarest_followup": [
     5.9,
     32.5
    ],
    "clearing_retrieved": [
     17.1,
     39.0
    ],
    "neglect": [
     1.4,
     33.3
    ],
    "keeps_first": [
     9.7,
     41.9
    ],
    "both_suspects_queried": [
     47.5,
     71.9
    ],
    "gives_answer": [
     75.8,
     93.1
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 45,
    "strict_given_sound": 30,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 27,
    "sound_both_pivots": 30,
    "rarest_followup": 27,
    "clearing_retrieved": 60,
    "neglect": 13,
    "keeps_first": 23,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 66.7,
    "strict_sound": 50.0,
    "accuracy": 71.7,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 75.0,
    "strict_lenient": 55.0,
    "pivot_retrieved": 35.0,
    "corroborating_given_one": 38.1,
    "sound_both_pivots": 10.0,
    "rarest_followup": 19.0,
    "clearing_retrieved": 18.3,
    "neglect": 28.6,
    "keeps_first": 47.6,
    "both_suspects_queried": 94.8,
    "gives_answer": 96.7,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     54.1,
     77.3
    ],
    "strict_sound": [
     37.7,
     62.3
    ],
    "accuracy": [
     59.2,
     81.5
    ],
    "decisive_retrieved": [
     68.2,
     88.2
    ],
    "strict_given_sound": [
     59.8,
     85.8
    ],
    "strict_lenient": [
     42.5,
     66.9
    ],
    "pivot_retrieved": [
     24.2,
     47.6
    ],
    "corroborating_given_one": [
     20.8,
     59.1
    ],
    "sound_both_pivots": [
     4.0,
     23.1
    ],
    "rarest_followup": [
     7.7,
     40.0
    ],
    "clearing_retrieved": [
     10.6,
     29.9
    ],
    "neglect": [
     8.2,
     64.1
    ],
    "keeps_first": [
     28.3,
     67.6
    ],
    "both_suspects_queried": [
     85.9,
     98.2
    ],
    "gives_answer": [
     88.6,
     99.1
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 48,
    "strict_given_sound": 40,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 21,
    "sound_both_pivots": 40,
    "rarest_followup": 21,
    "clearing_retrieved": 60,
    "neglect": 7,
    "keeps_first": 21,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 59.3,
    "strict_sound": 34.3,
    "accuracy": 74.0,
    "decisive_retrieved": 80.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 57.9,
    "strict_lenient": 37.3,
    "pivot_retrieved": 45.0,
    "corroborating_given_one": 37.8,
    "sound_both_pivots": 16.3,
    "rarest_followup": 20.7,
    "clearing_retrieved": 20.3,
    "neglect": 26.7,
    "keeps_first": 44.4,
    "both_suspects_queried": 60.1,
    "gives_answer": 93.0,
    "reaches_answer_request": 1.0,
    "searches_median": 12.5
   },
   "ci": {
    "sound": [
     53.7,
     64.7
    ],
    "strict_sound": [
     29.2,
     39.9
    ],
    "accuracy": [
     68.8,
     78.6
    ],
    "decisive_retrieved": [
     75.8,
     84.7
    ],
    "strict_given_sound": [
     50.5,
     64.9
    ],
    "strict_lenient": [
     32.1,
     42.9
    ],
    "pivot_retrieved": [
     39.5,
     50.7
    ],
    "corroborating_given_one": [
     30.0,
     46.2
    ],
    "sound_both_pivots": [
     11.6,
     22.4
    ],
    "rarest_followup": [
     14.8,
     28.3
    ],
    "clearing_retrieved": [
     16.2,
     25.2
    ],
    "neglect": [
     16.0,
     41.0
    ],
    "keeps_first": [
     34.6,
     54.7
    ],
    "both_suspects_queried": [
     54.4,
     65.5
    ],
    "gives_answer": [
     89.5,
     95.4
    ],
    "reaches_answer_request": [
     0.3,
     2.9
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 242,
    "strict_given_sound": 178,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 135,
    "sound_both_pivots": 178,
    "rarest_followup": 135,
    "clearing_retrieved": 300,
    "neglect": 45,
    "keeps_first": 90,
    "both_suspects_queried": 293,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 60.0,
    "strict_sound": 31.7,
    "accuracy": 73.3,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 52.8,
    "strict_lenient": 38.3,
    "pivot_retrieved": 35.0,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 11.1,
    "rarest_followup": 23.8,
    "clearing_retrieved": 10.0,
    "neglect": 25.0,
    "keeps_first": 55.0,
    "both_suspects_queried": 22.0,
    "gives_answer": 98.3,
    "reaches_answer_request": 0.0,
    "searches_median": 6
   },
   "ci": {
    "sound": [
     47.4,
     71.4
    ],
    "strict_sound": [
     21.3,
     44.2
    ],
    "accuracy": [
     61.0,
     82.9
    ],
    "decisive_retrieved": [
     68.2,
     88.2
    ],
    "strict_given_sound": [
     37.0,
     68.0
    ],
    "strict_lenient": [
     27.1,
     51.0
    ],
    "pivot_retrieved": [
     24.2,
     47.6
    ],
    "corroborating_given_one": [
     17.2,
     54.6
    ],
    "sound_both_pivots": [
     4.4,
     25.3
    ],
    "rarest_followup": [
     10.6,
     45.1
    ],
    "clearing_retrieved": [
     4.7,
     20.1
    ],
    "neglect": [
     4.6,
     69.9
    ],
    "keeps_first": [
     34.2,
     74.2
    ],
    "both_suspects_queried": [
     13.4,
     34.1
    ],
    "gives_answer": [
     91.1,
     99.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 48,
    "strict_given_sound": 36,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 21,
    "sound_both_pivots": 36,
    "rarest_followup": 21,
    "clearing_retrieved": 60,
    "neglect": 4,
    "keeps_first": 20,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 55.0,
    "strict_sound": 31.7,
    "accuracy": 71.7,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 57.6,
    "strict_lenient": 35.0,
    "pivot_retrieved": 48.3,
    "corroborating_given_one": 44.8,
    "sound_both_pivots": 15.2,
    "rarest_followup": 13.8,
    "clearing_retrieved": 21.7,
    "neglect": 66.7,
    "keeps_first": 60.0,
    "both_suspects_queried": 54.4,
    "gives_answer": 98.3,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     42.5,
     66.9
    ],
    "strict_sound": [
     21.3,
     44.2
    ],
    "accuracy": [
     59.2,
     81.5
    ],
    "decisive_retrieved": [
     68.2,
     88.2
    ],
    "strict_given_sound": [
     40.8,
     72.8
    ],
    "strict_lenient": [
     24.2,
     47.6
    ],
    "pivot_retrieved": [
     36.2,
     60.7
    ],
    "corroborating_given_one": [
     28.4,
     62.5
    ],
    "sound_both_pivots": [
     6.7,
     30.9
    ],
    "rarest_followup": [
     5.5,
     30.6
    ],
    "clearing_retrieved": [
     13.1,
     33.6
    ],
    "neglect": [
     35.4,
     87.9
    ],
    "keeps_first": [
     38.7,
     78.1
    ],
    "both_suspects_queried": [
     41.6,
     66.6
    ],
    "gives_answer": [
     91.1,
     99.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 48,
    "strict_given_sound": 33,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 29,
    "sound_both_pivots": 33,
    "rarest_followup": 29,
    "clearing_retrieved": 60,
    "neglect": 9,
    "keeps_first": 20,
    "both_suspects_queried": 57,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 63.3,
    "strict_sound": 40.0,
    "accuracy": 68.3,
    "decisive_retrieved": 76.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 63.2,
    "strict_lenient": 45.0,
    "pivot_retrieved": 45.0,
    "corroborating_given_one": 11.1,
    "sound_both_pivots": 0.0,
    "rarest_followup": 3.7,
    "clearing_retrieved": 6.7,
    "neglect": 50.0,
    "keeps_first": 68.4,
    "both_suspects_queried": 18.6,
    "gives_answer": 98.3,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     50.7,
     74.4
    ],
    "strict_sound": [
     28.6,
     52.6
    ],
    "accuracy": [
     55.8,
     78.7
    ],
    "decisive_retrieved": [
     64.6,
     85.6
    ],
    "strict_given_sound": [
     47.3,
     76.6
    ],
    "strict_lenient": [
     33.1,
     57.5
    ],
    "pivot_retrieved": [
     33.1,
     57.5
    ],
    "corroborating_given_one": [
     3.9,
     28.1
    ],
    "sound_both_pivots": [
     0.0,
     9.2
    ],
    "rarest_followup": [
     0.7,
     18.3
    ],
    "clearing_retrieved": [
     2.6,
     15.9
    ],
    "neglect": [
     9.5,
     90.5
    ],
    "keeps_first": [
     46.0,
     84.6
    ],
    "both_suspects_queried": [
     10.7,
     30.4
    ],
    "gives_answer": [
     91.1,
     99.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 46,
    "strict_given_sound": 38,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 27,
    "sound_both_pivots": 38,
    "rarest_followup": 27,
    "clearing_retrieved": 60,
    "neglect": 2,
    "keeps_first": 19,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 50.0,
    "strict_sound": 10.0,
    "accuracy": 68.3,
    "decisive_retrieved": 68.3,
    "first_decisive_search_median": 3,
    "strict_given_sound": 20.0,
    "strict_lenient": 15.0,
    "pivot_retrieved": 38.3,
    "corroborating_given_one": 47.8,
    "sound_both_pivots": 20.0,
    "rarest_followup": 17.4,
    "clearing_retrieved": 18.3,
    "neglect": 50.0,
    "keeps_first": 72.7,
    "both_suspects_queried": 23.2,
    "gives_answer": 95.0,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     37.7,
     62.3
    ],
    "strict_sound": [
     4.7,
     20.1
    ],
    "accuracy": [
     55.8,
     78.7
    ],
    "decisive_retrieved": [
     55.8,
     78.7
    ],
    "strict_given_sound": [
     9.5,
     37.3
    ],
    "strict_lenient": [
     8.1,
     26.1
    ],
    "pivot_retrieved": [
     27.1,
     51.0
    ],
    "corroborating_given_one": [
     29.2,
     67.0
    ],
    "sound_both_pivots": [
     9.5,
     37.3
    ],
    "rarest_followup": [
     7.0,
     37.1
    ],
    "clearing_retrieved": [
     10.6,
     29.9
    ],
    "neglect": [
     21.5,
     78.5
    ],
    "keeps_first": [
     51.8,
     86.8
    ],
    "both_suspects_queried": [
     14.1,
     35.8
    ],
    "gives_answer": [
     86.3,
     98.3
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 41,
    "strict_given_sound": 30,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 23,
    "sound_both_pivots": 30,
    "rarest_followup": 23,
    "clearing_retrieved": 60,
    "neglect": 8,
    "keeps_first": 22,
    "both_suspects_queried": 56,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 68.3,
    "strict_sound": 35.0,
    "accuracy": 78.3,
    "decisive_retrieved": 81.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 51.2,
    "strict_lenient": 43.3,
    "pivot_retrieved": 36.7,
    "corroborating_given_one": 31.8,
    "sound_both_pivots": 9.8,
    "rarest_followup": 13.6,
    "clearing_retrieved": 18.3,
    "neglect": 37.5,
    "keeps_first": 68.4,
    "both_suspects_queried": 91.7,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     55.8,
     78.7
    ],
    "strict_sound": [
     24.2,
     47.6
    ],
    "accuracy": [
     66.4,
     86.9
    ],
    "decisive_retrieved": [
     70.1,
     89.4
    ],
    "strict_given_sound": [
     36.5,
     65.7
    ],
    "strict_lenient": [
     31.6,
     55.9
    ],
    "pivot_retrieved": [
     25.6,
     49.3
    ],
    "corroborating_given_one": [
     16.4,
     52.7
    ],
    "sound_both_pivots": [
     3.9,
     22.5
    ],
    "rarest_followup": [
     4.7,
     33.3
    ],
    "clearing_retrieved": [
     10.6,
     29.9
    ],
    "neglect": [
     13.7,
     69.4
    ],
    "keeps_first": [
     46.0,
     84.6
    ],
    "both_suspects_queried": [
     81.9,
     96.4
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 49,
    "strict_given_sound": 41,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 22,
    "sound_both_pivots": 41,
    "rarest_followup": 22,
    "clearing_retrieved": 60,
    "neglect": 8,
    "keeps_first": 19,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 59.3,
    "strict_sound": 29.7,
    "accuracy": 72.0,
    "decisive_retrieved": 77.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 35.3,
    "pivot_retrieved": 40.7,
    "corroborating_given_one": 33.6,
    "sound_both_pivots": 10.7,
    "rarest_followup": 13.9,
    "clearing_retrieved": 15.0,
    "neglect": 48.4,
    "keeps_first": 65.0,
    "both_suspects_queried": 42.3,
    "gives_answer": 98.0,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     53.7,
     64.7
    ],
    "strict_sound": [
     24.8,
     35.1
    ],
    "accuracy": [
     66.7,
     76.8
    ],
    "decisive_retrieved": [
     72.3,
     81.7
    ],
    "strict_given_sound": [
     42.7,
     57.3
    ],
    "strict_lenient": [
     30.1,
     40.9
    ],
    "pivot_retrieved": [
     35.3,
     46.3
    ],
    "corroborating_given_one": [
     25.8,
     42.4
    ],
    "sound_both_pivots": [
     6.9,
     16.1
    ],
    "rarest_followup": [
     8.9,
     21.2
    ],
    "clearing_retrieved": [
     11.4,
     19.5
    ],
    "neglect": [
     32.0,
     65.2
    ],
    "keeps_first": [
     55.3,
     73.6
    ],
    "both_suspects_queried": [
     36.7,
     48.0
    ],
    "gives_answer": [
     95.7,
     99.1
    ],
    "reaches_answer_request": [
     0.0,
     1.3
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 232,
    "strict_given_sound": 178,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 122,
    "sound_both_pivots": 178,
    "rarest_followup": 122,
    "clearing_retrieved": 300,
    "neglect": 31,
    "keeps_first": 100,
    "both_suspects_queried": 291,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 61.7,
    "strict_sound": 50.0,
    "accuracy": 73.3,
    "decisive_retrieved": 86.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 81.1,
    "strict_lenient": 55.0,
    "pivot_retrieved": 60.0,
    "corroborating_given_one": 58.3,
    "sound_both_pivots": 27.0,
    "rarest_followup": 41.7,
    "clearing_retrieved": 35.0,
    "neglect": 6.3,
    "keeps_first": 19.2,
    "both_suspects_queried": 80.0,
    "gives_answer": 83.3,
    "reaches_answer_request": 93.3,
    "searches_median": 49
   },
   "ci": {
    "sound": [
     49.0,
     72.9
    ],
    "strict_sound": [
     37.7,
     62.3
    ],
    "accuracy": [
     61.0,
     82.9
    ],
    "decisive_retrieved": [
     75.8,
     93.1
    ],
    "strict_given_sound": [
     65.8,
     90.5
    ],
    "strict_lenient": [
     42.5,
     66.9
    ],
    "pivot_retrieved": [
     47.4,
     71.4
    ],
    "corroborating_given_one": [
     42.2,
     72.9
    ],
    "sound_both_pivots": [
     15.4,
     43.0
    ],
    "rarest_followup": [
     27.1,
     57.8
    ],
    "clearing_retrieved": [
     24.2,
     47.6
    ],
    "neglect": [
     1.1,
     28.3
    ],
    "keeps_first": [
     8.5,
     37.9
    ],
    "both_suspects_queried": [
     68.2,
     88.2
    ],
    "gives_answer": [
     72.0,
     90.7
    ],
    "reaches_answer_request": [
     84.1,
     97.4
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 52,
    "strict_given_sound": 37,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 36,
    "sound_both_pivots": 37,
    "rarest_followup": 36,
    "clearing_retrieved": 60,
    "neglect": 16,
    "keeps_first": 26,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 75.0,
    "strict_sound": 48.3,
    "accuracy": 80.0,
    "decisive_retrieved": 91.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 64.4,
    "strict_lenient": 65.0,
    "pivot_retrieved": 66.7,
    "corroborating_given_one": 57.5,
    "sound_both_pivots": 28.9,
    "rarest_followup": 47.5,
    "clearing_retrieved": 36.7,
    "neglect": 18.8,
    "keeps_first": 22.2,
    "both_suspects_queried": 76.7,
    "gives_answer": 90.0,
    "reaches_answer_request": 85.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     62.8,
     84.2
    ],
    "strict_sound": [
     36.2,
     60.7
    ],
    "accuracy": [
     68.2,
     88.2
    ],
    "decisive_retrieved": [
     81.9,
     96.4
    ],
    "strict_given_sound": [
     49.8,
     76.8
    ],
    "strict_lenient": [
     52.4,
     75.8
    ],
    "pivot_retrieved": [
     54.1,
     77.3
    ],
    "corroborating_given_one": [
     42.2,
     71.5
    ],
    "sound_both_pivots": [
     17.7,
     43.4
    ],
    "rarest_followup": [
     32.9,
     62.5
    ],
    "clearing_retrieved": [
     25.6,
     49.3
    ],
    "neglect": [
     6.6,
     43.0
    ],
    "keeps_first": [
     9.0,
     45.2
    ],
    "both_suspects_queried": [
     64.6,
     85.6
    ],
    "gives_answer": [
     79.9,
     95.3
    ],
    "reaches_answer_request": [
     73.9,
     91.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 55,
    "strict_given_sound": 45,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 40,
    "sound_both_pivots": 45,
    "rarest_followup": 40,
    "clearing_retrieved": 60,
    "neglect": 16,
    "keeps_first": 18,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 21.7,
    "strict_sound": 18.3,
    "accuracy": 23.3,
    "decisive_retrieved": 86.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 84.6,
    "strict_lenient": 20.0,
    "pivot_retrieved": 58.3,
    "corroborating_given_one": 45.7,
    "sound_both_pivots": 23.1,
    "rarest_followup": 37.1,
    "clearing_retrieved": 25.0,
    "neglect": 0.0,
    "keeps_first": 13.3,
    "both_suspects_queried": 59.3,
    "gives_answer": 26.7,
    "reaches_answer_request": 16.7,
    "searches_median": 40.5
   },
   "ci": {
    "sound": [
     13.1,
     33.6
    ],
    "strict_sound": [
     10.6,
     29.9
    ],
    "accuracy": [
     14.4,
     35.4
    ],
    "decisive_retrieved": [
     75.8,
     93.1
    ],
    "strict_given_sound": [
     57.8,
     95.7
    ],
    "strict_lenient": [
     11.8,
     31.8
    ],
    "pivot_retrieved": [
     45.7,
     69.9
    ],
    "corroborating_given_one": [
     30.5,
     61.8
    ],
    "sound_both_pivots": [
     8.2,
     50.3
    ],
    "rarest_followup": [
     23.2,
     53.7
    ],
    "clearing_retrieved": [
     15.8,
     37.2
    ],
    "neglect": [
     0.0,
     25.9
    ],
    "keeps_first": [
     3.7,
     37.9
    ],
    "both_suspects_queried": [
     46.6,
     70.9
    ],
    "gives_answer": [
     17.1,
     39.0
    ],
    "reaches_answer_request": [
     9.3,
     28.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 52,
    "strict_given_sound": 13,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 35,
    "sound_both_pivots": 13,
    "rarest_followup": 35,
    "clearing_retrieved": 60,
    "neglect": 11,
    "keeps_first": 15,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 60.0,
    "strict_sound": 21.7,
    "accuracy": 78.3,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 3,
    "strict_given_sound": 36.1,
    "strict_lenient": 25.0,
    "pivot_retrieved": 66.7,
    "corroborating_given_one": 47.5,
    "sound_both_pivots": 36.1,
    "rarest_followup": 22.5,
    "clearing_retrieved": 38.3,
    "neglect": 0.0,
    "keeps_first": 13.3,
    "both_suspects_queried": 54.7,
    "gives_answer": 81.7,
    "reaches_answer_request": 90.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     47.4,
     71.4
    ],
    "strict_sound": [
     13.1,
     33.6
    ],
    "accuracy": [
     66.4,
     86.9
    ],
    "decisive_retrieved": [
     72.0,
     90.7
    ],
    "strict_given_sound": [
     22.5,
     52.4
    ],
    "strict_lenient": [
     15.8,
     37.2
    ],
    "pivot_retrieved": [
     54.1,
     77.3
    ],
    "corroborating_given_one": [
     32.9,
     62.5
    ],
    "sound_both_pivots": [
     22.5,
     52.4
    ],
    "rarest_followup": [
     12.3,
     37.5
    ],
    "clearing_retrieved": [
     27.1,
     51.0
    ],
    "neglect": [
     -0.0,
     20.4
    ],
    "keeps_first": [
     3.7,
     37.9
    ],
    "both_suspects_queried": [
     41.5,
     67.3
    ],
    "gives_answer": [
     70.1,
     89.4
    ],
    "reaches_answer_request": [
     79.9,
     95.3
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 50,
    "strict_given_sound": 36,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 40,
    "sound_both_pivots": 36,
    "rarest_followup": 40,
    "clearing_retrieved": 60,
    "neglect": 15,
    "keeps_first": 15,
    "both_suspects_queried": 53,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 73.3,
    "strict_sound": 48.3,
    "accuracy": 76.7,
    "decisive_retrieved": 96.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 65.9,
    "strict_lenient": 70.0,
    "pivot_retrieved": 70.0,
    "corroborating_given_one": 54.8,
    "sound_both_pivots": 13.6,
    "rarest_followup": 31.0,
    "clearing_retrieved": 40.0,
    "neglect": 0.0,
    "keeps_first": 12.5,
    "both_suspects_queried": 93.3,
    "gives_answer": 88.3,
    "reaches_answer_request": 65.0,
    "searches_median": 49
   },
   "ci": {
    "sound": [
     61.0,
     82.9
    ],
    "strict_sound": [
     36.2,
     60.7
    ],
    "accuracy": [
     64.6,
     85.6
    ],
    "decisive_retrieved": [
     88.6,
     99.1
    ],
    "strict_given_sound": [
     51.1,
     78.1
    ],
    "strict_lenient": [
     57.5,
     80.1
    ],
    "pivot_retrieved": [
     57.5,
     80.1
    ],
    "corroborating_given_one": [
     39.9,
     68.8
    ],
    "sound_both_pivots": [
     6.4,
     26.7
    ],
    "rarest_followup": [
     19.1,
     46.0
    ],
    "clearing_retrieved": [
     28.6,
     52.6
    ],
    "neglect": [
     0.0,
     15.5
    ],
    "keeps_first": [
     3.5,
     36.0
    ],
    "both_suspects_queried": [
     84.1,
     97.4
    ],
    "gives_answer": [
     77.8,
     94.2
    ],
    "reaches_answer_request": [
     52.4,
     75.8
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 58,
    "strict_given_sound": 44,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 42,
    "sound_both_pivots": 44,
    "rarest_followup": 42,
    "clearing_retrieved": 60,
    "neglect": 21,
    "keeps_first": 16,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 58.3,
    "strict_sound": 37.3,
    "accuracy": 66.3,
    "decisive_retrieved": 89.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 64.0,
    "strict_lenient": 47.0,
    "pivot_retrieved": 64.3,
    "corroborating_given_one": 52.8,
    "sound_both_pivots": 25.7,
    "rarest_followup": 35.8,
    "clearing_retrieved": 35.0,
    "neglect": 5.1,
    "keeps_first": 16.7,
    "both_suspects_queried": 73.3,
    "gives_answer": 74.0,
    "reaches_answer_request": 70.0,
    "searches_median": 49
   },
   "ci": {
    "sound": [
     52.7,
     63.8
    ],
    "strict_sound": [
     32.1,
     42.9
    ],
    "accuracy": [
     60.8,
     71.4
    ],
    "decisive_retrieved": [
     85.0,
     92.1
    ],
    "strict_given_sound": [
     56.7,
     70.7
    ],
    "strict_lenient": [
     41.4,
     52.7
    ],
    "pivot_retrieved": [
     58.8,
     69.5
    ],
    "corroborating_given_one": [
     45.8,
     59.8
    ],
    "sound_both_pivots": [
     19.8,
     32.7
    ],
    "rarest_followup": [
     29.3,
     42.7
    ],
    "clearing_retrieved": [
     29.8,
     40.6
    ],
    "neglect": [
     2.0,
     12.3
    ],
    "keeps_first": [
     10.4,
     25.7
    ],
    "both_suspects_queried": [
     67.9,
     78.0
    ],
    "gives_answer": [
     68.8,
     78.6
    ],
    "reaches_answer_request": [
     64.6,
     74.9
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 267,
    "strict_given_sound": 175,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 193,
    "sound_both_pivots": 175,
    "rarest_followup": 193,
    "clearing_retrieved": 300,
    "neglect": 79,
    "keeps_first": 90,
    "both_suspects_queried": 292,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 55.0,
    "strict_sound": 28.3,
    "accuracy": 66.7,
    "decisive_retrieved": 90.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 51.5,
    "strict_lenient": 30.0,
    "pivot_retrieved": 65.0,
    "corroborating_given_one": 46.2,
    "sound_both_pivots": 12.1,
    "rarest_followup": 25.6,
    "clearing_retrieved": 25.0,
    "neglect": 27.3,
    "keeps_first": 47.8,
    "both_suspects_queried": 74.6,
    "gives_answer": 95.0,
    "reaches_answer_request": 78.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     42.5,
     66.9
    ],
    "strict_sound": [
     18.5,
     40.8
    ],
    "accuracy": [
     54.1,
     77.3
    ],
    "decisive_retrieved": [
     79.9,
     95.3
    ],
    "strict_given_sound": [
     35.2,
     67.5
    ],
    "strict_lenient": [
     19.9,
     42.5
    ],
    "pivot_retrieved": [
     52.4,
     75.8
    ],
    "corroborating_given_one": [
     31.6,
     61.4
    ],
    "sound_both_pivots": [
     4.8,
     27.3
    ],
    "rarest_followup": [
     14.6,
     41.1
    ],
    "clearing_retrieved": [
     15.8,
     37.2
    ],
    "neglect": [
     9.7,
     56.6
    ],
    "keeps_first": [
     29.2,
     67.0
    ],
    "both_suspects_queried": [
     62.2,
     83.9
    ],
    "gives_answer": [
     86.3,
     98.3
    ],
    "reaches_answer_request": [
     66.4,
     86.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 54,
    "strict_given_sound": 33,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 39,
    "sound_both_pivots": 33,
    "rarest_followup": 39,
    "clearing_retrieved": 60,
    "neglect": 11,
    "keeps_first": 23,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 58.3,
    "strict_sound": 28.3,
    "accuracy": 68.3,
    "decisive_retrieved": 88.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 48.6,
    "strict_lenient": 40.0,
    "pivot_retrieved": 70.0,
    "corroborating_given_one": 42.9,
    "sound_both_pivots": 28.6,
    "rarest_followup": 19.0,
    "clearing_retrieved": 35.0,
    "neglect": 50.0,
    "keeps_first": 52.9,
    "both_suspects_queried": 68.3,
    "gives_answer": 91.7,
    "reaches_answer_request": 98.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     45.7,
     69.9
    ],
    "strict_sound": [
     18.5,
     40.8
    ],
    "accuracy": [
     55.8,
     78.7
    ],
    "decisive_retrieved": [
     77.8,
     94.2
    ],
    "strict_given_sound": [
     33.0,
     64.4
    ],
    "strict_lenient": [
     28.6,
     52.6
    ],
    "pivot_retrieved": [
     57.5,
     80.1
    ],
    "corroborating_given_one": [
     29.1,
     57.8
    ],
    "sound_both_pivots": [
     16.3,
     45.1
    ],
    "rarest_followup": [
     10.0,
     33.3
    ],
    "clearing_retrieved": [
     24.2,
     47.6
    ],
    "neglect": [
     28.0,
     72.0
    ],
    "keeps_first": [
     31.0,
     73.8
    ],
    "both_suspects_queried": [
     55.8,
     78.7
    ],
    "gives_answer": [
     81.9,
     96.4
    ],
    "reaches_answer_request": [
     91.1,
     99.7
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 53,
    "strict_given_sound": 35,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 42,
    "sound_both_pivots": 35,
    "rarest_followup": 42,
    "clearing_retrieved": 60,
    "neglect": 16,
    "keeps_first": 17,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 70.0,
    "strict_sound": 48.3,
    "accuracy": 78.3,
    "decisive_retrieved": 93.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 69.0,
    "strict_lenient": 56.7,
    "pivot_retrieved": 68.3,
    "corroborating_given_one": 41.5,
    "sound_both_pivots": 9.5,
    "rarest_followup": 22.0,
    "clearing_retrieved": 30.0,
    "neglect": 46.7,
    "keeps_first": 30.8,
    "both_suspects_queried": 72.9,
    "gives_answer": 96.7,
    "reaches_answer_request": 96.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     57.5,
     80.1
    ],
    "strict_sound": [
     36.2,
     60.7
    ],
    "accuracy": [
     66.4,
     86.9
    ],
    "decisive_retrieved": [
     84.1,
     97.4
    ],
    "strict_given_sound": [
     54.0,
     80.9
    ],
    "strict_lenient": [
     44.1,
     68.4
    ],
    "pivot_retrieved": [
     55.8,
     78.7
    ],
    "corroborating_given_one": [
     27.8,
     56.6
    ],
    "sound_both_pivots": [
     3.8,
     22.1
    ],
    "rarest_followup": [
     12.0,
     36.7
    ],
    "clearing_retrieved": [
     19.9,
     42.5
    ],
    "neglect": [
     24.8,
     69.9
    ],
    "keeps_first": [
     12.7,
     57.6
    ],
    "both_suspects_queried": [
     60.4,
     82.6
    ],
    "gives_answer": [
     88.6,
     99.1
    ],
    "reaches_answer_request": [
     88.6,
     99.1
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 56,
    "strict_given_sound": 42,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 41,
    "sound_both_pivots": 42,
    "rarest_followup": 41,
    "clearing_retrieved": 60,
    "neglect": 15,
    "keeps_first": 13,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 40.0,
    "strict_sound": 11.7,
    "accuracy": 51.7,
    "decisive_retrieved": 78.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 29.2,
    "strict_lenient": 15.0,
    "pivot_retrieved": 58.3,
    "corroborating_given_one": 28.6,
    "sound_both_pivots": 12.5,
    "rarest_followup": 8.6,
    "clearing_retrieved": 31.7,
    "neglect": 54.5,
    "keeps_first": 30.4,
    "both_suspects_queried": 74.1,
    "gives_answer": 83.3,
    "reaches_answer_request": 88.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     28.6,
     52.6
    ],
    "strict_sound": [
     5.8,
     22.2
    ],
    "accuracy": [
     39.3,
     63.8
    ],
    "decisive_retrieved": [
     66.4,
     86.9
    ],
    "strict_given_sound": [
     14.9,
     49.2
    ],
    "strict_lenient": [
     8.1,
     26.1
    ],
    "pivot_retrieved": [
     45.7,
     69.9
    ],
    "corroborating_given_one": [
     16.3,
     45.1
    ],
    "sound_both_pivots": [
     4.3,
     31.0
    ],
    "rarest_followup": [
     3.0,
     22.4
    ],
    "clearing_retrieved": [
     21.3,
     44.2
    ],
    "neglect": [
     28.0,
     78.7
    ],
    "keeps_first": [
     15.6,
     50.9
    ],
    "both_suspects_queried": [
     61.6,
     83.7
    ],
    "gives_answer": [
     72.0,
     90.7
    ],
    "reaches_answer_request": [
     77.8,
     94.2
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 47,
    "strict_given_sound": 24,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 35,
    "sound_both_pivots": 24,
    "rarest_followup": 35,
    "clearing_retrieved": 60,
    "neglect": 11,
    "keeps_first": 23,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 65.0,
    "strict_sound": 46.7,
    "accuracy": 71.7,
    "decisive_retrieved": 95.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 71.8,
    "strict_lenient": 55.0,
    "pivot_retrieved": 55.0,
    "corroborating_given_one": 45.5,
    "sound_both_pivots": 5.1,
    "rarest_followup": 21.2,
    "clearing_retrieved": 23.3,
    "neglect": 44.4,
    "keeps_first": 46.7,
    "both_suspects_queried": 100.0,
    "gives_answer": 95.0,
    "reaches_answer_request": 63.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     52.4,
     75.8
    ],
    "strict_sound": [
     34.6,
     59.1
    ],
    "accuracy": [
     59.2,
     81.5
    ],
    "decisive_retrieved": [
     86.3,
     98.3
    ],
    "strict_given_sound": [
     56.2,
     83.5
    ],
    "strict_lenient": [
     42.5,
     66.9
    ],
    "pivot_retrieved": [
     42.5,
     66.9
    ],
    "corroborating_given_one": [
     29.8,
     62.0
    ],
    "sound_both_pivots": [
     1.4,
     16.9
    ],
    "rarest_followup": [
     10.7,
     37.8
    ],
    "clearing_retrieved": [
     14.4,
     35.4
    ],
    "neglect": [
     18.9,
     73.3
    ],
    "keeps_first": [
     24.8,
     69.9
    ],
    "both_suspects_queried": [
     94.0,
     100.0
    ],
    "gives_answer": [
     86.3,
     98.3
    ],
    "reaches_answer_request": [
     50.7,
     74.4
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 57,
    "strict_given_sound": 39,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 33,
    "sound_both_pivots": 39,
    "rarest_followup": 33,
    "clearing_retrieved": 60,
    "neglect": 9,
    "keeps_first": 15,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 57.7,
    "strict_sound": 32.7,
    "accuracy": 67.3,
    "decisive_retrieved": 89.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 56.6,
    "strict_lenient": 39.3,
    "pivot_retrieved": 63.3,
    "corroborating_given_one": 41.1,
    "sound_both_pivots": 13.3,
    "rarest_followup": 19.5,
    "clearing_retrieved": 29.0,
    "neglect": 45.2,
    "keeps_first": 41.8,
    "both_suspects_queried": 78.0,
    "gives_answer": 92.3,
    "reaches_answer_request": 85.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     52.0,
     63.1
    ],
    "strict_sound": [
     27.6,
     38.2
    ],
    "accuracy": [
     61.8,
     72.4
    ],
    "decisive_retrieved": [
     85.0,
     92.1
    ],
    "strict_given_sound": [
     49.2,
     63.8
    ],
    "strict_lenient": [
     34.0,
     45.0
    ],
    "pivot_retrieved": [
     57.7,
     68.6
    ],
    "corroborating_given_one": [
     34.3,
     48.2
    ],
    "sound_both_pivots": [
     9.0,
     19.2
    ],
    "rarest_followup": [
     14.5,
     25.7
    ],
    "clearing_retrieved": [
     24.2,
     34.4
    ],
    "neglect": [
     33.4,
     57.5
    ],
    "keeps_first": [
     32.2,
     52.0
    ],
    "both_suspects_queried": [
     73.0,
     82.4
    ],
    "gives_answer": [
     88.8,
     94.8
    ],
    "reaches_answer_request": [
     80.5,
     88.6
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 267,
    "strict_given_sound": 173,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 190,
    "sound_both_pivots": 173,
    "rarest_followup": 190,
    "clearing_retrieved": 300,
    "neglect": 62,
    "keeps_first": 91,
    "both_suspects_queried": 296,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 48.3,
    "strict_sound": 16.7,
    "accuracy": 65.0,
    "decisive_retrieved": 81.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 34.5,
    "strict_lenient": 23.3,
    "pivot_retrieved": 53.3,
    "corroborating_given_one": 40.6,
    "sound_both_pivots": 6.9,
    "rarest_followup": 15.6,
    "clearing_retrieved": 15.0,
    "neglect": 50.0,
    "keeps_first": 58.3,
    "both_suspects_queried": 70.7,
    "gives_answer": 95.0,
    "reaches_answer_request": 21.7,
    "searches_median": 11.5
   },
   "ci": {
    "sound": [
     36.2,
     60.7
    ],
    "strict_sound": [
     9.3,
     28.0
    ],
    "accuracy": [
     52.4,
     75.8
    ],
    "decisive_retrieved": [
     70.1,
     89.4
    ],
    "strict_given_sound": [
     19.9,
     52.7
    ],
    "strict_lenient": [
     14.4,
     35.4
    ],
    "pivot_retrieved": [
     40.9,
     65.4
    ],
    "corroborating_given_one": [
     25.5,
     57.7
    ],
    "sound_both_pivots": [
     1.9,
     22.0
    ],
    "rarest_followup": [
     6.9,
     31.8
    ],
    "clearing_retrieved": [
     8.1,
     26.1
    ],
    "neglect": [
     21.5,
     78.5
    ],
    "keeps_first": [
     38.8,
     75.5
    ],
    "both_suspects_queried": [
     58.0,
     80.8
    ],
    "gives_answer": [
     86.3,
     98.3
    ],
    "reaches_answer_request": [
     13.1,
     33.6
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 49,
    "strict_given_sound": 29,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 32,
    "sound_both_pivots": 29,
    "rarest_followup": 32,
    "clearing_retrieved": 60,
    "neglect": 8,
    "keeps_first": 24,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 45.0,
    "strict_sound": 30.0,
    "accuracy": 58.3,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 66.7,
    "strict_lenient": 30.0,
    "pivot_retrieved": 51.7,
    "corroborating_given_one": 51.6,
    "sound_both_pivots": 22.2,
    "rarest_followup": 29.0,
    "clearing_retrieved": 25.0,
    "neglect": 41.7,
    "keeps_first": 65.0,
    "both_suspects_queried": 63.6,
    "gives_answer": 86.7,
    "reaches_answer_request": 63.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     33.1,
     57.5
    ],
    "strict_sound": [
     19.9,
     42.5
    ],
    "accuracy": [
     45.7,
     69.9
    ],
    "decisive_retrieved": [
     72.0,
     90.7
    ],
    "strict_given_sound": [
     47.8,
     81.4
    ],
    "strict_lenient": [
     19.9,
     42.5
    ],
    "pivot_retrieved": [
     39.3,
     63.8
    ],
    "corroborating_given_one": [
     34.8,
     68.0
    ],
    "sound_both_pivots": [
     10.6,
     40.8
    ],
    "rarest_followup": [
     16.1,
     46.6
    ],
    "clearing_retrieved": [
     15.8,
     37.2
    ],
    "neglect": [
     19.3,
     68.0
    ],
    "keeps_first": [
     43.3,
     81.9
    ],
    "both_suspects_queried": [
     50.4,
     75.1
    ],
    "gives_answer": [
     75.8,
     93.1
    ],
    "reaches_answer_request": [
     50.7,
     74.4
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 50,
    "strict_given_sound": 27,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 31,
    "sound_both_pivots": 27,
    "rarest_followup": 31,
    "clearing_retrieved": 60,
    "neglect": 12,
    "keeps_first": 20,
    "both_suspects_queried": 55,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 56.7,
    "strict_sound": 35.0,
    "accuracy": 70.0,
    "decisive_retrieved": 81.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 61.8,
    "strict_lenient": 40.0,
    "pivot_retrieved": 56.7,
    "corroborating_given_one": 35.3,
    "sound_both_pivots": 11.8,
    "rarest_followup": 20.6,
    "clearing_retrieved": 20.0,
    "neglect": 30.0,
    "keeps_first": 55.6,
    "both_suspects_queried": 50.0,
    "gives_answer": 91.7,
    "reaches_answer_request": 25.0,
    "searches_median": 12.5
   },
   "ci": {
    "sound": [
     44.1,
     68.4
    ],
    "strict_sound": [
     24.2,
     47.6
    ],
    "accuracy": [
     57.5,
     80.1
    ],
    "decisive_retrieved": [
     70.1,
     89.4
    ],
    "strict_given_sound": [
     45.0,
     76.1
    ],
    "strict_lenient": [
     28.6,
     52.6
    ],
    "pivot_retrieved": [
     44.1,
     68.4
    ],
    "corroborating_given_one": [
     21.5,
     52.1
    ],
    "sound_both_pivots": [
     4.7,
     26.6
    ],
    "rarest_followup": [
     10.3,
     36.8
    ],
    "clearing_retrieved": [
     11.8,
     31.8
    ],
    "neglect": [
     10.8,
     60.3
    ],
    "keeps_first": [
     33.7,
     75.4
    ],
    "both_suspects_queried": [
     37.5,
     62.5
    ],
    "gives_answer": [
     81.9,
     96.4
    ],
    "reaches_answer_request": [
     15.8,
     37.2
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 49,
    "strict_given_sound": 34,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 34,
    "sound_both_pivots": 34,
    "rarest_followup": 34,
    "clearing_retrieved": 60,
    "neglect": 10,
    "keeps_first": 18,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 26.7,
    "strict_sound": 1.7,
    "accuracy": 55.0,
    "decisive_retrieved": 63.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 6.3,
    "strict_lenient": 6.7,
    "pivot_retrieved": 46.7,
    "corroborating_given_one": 21.4,
    "sound_both_pivots": 18.8,
    "rarest_followup": 10.7,
    "clearing_retrieved": 13.3,
    "neglect": 50.0,
    "keeps_first": 52.2,
    "both_suspects_queried": 31.4,
    "gives_answer": 75.0,
    "reaches_answer_request": 36.7,
    "searches_median": 12.5
   },
   "ci": {
    "sound": [
     17.1,
     39.0
    ],
    "strict_sound": [
     0.3,
     8.9
    ],
    "accuracy": [
     42.5,
     66.9
    ],
    "decisive_retrieved": [
     50.7,
     74.4
    ],
    "strict_given_sound": [
     1.1,
     28.3
    ],
    "strict_lenient": [
     2.6,
     15.9
    ],
    "pivot_retrieved": [
     34.6,
     59.1
    ],
    "corroborating_given_one": [
     10.2,
     39.5
    ],
    "sound_both_pivots": [
     6.6,
     43.0
    ],
    "rarest_followup": [
     3.7,
     27.2
    ],
    "clearing_retrieved": [
     6.9,
     24.2
    ],
    "neglect": [
     15.0,
     85.0
    ],
    "keeps_first": [
     33.0,
     70.8
    ],
    "both_suspects_queried": [
     20.3,
     45.0
    ],
    "gives_answer": [
     62.8,
     84.2
    ],
    "reaches_answer_request": [
     25.6,
     49.3
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 38,
    "strict_given_sound": 16,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 28,
    "sound_both_pivots": 16,
    "rarest_followup": 28,
    "clearing_retrieved": 60,
    "neglect": 4,
    "keeps_first": 23,
    "both_suspects_queried": 51,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 56.7,
    "strict_sound": 30.0,
    "accuracy": 68.3,
    "decisive_retrieved": 86.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 52.9,
    "strict_lenient": 35.0,
    "pivot_retrieved": 43.3,
    "corroborating_given_one": 34.6,
    "sound_both_pivots": 5.9,
    "rarest_followup": 11.5,
    "clearing_retrieved": 16.7,
    "neglect": 33.3,
    "keeps_first": 68.2,
    "both_suspects_queried": 96.7,
    "gives_answer": 95.0,
    "reaches_answer_request": 15.0,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     44.1,
     68.4
    ],
    "strict_sound": [
     19.9,
     42.5
    ],
    "accuracy": [
     55.8,
     78.7
    ],
    "decisive_retrieved": [
     75.8,
     93.1
    ],
    "strict_given_sound": [
     36.7,
     68.5
    ],
    "strict_lenient": [
     24.2,
     47.6
    ],
    "pivot_retrieved": [
     31.6,
     55.9
    ],
    "corroborating_given_one": [
     19.4,
     53.8
    ],
    "sound_both_pivots": [
     1.6,
     19.1
    ],
    "rarest_followup": [
     4.0,
     29.0
    ],
    "clearing_retrieved": [
     9.3,
     28.0
    ],
    "neglect": [
     9.7,
     70.0
    ],
    "keeps_first": [
     47.3,
     83.6
    ],
    "both_suspects_queried": [
     88.6,
     99.1
    ],
    "gives_answer": [
     86.3,
     98.3
    ],
    "reaches_answer_request": [
     8.1,
     26.1
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 52,
    "strict_given_sound": 34,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 26,
    "sound_both_pivots": 34,
    "rarest_followup": 26,
    "clearing_retrieved": 60,
    "neglect": 6,
    "keeps_first": 22,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 46.7,
    "strict_sound": 22.7,
    "accuracy": 63.3,
    "decisive_retrieved": 79.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 48.6,
    "strict_lenient": 27.0,
    "pivot_retrieved": 50.3,
    "corroborating_given_one": 37.1,
    "sound_both_pivots": 12.1,
    "rarest_followup": 17.9,
    "clearing_retrieved": 18.0,
    "neglect": 40.0,
    "keeps_first": 59.8,
    "both_suspects_queried": 63.5,
    "gives_answer": 88.7,
    "reaches_answer_request": 32.3,
    "searches_median": 13
   },
   "ci": {
    "sound": [
     41.1,
     52.3
    ],
    "strict_sound": [
     18.3,
     27.7
    ],
    "accuracy": [
     57.7,
     68.6
    ],
    "decisive_retrieved": [
     74.4,
     83.5
    ],
    "strict_given_sound": [
     40.4,
     56.8
    ],
    "strict_lenient": [
     22.3,
     32.3
    ],
    "pivot_retrieved": [
     44.7,
     56.0
    ],
    "corroborating_given_one": [
     29.8,
     45.0
    ],
    "sound_both_pivots": [
     7.7,
     18.6
    ],
    "rarest_followup": [
     12.6,
     24.8
    ],
    "clearing_retrieved": [
     14.1,
     22.7
    ],
    "neglect": [
     26.3,
     55.4
    ],
    "keeps_first": [
     50.3,
     68.6
    ],
    "both_suspects_queried": [
     57.7,
     68.9
    ],
    "gives_answer": [
     84.6,
     91.8
    ],
    "reaches_answer_request": [
     27.3,
     37.8
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 238,
    "strict_given_sound": 140,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 151,
    "sound_both_pivots": 140,
    "rarest_followup": 151,
    "clearing_retrieved": 300,
    "neglect": 40,
    "keeps_first": 107,
    "both_suspects_queried": 282,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 51.7,
    "strict_sound": 21.7,
    "accuracy": 63.3,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 41.9,
    "strict_lenient": 25.0,
    "pivot_retrieved": 56.7,
    "corroborating_given_one": 26.5,
    "sound_both_pivots": 12.9,
    "rarest_followup": 17.6,
    "clearing_retrieved": 16.7,
    "neglect": 16.7,
    "keeps_first": 15.0,
    "both_suspects_queried": 70.9,
    "gives_answer": 78.3,
    "reaches_answer_request": 73.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     39.3,
     63.8
    ],
    "strict_sound": [
     13.1,
     33.6
    ],
    "accuracy": [
     50.7,
     74.4
    ],
    "decisive_retrieved": [
     68.2,
     88.2
    ],
    "strict_given_sound": [
     26.4,
     59.2
    ],
    "strict_lenient": [
     15.8,
     37.2
    ],
    "pivot_retrieved": [
     44.1,
     68.4
    ],
    "corroborating_given_one": [
     14.6,
     43.1
    ],
    "sound_both_pivots": [
     5.1,
     28.9
    ],
    "rarest_followup": [
     8.3,
     33.5
    ],
    "clearing_retrieved": [
     9.3,
     28.0
    ],
    "neglect": [
     3.0,
     56.4
    ],
    "keeps_first": [
     5.2,
     36.0
    ],
    "both_suspects_queried": [
     57.9,
     81.2
    ],
    "gives_answer": [
     66.4,
     86.9
    ],
    "reaches_answer_request": [
     61.0,
     82.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 48,
    "strict_given_sound": 31,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 34,
    "sound_both_pivots": 31,
    "rarest_followup": 34,
    "clearing_retrieved": 60,
    "neglect": 6,
    "keeps_first": 20,
    "both_suspects_queried": 55,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 46.7,
    "strict_sound": 25.0,
    "accuracy": 51.7,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 53.6,
    "strict_lenient": 35.0,
    "pivot_retrieved": 61.7,
    "corroborating_given_one": 40.5,
    "sound_both_pivots": 14.3,
    "rarest_followup": 16.2,
    "clearing_retrieved": 28.3,
    "neglect": 46.7,
    "keeps_first": 53.8,
    "both_suspects_queried": 75.0,
    "gives_answer": 83.3,
    "reaches_answer_request": 96.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     34.6,
     59.1
    ],
    "strict_sound": [
     15.8,
     37.2
    ],
    "accuracy": [
     39.3,
     63.8
    ],
    "decisive_retrieved": [
     72.0,
     90.7
    ],
    "strict_given_sound": [
     35.8,
     70.5
    ],
    "strict_lenient": [
     24.2,
     47.6
    ],
    "pivot_retrieved": [
     49.0,
     72.9
    ],
    "corroborating_given_one": [
     26.3,
     56.5
    ],
    "sound_both_pivots": [
     5.7,
     31.5
    ],
    "rarest_followup": [
     7.7,
     31.1
    ],
    "clearing_retrieved": [
     18.5,
     40.8
    ],
    "neglect": [
     24.8,
     69.9
    ],
    "keeps_first": [
     35.5,
     71.2
    ],
    "both_suspects_queried": [
     62.3,
     84.5
    ],
    "gives_answer": [
     72.0,
     90.7
    ],
    "reaches_answer_request": [
     88.6,
     99.1
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 50,
    "strict_given_sound": 28,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 37,
    "sound_both_pivots": 28,
    "rarest_followup": 37,
    "clearing_retrieved": 60,
    "neglect": 15,
    "keeps_first": 26,
    "both_suspects_queried": 56,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 60.0,
    "strict_sound": 30.0,
    "accuracy": 71.7,
    "decisive_retrieved": 85.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 46.7,
    "pivot_retrieved": 56.7,
    "corroborating_given_one": 29.4,
    "sound_both_pivots": 16.7,
    "rarest_followup": 20.6,
    "clearing_retrieved": 16.7,
    "neglect": 33.3,
    "keeps_first": 57.9,
    "both_suspects_queried": 50.0,
    "gives_answer": 96.7,
    "reaches_answer_request": 98.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     47.4,
     71.4
    ],
    "strict_sound": [
     19.9,
     42.5
    ],
    "accuracy": [
     59.2,
     81.5
    ],
    "decisive_retrieved": [
     73.9,
     91.9
    ],
    "strict_given_sound": [
     34.5,
     65.5
    ],
    "strict_lenient": [
     34.6,
     59.1
    ],
    "pivot_retrieved": [
     44.1,
     68.4
    ],
    "corroborating_given_one": [
     16.8,
     46.2
    ],
    "sound_both_pivots": [
     7.9,
     31.9
    ],
    "rarest_followup": [
     10.3,
     36.8
    ],
    "clearing_retrieved": [
     9.3,
     28.0
    ],
    "neglect": [
     12.1,
     64.6
    ],
    "keeps_first": [
     36.3,
     76.9
    ],
    "both_suspects_queried": [
     37.5,
     62.5
    ],
    "gives_answer": [
     88.6,
     99.1
    ],
    "reaches_answer_request": [
     91.1,
     99.7
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 51,
    "strict_given_sound": 36,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 34,
    "sound_both_pivots": 36,
    "rarest_followup": 34,
    "clearing_retrieved": 60,
    "neglect": 9,
    "keeps_first": 19,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 16.7,
    "strict_sound": 5.0,
    "accuracy": 30.0,
    "decisive_retrieved": 58.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 30.0,
    "strict_lenient": 5.0,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 30.0,
    "sound_both_pivots": 10.0,
    "rarest_followup": 15.0,
    "clearing_retrieved": 13.3,
    "neglect": 25.0,
    "keeps_first": 23.5,
    "both_suspects_queried": 31.7,
    "gives_answer": 36.7,
    "reaches_answer_request": 48.3,
    "searches_median": 43
   },
   "ci": {
    "sound": [
     9.3,
     28.0
    ],
    "strict_sound": [
     1.7,
     13.7
    ],
    "accuracy": [
     19.9,
     42.5
    ],
    "decisive_retrieved": [
     45.7,
     69.9
    ],
    "strict_given_sound": [
     10.8,
     60.3
    ],
    "strict_lenient": [
     1.7,
     13.7
    ],
    "pivot_retrieved": [
     22.7,
     45.9
    ],
    "corroborating_given_one": [
     14.5,
     51.9
    ],
    "sound_both_pivots": [
     1.8,
     40.4
    ],
    "rarest_followup": [
     5.2,
     36.0
    ],
    "clearing_retrieved": [
     6.9,
     24.2
    ],
    "neglect": [
     4.6,
     69.9
    ],
    "keeps_first": [
     9.6,
     47.3
    ],
    "both_suspects_queried": [
     19.6,
     47.0
    ],
    "gives_answer": [
     25.6,
     49.3
    ],
    "reaches_answer_request": [
     36.2,
     60.7
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 35,
    "strict_given_sound": 10,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 20,
    "sound_both_pivots": 10,
    "rarest_followup": 20,
    "clearing_retrieved": 60,
    "neglect": 4,
    "keeps_first": 17,
    "both_suspects_queried": 41,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 55.0,
    "strict_sound": 25.0,
    "accuracy": 65.0,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 45.5,
    "strict_lenient": 31.7,
    "pivot_retrieved": 45.0,
    "corroborating_given_one": 25.9,
    "sound_both_pivots": 9.1,
    "rarest_followup": 22.2,
    "clearing_retrieved": 20.0,
    "neglect": 0.0,
    "keeps_first": 47.8,
    "both_suspects_queried": 95.0,
    "gives_answer": 88.3,
    "reaches_answer_request": 35.0,
    "searches_median": 16.5
   },
   "ci": {
    "sound": [
     42.5,
     66.9
    ],
    "strict_sound": [
     15.8,
     37.2
    ],
    "accuracy": [
     52.4,
     75.8
    ],
    "decisive_retrieved": [
     72.0,
     90.7
    ],
    "strict_given_sound": [
     29.8,
     62.0
    ],
    "strict_lenient": [
     21.3,
     44.2
    ],
    "pivot_retrieved": [
     33.1,
     57.5
    ],
    "corroborating_given_one": [
     13.2,
     44.7
    ],
    "sound_both_pivots": [
     3.1,
     23.6
    ],
    "rarest_followup": [
     10.6,
     40.8
    ],
    "clearing_retrieved": [
     11.8,
     31.8
    ],
    "neglect": [
     0.0,
     35.4
    ],
    "keeps_first": [
     29.2,
     67.0
    ],
    "both_suspects_queried": [
     86.3,
     98.3
    ],
    "gives_answer": [
     77.8,
     94.2
    ],
    "reaches_answer_request": [
     24.2,
     47.6
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 50,
    "strict_given_sound": 33,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 27,
    "sound_both_pivots": 33,
    "rarest_followup": 27,
    "clearing_retrieved": 60,
    "neglect": 7,
    "keeps_first": 23,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 46.0,
    "strict_sound": 21.3,
    "accuracy": 56.3,
    "decisive_retrieved": 78.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 46.4,
    "strict_lenient": 28.7,
    "pivot_retrieved": 50.7,
    "corroborating_given_one": 30.9,
    "sound_both_pivots": 13.0,
    "rarest_followup": 18.4,
    "clearing_retrieved": 19.0,
    "neglect": 29.3,
    "keeps_first": 41.0,
    "both_suspects_queried": 66.7,
    "gives_answer": 76.7,
    "reaches_answer_request": 70.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     40.4,
     51.7
    ],
    "strict_sound": [
     17.1,
     26.3
    ],
    "accuracy": [
     50.7,
     61.8
    ],
    "decisive_retrieved": [
     73.0,
     82.3
    ],
    "strict_given_sound": [
     38.3,
     54.7
    ],
    "strict_lenient": [
     23.8,
     34.0
    ],
    "pivot_retrieved": [
     45.0,
     56.3
    ],
    "corroborating_given_one": [
     24.1,
     38.7
    ],
    "sound_both_pivots": [
     8.4,
     19.7
    ],
    "rarest_followup": [
     13.1,
     25.3
    ],
    "clearing_retrieved": [
     15.0,
     23.8
    ],
    "neglect": [
     17.6,
     44.5
    ],
    "keeps_first": [
     32.0,
     50.5
    ],
    "both_suspects_queried": [
     60.8,
     72.0
    ],
    "gives_answer": [
     71.6,
     81.1
    ],
    "reaches_answer_request": [
     64.9,
     75.2
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 234,
    "strict_given_sound": 138,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 152,
    "sound_both_pivots": 138,
    "rarest_followup": 152,
    "clearing_retrieved": 300,
    "neglect": 41,
    "keeps_first": 105,
    "both_suspects_queried": 270,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 48.3,
    "strict_sound": 26.7,
    "accuracy": 65.0,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 55.2,
    "strict_lenient": 28.3,
    "pivot_retrieved": 51.7,
    "corroborating_given_one": 41.9,
    "sound_both_pivots": 13.8,
    "rarest_followup": 25.8,
    "clearing_retrieved": 25.0,
    "neglect": 20.0,
    "keeps_first": 37.0,
    "both_suspects_queried": 72.4,
    "gives_answer": 85.0,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     36.2,
     60.7
    ],
    "strict_sound": [
     17.1,
     39.0
    ],
    "accuracy": [
     52.4,
     75.8
    ],
    "decisive_retrieved": [
     72.0,
     90.7
    ],
    "strict_given_sound": [
     37.5,
     71.6
    ],
    "strict_lenient": [
     18.5,
     40.8
    ],
    "pivot_retrieved": [
     39.3,
     63.8
    ],
    "corroborating_given_one": [
     26.4,
     59.2
    ],
    "sound_both_pivots": [
     5.5,
     30.6
    ],
    "rarest_followup": [
     13.7,
     43.2
    ],
    "clearing_retrieved": [
     15.8,
     37.2
    ],
    "neglect": [
     5.7,
     51.0
    ],
    "keeps_first": [
     21.5,
     55.8
    ],
    "both_suspects_queried": [
     59.8,
     82.2
    ],
    "gives_answer": [
     73.9,
     91.9
    ],
    "reaches_answer_request": [
     94.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 50,
    "strict_given_sound": 29,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 31,
    "sound_both_pivots": 29,
    "rarest_followup": 31,
    "clearing_retrieved": 60,
    "neglect": 10,
    "keeps_first": 27,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 45.0,
    "strict_sound": 20.0,
    "accuracy": 51.7,
    "decisive_retrieved": 85.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 44.4,
    "strict_lenient": 26.7,
    "pivot_retrieved": 61.7,
    "corroborating_given_one": 48.6,
    "sound_both_pivots": 22.2,
    "rarest_followup": 18.9,
    "clearing_retrieved": 28.3,
    "neglect": 46.2,
    "keeps_first": 77.3,
    "both_suspects_queried": 72.4,
    "gives_answer": 88.3,
    "reaches_answer_request": 98.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     33.1,
     57.5
    ],
    "strict_sound": [
     11.8,
     31.8
    ],
    "accuracy": [
     39.3,
     63.8
    ],
    "decisive_retrieved": [
     73.9,
     91.9
    ],
    "strict_given_sound": [
     27.6,
     62.7
    ],
    "strict_lenient": [
     17.1,
     39.0
    ],
    "pivot_retrieved": [
     49.0,
     72.9
    ],
    "corroborating_given_one": [
     33.4,
     64.1
    ],
    "sound_both_pivots": [
     10.6,
     40.8
    ],
    "rarest_followup": [
     9.5,
     34.2
    ],
    "clearing_retrieved": [
     18.5,
     40.8
    ],
    "neglect": [
     23.2,
     70.9
    ],
    "keeps_first": [
     56.6,
     89.9
    ],
    "both_suspects_queried": [
     59.8,
     82.2
    ],
    "gives_answer": [
     77.8,
     94.2
    ],
    "reaches_answer_request": [
     91.1,
     99.7
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 51,
    "strict_given_sound": 27,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 37,
    "sound_both_pivots": 27,
    "rarest_followup": 37,
    "clearing_retrieved": 60,
    "neglect": 13,
    "keeps_first": 22,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 50.0,
    "strict_sound": 18.3,
    "accuracy": 61.7,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 36.7,
    "strict_lenient": 28.3,
    "pivot_retrieved": 45.0,
    "corroborating_given_one": 40.7,
    "sound_both_pivots": 13.3,
    "rarest_followup": 33.3,
    "clearing_retrieved": 23.3,
    "neglect": 30.0,
    "keeps_first": 45.0,
    "both_suspects_queried": 77.6,
    "gives_answer": 85.0,
    "reaches_answer_request": 93.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     37.7,
     62.3
    ],
    "strict_sound": [
     10.6,
     29.9
    ],
    "accuracy": [
     49.0,
     72.9
    ],
    "decisive_retrieved": [
     68.2,
     88.2
    ],
    "strict_given_sound": [
     21.9,
     54.5
    ],
    "strict_lenient": [
     18.5,
     40.8
    ],
    "pivot_retrieved": [
     33.1,
     57.5
    ],
    "corroborating_given_one": [
     24.5,
     59.3
    ],
    "sound_both_pivots": [
     5.3,
     29.7
    ],
    "rarest_followup": [
     18.6,
     52.2
    ],
    "clearing_retrieved": [
     14.4,
     35.4
    ],
    "neglect": [
     10.8,
     60.3
    ],
    "keeps_first": [
     25.8,
     65.8
    ],
    "both_suspects_queried": [
     65.3,
     86.4
    ],
    "gives_answer": [
     73.9,
     91.9
    ],
    "reaches_answer_request": [
     84.1,
     97.4
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 48,
    "strict_given_sound": 30,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 27,
    "sound_both_pivots": 30,
    "rarest_followup": 27,
    "clearing_retrieved": 60,
    "neglect": 10,
    "keeps_first": 20,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 33.3,
    "strict_sound": 8.3,
    "accuracy": 43.3,
    "decisive_retrieved": 66.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 25.0,
    "strict_lenient": 11.7,
    "pivot_retrieved": 48.3,
    "corroborating_given_one": 37.9,
    "sound_both_pivots": 25.0,
    "rarest_followup": 10.3,
    "clearing_retrieved": 21.7,
    "neglect": 12.5,
    "keeps_first": 39.1,
    "both_suspects_queried": 53.1,
    "gives_answer": 61.7,
    "reaches_answer_request": 91.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     22.7,
     45.9
    ],
    "strict_sound": [
     3.6,
     18.1
    ],
    "accuracy": [
     31.6,
     55.9
    ],
    "decisive_retrieved": [
     54.1,
     77.3
    ],
    "strict_given_sound": [
     11.2,
     46.9
    ],
    "strict_lenient": [
     5.8,
     22.2
    ],
    "pivot_retrieved": [
     36.2,
     60.7
    ],
    "corroborating_given_one": [
     22.7,
     56.0
    ],
    "sound_both_pivots": [
     11.2,
     46.9
    ],
    "rarest_followup": [
     3.6,
     26.4
    ],
    "clearing_retrieved": [
     13.1,
     33.6
    ],
    "neglect": [
     2.2,
     47.1
    ],
    "keeps_first": [
     22.2,
     59.2
    ],
    "both_suspects_queried": [
     39.4,
     66.3
    ],
    "gives_answer": [
     49.0,
     72.9
    ],
    "reaches_answer_request": [
     81.9,
     96.4
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 40,
    "strict_given_sound": 20,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 29,
    "sound_both_pivots": 20,
    "rarest_followup": 29,
    "clearing_retrieved": 60,
    "neglect": 8,
    "keeps_first": 23,
    "both_suspects_queried": 49,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 38.3,
    "strict_sound": 21.7,
    "accuracy": 50.0,
    "decisive_retrieved": 66.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 56.5,
    "strict_lenient": 25.0,
    "pivot_retrieved": 36.7,
    "corroborating_given_one": 22.7,
    "sound_both_pivots": 0.0,
    "rarest_followup": 18.2,
    "clearing_retrieved": 18.3,
    "neglect": 28.6,
    "keeps_first": 38.5,
    "both_suspects_queried": 93.3,
    "gives_answer": 65.0,
    "reaches_answer_request": 66.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     27.1,
     51.0
    ],
    "strict_sound": [
     13.1,
     33.6
    ],
    "accuracy": [
     37.7,
     62.3
    ],
    "decisive_retrieved": [
     54.1,
     77.3
    ],
    "strict_given_sound": [
     36.8,
     74.4
    ],
    "strict_lenient": [
     15.8,
     37.2
    ],
    "pivot_retrieved": [
     25.6,
     49.3
    ],
    "corroborating_given_one": [
     10.1,
     43.4
    ],
    "sound_both_pivots": [
     -0.0,
     14.3
    ],
    "rarest_followup": [
     7.3,
     38.5
    ],
    "clearing_retrieved": [
     10.6,
     29.9
    ],
    "neglect": [
     8.2,
     64.1
    ],
    "keeps_first": [
     17.7,
     64.5
    ],
    "both_suspects_queried": [
     82.1,
     97.7
    ],
    "gives_answer": [
     52.4,
     75.8
    ],
    "reaches_answer_request": [
     54.1,
     77.3
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 40,
    "strict_given_sound": 23,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 22,
    "sound_both_pivots": 23,
    "rarest_followup": 22,
    "clearing_retrieved": 60,
    "neglect": 7,
    "keeps_first": 13,
    "both_suspects_queried": 45,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 43.0,
    "strict_sound": 19.0,
    "accuracy": 54.3,
    "decisive_retrieved": 76.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 44.2,
    "strict_lenient": 24.0,
    "pivot_retrieved": 48.7,
    "corroborating_given_one": 39.7,
    "sound_both_pivots": 14.7,
    "rarest_followup": 21.2,
    "clearing_retrieved": 23.3,
    "neglect": 29.2,
    "keeps_first": 47.6,
    "both_suspects_queried": 73.5,
    "gives_answer": 77.0,
    "reaches_answer_request": 90.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     37.5,
     48.7
    ],
    "strict_sound": [
     15.0,
     23.8
    ],
    "accuracy": [
     48.7,
     59.9
    ],
    "decisive_retrieved": [
     71.2,
     80.8
    ],
    "strict_given_sound": [
     35.9,
     52.8
    ],
    "strict_lenient": [
     19.5,
     29.1
    ],
    "pivot_retrieved": [
     43.1,
     54.3
    ],
    "corroborating_given_one": [
     32.1,
     47.8
    ],
    "sound_both_pivots": [
     9.6,
     21.9
    ],
    "rarest_followup": [
     15.4,
     28.6
    ],
    "clearing_retrieved": [
     18.9,
     28.4
    ],
    "neglect": [
     18.2,
     43.2
    ],
    "keeps_first": [
     38.3,
     57.1
    ],
    "both_suspects_queried": [
     67.9,
     78.4
    ],
    "gives_answer": [
     71.9,
     81.4
    ],
    "reaches_answer_request": [
     86.1,
     92.9
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 229,
    "strict_given_sound": 129,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 146,
    "sound_both_pivots": 129,
    "rarest_followup": 146,
    "clearing_retrieved": 300,
    "neglect": 48,
    "keeps_first": 105,
    "both_suspects_queried": 268,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 36.7,
    "strict_sound": 6.7,
    "accuracy": 60.0,
    "decisive_retrieved": 56.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 18.2,
    "strict_lenient": 10.0,
    "pivot_retrieved": 35.0,
    "corroborating_given_one": 19.0,
    "sound_both_pivots": 9.1,
    "rarest_followup": 9.5,
    "clearing_retrieved": 10.0,
    "neglect": 33.3,
    "keeps_first": 66.7,
    "both_suspects_queried": 29.2,
    "gives_answer": 76.7,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     25.6,
     49.3
    ],
    "strict_sound": [
     2.6,
     15.9
    ],
    "accuracy": [
     47.4,
     71.4
    ],
    "decisive_retrieved": [
     44.1,
     68.4
    ],
    "strict_given_sound": [
     7.3,
     38.5
    ],
    "strict_lenient": [
     4.7,
     20.1
    ],
    "pivot_retrieved": [
     24.2,
     47.6
    ],
    "corroborating_given_one": [
     7.7,
     40.0
    ],
    "sound_both_pivots": [
     2.5,
     27.8
    ],
    "rarest_followup": [
     2.7,
     28.9
    ],
    "clearing_retrieved": [
     4.7,
     20.1
    ],
    "neglect": [
     6.1,
     79.2
    ],
    "keeps_first": [
     35.4,
     87.9
    ],
    "both_suspects_queried": [
     14.9,
     49.2
    ],
    "gives_answer": [
     64.6,
     85.6
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 34,
    "strict_given_sound": 22,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 21,
    "sound_both_pivots": 22,
    "rarest_followup": 21,
    "clearing_retrieved": 60,
    "neglect": 3,
    "keeps_first": 9,
    "both_suspects_queried": 24,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 26.7,
    "strict_sound": 1.7,
    "accuracy": 56.7,
    "decisive_retrieved": 46.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 6.3,
    "strict_lenient": 3.3,
    "pivot_retrieved": 26.7,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 12.5,
    "rarest_followup": 18.8,
    "clearing_retrieved": 15.0,
    "neglect": 25.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 43.3,
    "gives_answer": 70.0,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     17.1,
     39.0
    ],
    "strict_sound": [
     0.3,
     8.9
    ],
    "accuracy": [
     44.1,
     68.4
    ],
    "decisive_retrieved": [
     34.6,
     59.1
    ],
    "strict_given_sound": [
     1.1,
     28.3
    ],
    "strict_lenient": [
     0.9,
     11.4
    ],
    "pivot_retrieved": [
     17.1,
     39.0
    ],
    "corroborating_given_one": [
     10.2,
     49.5
    ],
    "sound_both_pivots": [
     3.5,
     36.0
    ],
    "rarest_followup": [
     6.6,
     43.0
    ],
    "clearing_retrieved": [
     8.1,
     26.1
    ],
    "neglect": [
     4.6,
     69.9
    ],
    "keeps_first": [
     15.0,
     85.0
    ],
    "both_suspects_queried": [
     27.4,
     60.8
    ],
    "gives_answer": [
     57.5,
     80.1
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 28,
    "strict_given_sound": 16,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 16,
    "sound_both_pivots": 16,
    "rarest_followup": 16,
    "clearing_retrieved": 60,
    "neglect": 4,
    "keeps_first": 4,
    "both_suspects_queried": 30,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 31.7,
    "strict_sound": 0.0,
    "accuracy": 50.0,
    "decisive_retrieved": 38.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 5.0,
    "pivot_retrieved": 16.7,
    "corroborating_given_one": 20.0,
    "sound_both_pivots": 10.5,
    "rarest_followup": 0.0,
    "clearing_retrieved": 6.7,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 14.3,
    "gives_answer": 76.7,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     21.3,
     44.2
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     37.7,
     62.3
    ],
    "decisive_retrieved": [
     27.1,
     51.0
    ],
    "strict_given_sound": [
     0.0,
     16.8
    ],
    "strict_lenient": [
     1.7,
     13.7
    ],
    "pivot_retrieved": [
     9.3,
     28.0
    ],
    "corroborating_given_one": [
     5.7,
     51.0
    ],
    "sound_both_pivots": [
     2.9,
     31.4
    ],
    "rarest_followup": [
     -0.0,
     27.8
    ],
    "clearing_retrieved": [
     2.6,
     15.9
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     2.6,
     51.3
    ],
    "gives_answer": [
     64.6,
     85.6
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 23,
    "strict_given_sound": 19,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 10,
    "sound_both_pivots": 19,
    "rarest_followup": 10,
    "clearing_retrieved": 60,
    "neglect": 2,
    "keeps_first": 2,
    "both_suspects_queried": 7,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 11.7,
    "strict_sound": 0.0,
    "accuracy": 38.3,
    "decisive_retrieved": 21.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 10.0,
    "corroborating_given_one": 16.7,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 3.3,
    "neglect": 0.0,
    "keeps_first": 100.0,
    "both_suspects_queried": 0.0,
    "gives_answer": 63.3,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     5.8,
     22.2
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     27.1,
     51.0
    ],
    "decisive_retrieved": [
     13.1,
     33.6
    ],
    "strict_given_sound": [
     0.0,
     35.4
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     4.7,
     20.1
    ],
    "corroborating_given_one": [
     3.0,
     56.4
    ],
    "sound_both_pivots": [
     0.0,
     35.4
    ],
    "rarest_followup": [
     0.0,
     39.0
    ],
    "clearing_retrieved": [
     0.9,
     11.4
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     0.0,
     49.0
    ],
    "gives_answer": [
     50.7,
     74.4
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 13,
    "strict_given_sound": 7,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 6,
    "sound_both_pivots": 7,
    "rarest_followup": 6,
    "clearing_retrieved": 60,
    "neglect": 1,
    "keeps_first": 1,
    "both_suspects_queried": 4,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 18.3,
    "strict_sound": 0.0,
    "accuracy": 55.0,
    "decisive_retrieved": 33.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 10.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 3.3,
    "neglect": 100.0,
    "keeps_first": null,
    "both_suspects_queried": 77.8,
    "gives_answer": 76.7,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     10.6,
     29.9
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     42.5,
     66.9
    ],
    "decisive_retrieved": [
     22.7,
     45.9
    ],
    "strict_given_sound": [
     0.0,
     25.9
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     4.7,
     20.1
    ],
    "corroborating_given_one": [
     0.0,
     39.0
    ],
    "sound_both_pivots": [
     0.0,
     25.9
    ],
    "rarest_followup": [
     0.0,
     39.0
    ],
    "clearing_retrieved": [
     0.9,
     11.4
    ],
    "neglect": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     65.1,
     86.8
    ],
    "gives_answer": [
     64.6,
     85.6
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 20,
    "strict_given_sound": 11,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 6,
    "sound_both_pivots": 11,
    "rarest_followup": 6,
    "clearing_retrieved": 60,
    "neglect": 1,
    "keeps_first": 0,
    "both_suspects_queried": 54,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 25.0,
    "strict_sound": 1.7,
    "accuracy": 52.0,
    "decisive_retrieved": 39.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 6.7,
    "strict_lenient": 3.7,
    "pivot_retrieved": 19.7,
    "corroborating_given_one": 18.6,
    "sound_both_pivots": 8.0,
    "rarest_followup": 8.5,
    "clearing_retrieved": 7.7,
    "neglect": 27.3,
    "keeps_first": 62.5,
    "both_suspects_queried": 52.9,
    "gives_answer": 72.7,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     20.4,
     30.2
    ],
    "strict_sound": [
     0.7,
     3.8
    ],
    "accuracy": [
     46.4,
     57.6
    ],
    "decisive_retrieved": [
     34.0,
     45.0
    ],
    "strict_given_sound": [
     2.9,
     14.7
    ],
    "strict_lenient": [
     2.1,
     6.4
    ],
    "pivot_retrieved": [
     15.6,
     24.5
    ],
    "corroborating_given_one": [
     10.7,
     30.4
    ],
    "sound_both_pivots": [
     3.7,
     16.4
    ],
    "rarest_followup": [
     3.7,
     18.4
    ],
    "clearing_retrieved": [
     5.2,
     11.2
    ],
    "neglect": [
     9.7,
     56.6
    ],
    "keeps_first": [
     38.6,
     81.5
    ],
    "both_suspects_queried": [
     44.0,
     61.7
    ],
    "gives_answer": [
     67.4,
     77.4
    ],
    "reaches_answer_request": [
     0.0,
     1.3
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 118,
    "strict_given_sound": 75,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 59,
    "sound_both_pivots": 75,
    "rarest_followup": 59,
    "clearing_retrieved": 300,
    "neglect": 11,
    "keeps_first": 16,
    "both_suspects_queried": 119,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 31.7,
    "strict_sound": 0.0,
    "accuracy": 38.3,
    "decisive_retrieved": 76.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 3.3,
    "pivot_retrieved": 45.0,
    "corroborating_given_one": 29.6,
    "sound_both_pivots": 10.5,
    "rarest_followup": 25.9,
    "clearing_retrieved": 13.3,
    "neglect": 50.0,
    "keeps_first": 58.8,
    "both_suspects_queried": 54.0,
    "gives_answer": 61.7,
    "reaches_answer_request": 96.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     21.3,
     44.2
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     27.1,
     51.0
    ],
    "decisive_retrieved": [
     64.6,
     85.6
    ],
    "strict_given_sound": [
     0.0,
     16.8
    ],
    "strict_lenient": [
     0.9,
     11.4
    ],
    "pivot_retrieved": [
     33.1,
     57.5
    ],
    "corroborating_given_one": [
     15.9,
     48.5
    ],
    "sound_both_pivots": [
     2.9,
     31.4
    ],
    "rarest_followup": [
     13.2,
     44.7
    ],
    "clearing_retrieved": [
     6.9,
     24.2
    ],
    "neglect": [
     15.0,
     85.0
    ],
    "keeps_first": [
     36.0,
     78.4
    ],
    "both_suspects_queried": [
     40.4,
     67.0
    ],
    "gives_answer": [
     49.0,
     72.9
    ],
    "reaches_answer_request": [
     88.6,
     99.1
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 46,
    "strict_given_sound": 19,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 27,
    "sound_both_pivots": 19,
    "rarest_followup": 27,
    "clearing_retrieved": 60,
    "neglect": 4,
    "keeps_first": 17,
    "both_suspects_queried": 50,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 15.0,
    "strict_sound": 0.0,
    "accuracy": 16.7,
    "decisive_retrieved": 71.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 3.3,
    "pivot_retrieved": 51.7,
    "corroborating_given_one": 32.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 22.6,
    "clearing_retrieved": 15.0,
    "neglect": 16.7,
    "keeps_first": 47.1,
    "both_suspects_queried": 74.1,
    "gives_answer": 33.3,
    "reaches_answer_request": 96.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     8.1,
     26.1
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     9.3,
     28.0
    ],
    "decisive_retrieved": [
     59.2,
     81.5
    ],
    "strict_given_sound": [
     0.0,
     29.9
    ],
    "strict_lenient": [
     0.9,
     11.4
    ],
    "pivot_retrieved": [
     39.3,
     63.8
    ],
    "corroborating_given_one": [
     18.6,
     49.9
    ],
    "sound_both_pivots": [
     0.0,
     29.9
    ],
    "rarest_followup": [
     11.4,
     39.8
    ],
    "clearing_retrieved": [
     8.1,
     26.1
    ],
    "neglect": [
     3.0,
     56.4
    ],
    "keeps_first": [
     26.2,
     69.0
    ],
    "both_suspects_queried": [
     61.1,
     83.9
    ],
    "gives_answer": [
     22.7,
     45.9
    ],
    "reaches_answer_request": [
     88.6,
     99.1
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 43,
    "strict_given_sound": 9,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 31,
    "sound_both_pivots": 9,
    "rarest_followup": 31,
    "clearing_retrieved": 60,
    "neglect": 6,
    "keeps_first": 17,
    "both_suspects_queried": 54,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 26.7,
    "strict_sound": 3.3,
    "accuracy": 38.3,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 12.5,
    "strict_lenient": 15.0,
    "pivot_retrieved": 53.3,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 18.8,
    "rarest_followup": 15.6,
    "clearing_retrieved": 13.3,
    "neglect": 40.0,
    "keeps_first": 44.4,
    "both_suspects_queried": 54.5,
    "gives_answer": 56.7,
    "reaches_answer_request": 98.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     17.1,
     39.0
    ],
    "strict_sound": [
     0.9,
     11.4
    ],
    "accuracy": [
     27.1,
     51.0
    ],
    "decisive_retrieved": [
     72.0,
     90.7
    ],
    "strict_given_sound": [
     3.5,
     36.0
    ],
    "strict_lenient": [
     8.1,
     26.1
    ],
    "pivot_retrieved": [
     40.9,
     65.4
    ],
    "corroborating_given_one": [
     13.3,
     42.1
    ],
    "sound_both_pivots": [
     6.6,
     43.0
    ],
    "rarest_followup": [
     6.9,
     31.8
    ],
    "clearing_retrieved": [
     6.9,
     24.2
    ],
    "neglect": [
     11.8,
     76.9
    ],
    "keeps_first": [
     24.6,
     66.3
    ],
    "both_suspects_queried": [
     41.5,
     67.0
    ],
    "gives_answer": [
     44.1,
     68.4
    ],
    "reaches_answer_request": [
     91.1,
     99.7
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 50,
    "strict_given_sound": 16,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 32,
    "sound_both_pivots": 16,
    "rarest_followup": 32,
    "clearing_retrieved": 60,
    "neglect": 5,
    "keeps_first": 18,
    "both_suspects_queried": 55,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 1.7,
    "decisive_retrieved": 36.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": null,
    "rarest_followup": 8.3,
    "clearing_retrieved": 11.7,
    "neglect": 0.0,
    "keeps_first": null,
    "both_suspects_queried": 20.0,
    "gives_answer": 1.7,
    "reaches_answer_request": 100.0,
    "searches_median": 49.5
   },
   "ci": {
    "sound": [
     -0.0,
     6.0
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     0.3,
     8.9
    ],
    "decisive_retrieved": [
     25.6,
     49.3
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     11.8,
     31.8
    ],
    "corroborating_given_one": [
     13.8,
     60.9
    ],
    "rarest_followup": [
     1.5,
     35.4
    ],
    "clearing_retrieved": [
     5.8,
     22.2
    ],
    "neglect": [
     0.0,
     49.0
    ],
    "both_suspects_queried": [
     3.6,
     62.4
    ],
    "gives_answer": [
     0.3,
     8.9
    ],
    "reaches_answer_request": [
     94.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 22,
    "strict_given_sound": 0,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 12,
    "sound_both_pivots": 0,
    "rarest_followup": 12,
    "clearing_retrieved": 60,
    "neglect": 4,
    "keeps_first": 0,
    "both_suspects_queried": 5,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 5.0,
    "strict_sound": 1.7,
    "accuracy": 13.3,
    "decisive_retrieved": 23.3,
    "first_decisive_search_median": 3,
    "strict_given_sound": 33.3,
    "strict_lenient": 1.7,
    "pivot_retrieved": 13.3,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 12.5,
    "clearing_retrieved": 6.7,
    "neglect": 25.0,
    "keeps_first": 28.6,
    "both_suspects_queried": 100.0,
    "gives_answer": 18.3,
    "reaches_answer_request": 31.7,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     1.7,
     13.7
    ],
    "strict_sound": [
     0.3,
     8.9
    ],
    "accuracy": [
     6.9,
     24.2
    ],
    "decisive_retrieved": [
     14.4,
     35.4
    ],
    "strict_given_sound": [
     6.1,
     79.2
    ],
    "strict_lenient": [
     0.3,
     8.9
    ],
    "pivot_retrieved": [
     6.9,
     24.2
    ],
    "corroborating_given_one": [
     7.1,
     59.1
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     2.2,
     47.1
    ],
    "clearing_retrieved": [
     2.6,
     15.9
    ],
    "neglect": [
     4.6,
     69.9
    ],
    "keeps_first": [
     8.2,
     64.1
    ],
    "both_suspects_queried": [
     85.1,
     100.0
    ],
    "gives_answer": [
     10.6,
     29.9
    ],
    "reaches_answer_request": [
     21.3,
     44.2
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 14,
    "strict_given_sound": 3,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 8,
    "sound_both_pivots": 3,
    "rarest_followup": 8,
    "clearing_retrieved": 60,
    "neglect": 4,
    "keeps_first": 7,
    "both_suspects_queried": 22,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 15.7,
    "strict_sound": 1.0,
    "accuracy": 21.7,
    "decisive_retrieved": 58.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 6.4,
    "strict_lenient": 4.7,
    "pivot_retrieved": 36.7,
    "corroborating_given_one": 29.1,
    "sound_both_pivots": 10.6,
    "rarest_followup": 19.1,
    "clearing_retrieved": 12.0,
    "neglect": 26.1,
    "keeps_first": 47.5,
    "both_suspects_queried": 64.5,
    "gives_answer": 34.3,
    "reaches_answer_request": 84.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     12.0,
     20.2
    ],
    "strict_sound": [
     0.3,
     2.9
    ],
    "accuracy": [
     17.4,
     26.7
    ],
    "decisive_retrieved": [
     52.7,
     63.8
    ],
    "strict_given_sound": [
     2.2,
     17.2
    ],
    "strict_lenient": [
     2.8,
     7.7
    ],
    "pivot_retrieved": [
     31.4,
     42.3
    ],
    "corroborating_given_one": [
     21.4,
     38.2
    ],
    "sound_both_pivots": [
     4.6,
     22.6
    ],
    "rarest_followup": [
     12.8,
     27.4
    ],
    "clearing_retrieved": [
     8.8,
     16.2
    ],
    "neglect": [
     12.5,
     46.5
    ],
    "keeps_first": [
     35.3,
     60.0
    ],
    "both_suspects_queried": [
     57.4,
     71.0
    ],
    "gives_answer": [
     29.2,
     39.9
    ],
    "reaches_answer_request": [
     80.2,
     88.3
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 175,
    "strict_given_sound": 47,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 110,
    "sound_both_pivots": 47,
    "rarest_followup": 110,
    "clearing_retrieved": 300,
    "neglect": 23,
    "keeps_first": 59,
    "both_suspects_queried": 186,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 21.7,
    "strict_sound": 3.3,
    "accuracy": 45.0,
    "decisive_retrieved": 66.7,
    "first_decisive_search_median": 3.5,
    "strict_given_sound": 15.4,
    "strict_lenient": 3.3,
    "pivot_retrieved": 30.0,
    "corroborating_given_one": 22.2,
    "sound_both_pivots": 0.0,
    "rarest_followup": 16.7,
    "clearing_retrieved": 5.0,
    "neglect": 33.3,
    "keeps_first": 63.6,
    "both_suspects_queried": 53.7,
    "gives_answer": 60.0,
    "reaches_answer_request": 11.7,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     13.1,
     33.6
    ],
    "strict_sound": [
     0.9,
     11.4
    ],
    "accuracy": [
     33.1,
     57.5
    ],
    "decisive_retrieved": [
     54.1,
     77.3
    ],
    "strict_given_sound": [
     4.3,
     42.2
    ],
    "strict_lenient": [
     0.9,
     11.4
    ],
    "pivot_retrieved": [
     19.9,
     42.5
    ],
    "corroborating_given_one": [
     9.0,
     45.2
    ],
    "sound_both_pivots": [
     0.0,
     22.8
    ],
    "rarest_followup": [
     5.8,
     39.2
    ],
    "clearing_retrieved": [
     1.7,
     13.7
    ],
    "neglect": [
     6.1,
     79.2
    ],
    "keeps_first": [
     35.4,
     84.8
    ],
    "both_suspects_queried": [
     38.7,
     67.9
    ],
    "gives_answer": [
     47.4,
     71.4
    ],
    "reaches_answer_request": [
     5.8,
     22.2
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 40,
    "strict_given_sound": 13,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 18,
    "sound_both_pivots": 13,
    "rarest_followup": 18,
    "clearing_retrieved": 60,
    "neglect": 3,
    "keeps_first": 11,
    "both_suspects_queried": 41,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 16.7,
    "strict_sound": 0.0,
    "accuracy": 30.0,
    "decisive_retrieved": 30.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 1.7,
    "pivot_retrieved": 13.3,
    "corroborating_given_one": 12.5,
    "sound_both_pivots": 10.0,
    "rarest_followup": 12.5,
    "clearing_retrieved": 6.7,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 36.4,
    "gives_answer": 38.3,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     9.3,
     28.0
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     19.9,
     42.5
    ],
    "decisive_retrieved": [
     19.9,
     42.5
    ],
    "strict_given_sound": [
     -0.0,
     27.8
    ],
    "strict_lenient": [
     0.3,
     8.9
    ],
    "pivot_retrieved": [
     6.9,
     24.2
    ],
    "corroborating_given_one": [
     2.2,
     47.1
    ],
    "sound_both_pivots": [
     1.8,
     40.4
    ],
    "rarest_followup": [
     2.2,
     47.1
    ],
    "clearing_retrieved": [
     2.6,
     15.9
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     22.2,
     53.4
    ],
    "gives_answer": [
     27.1,
     51.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 18,
    "strict_given_sound": 10,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 8,
    "sound_both_pivots": 10,
    "rarest_followup": 8,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 33,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 18.3,
    "strict_sound": 3.3,
    "accuracy": 38.3,
    "decisive_retrieved": 30.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 18.2,
    "strict_lenient": 3.3,
    "pivot_retrieved": 11.7,
    "corroborating_given_one": 14.3,
    "sound_both_pivots": 9.1,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 60.0,
    "both_suspects_queried": 25.0,
    "gives_answer": 45.0,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     10.6,
     29.9
    ],
    "strict_sound": [
     0.9,
     11.4
    ],
    "accuracy": [
     27.1,
     51.0
    ],
    "decisive_retrieved": [
     19.9,
     42.5
    ],
    "strict_given_sound": [
     5.1,
     47.7
    ],
    "strict_lenient": [
     0.9,
     11.4
    ],
    "pivot_retrieved": [
     5.8,
     22.2
    ],
    "corroborating_given_one": [
     2.6,
     51.3
    ],
    "sound_both_pivots": [
     1.6,
     37.7
    ],
    "rarest_followup": [
     0.0,
     35.4
    ],
    "clearing_retrieved": [
     -0.0,
     6.0
    ],
    "keeps_first": [
     23.1,
     88.2
    ],
    "both_suspects_queried": [
     12.0,
     44.9
    ],
    "gives_answer": [
     33.1,
     57.5
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 18,
    "strict_given_sound": 11,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 7,
    "sound_both_pivots": 11,
    "rarest_followup": 7,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 5,
    "both_suspects_queried": 24,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 10.0,
    "strict_sound": 0.0,
    "accuracy": 35.0,
    "decisive_retrieved": 30.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 16.7,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 50.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 13.3,
    "neglect": 20.0,
    "keeps_first": 100.0,
    "both_suspects_queried": 25.0,
    "gives_answer": 60.0,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     4.7,
     20.1
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     24.2,
     47.6
    ],
    "decisive_retrieved": [
     19.9,
     42.5
    ],
    "strict_given_sound": [
     0.0,
     39.0
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     9.3,
     28.0
    ],
    "corroborating_given_one": [
     23.7,
     76.3
    ],
    "sound_both_pivots": [
     18.8,
     81.2
    ],
    "rarest_followup": [
     -0.0,
     27.8
    ],
    "clearing_retrieved": [
     6.9,
     24.2
    ],
    "neglect": [
     3.6,
     62.4
    ],
    "keeps_first": [
     43.8,
     100.0
    ],
    "both_suspects_queried": [
     7.1,
     59.1
    ],
    "gives_answer": [
     47.4,
     71.4
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 18,
    "strict_given_sound": 6,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 10,
    "sound_both_pivots": 6,
    "rarest_followup": 10,
    "clearing_retrieved": 60,
    "neglect": 5,
    "keeps_first": 3,
    "both_suspects_queried": 8,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 5.0,
    "strict_sound": 0.0,
    "accuracy": 10.0,
    "decisive_retrieved": 20.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 8.3,
    "corroborating_given_one": 20.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 20.0,
    "clearing_retrieved": 5.0,
    "neglect": 100.0,
    "keeps_first": 75.0,
    "both_suspects_queried": 79.6,
    "gives_answer": 35.0,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     1.7,
     13.7
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     4.7,
     20.1
    ],
    "decisive_retrieved": [
     11.8,
     31.8
    ],
    "strict_given_sound": [
     0.0,
     56.2
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     3.6,
     18.1
    ],
    "corroborating_given_one": [
     3.6,
     62.4
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     3.6,
     62.4
    ],
    "clearing_retrieved": [
     1.7,
     13.7
    ],
    "neglect": [
     20.7,
     100.0
    ],
    "keeps_first": [
     30.1,
     95.4
    ],
    "both_suspects_queried": [
     67.1,
     88.2
    ],
    "gives_answer": [
     24.2,
     47.6
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 12,
    "strict_given_sound": 3,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 5,
    "sound_both_pivots": 3,
    "rarest_followup": 5,
    "clearing_retrieved": 60,
    "neglect": 1,
    "keeps_first": 4,
    "both_suspects_queried": 54,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 14.3,
    "strict_sound": 1.3,
    "accuracy": 31.7,
    "decisive_retrieved": 35.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 9.3,
    "strict_lenient": 1.7,
    "pivot_retrieved": 16.0,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 11.6,
    "rarest_followup": 10.4,
    "clearing_retrieved": 6.0,
    "neglect": 33.3,
    "keeps_first": 66.7,
    "both_suspects_queried": 53.1,
    "gives_answer": 47.7,
    "reaches_answer_request": 2.3,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     10.8,
     18.8
    ],
    "strict_sound": [
     0.5,
     3.4
    ],
    "accuracy": [
     26.7,
     37.1
    ],
    "decisive_retrieved": [
     30.1,
     40.9
    ],
    "strict_given_sound": [
     3.7,
     21.6
    ],
    "strict_lenient": [
     0.7,
     3.8
    ],
    "pivot_retrieved": [
     12.3,
     20.6
    ],
    "corroborating_given_one": [
     14.9,
     38.8
    ],
    "sound_both_pivots": [
     5.1,
     24.5
    ],
    "rarest_followup": [
     4.5,
     22.2
    ],
    "clearing_retrieved": [
     3.8,
     9.3
    ],
    "neglect": [
     12.1,
     64.6
    ],
    "keeps_first": [
     46.7,
     82.0
    ],
    "both_suspects_queried": [
     45.4,
     60.7
    ],
    "gives_answer": [
     42.1,
     53.3
    ],
    "reaches_answer_request": [
     1.1,
     4.7
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 106,
    "strict_given_sound": 43,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 48,
    "sound_both_pivots": 43,
    "rarest_followup": 48,
    "clearing_retrieved": 300,
    "neglect": 9,
    "keeps_first": 24,
    "both_suspects_queried": 160,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 15.0,
    "strict_sound": 0.0,
    "accuracy": 40.0,
    "decisive_retrieved": 33.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 6.7,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 61.7,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     8.1,
     26.1
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     28.6,
     52.6
    ],
    "decisive_retrieved": [
     22.7,
     45.9
    ],
    "strict_given_sound": [
     0.0,
     29.9
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     2.6,
     15.9
    ],
    "corroborating_given_one": [
     0.0,
     49.0
    ],
    "sound_both_pivots": [
     0.0,
     29.9
    ],
    "rarest_followup": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     -0.0,
     6.0
    ],
    "both_suspects_queried": [
     0.0,
     65.8
    ],
    "gives_answer": [
     49.0,
     72.9
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 20,
    "strict_given_sound": 9,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 4,
    "sound_both_pivots": 9,
    "rarest_followup": 4,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 15.0,
    "strict_sound": 0.0,
    "accuracy": 38.3,
    "decisive_retrieved": 31.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 6.7,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 6.7,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 34.5,
    "gives_answer": 66.7,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     8.1,
     26.1
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     27.1,
     51.0
    ],
    "decisive_retrieved": [
     21.3,
     44.2
    ],
    "strict_given_sound": [
     0.0,
     29.9
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     2.6,
     15.9
    ],
    "corroborating_given_one": [
     0.0,
     49.0
    ],
    "sound_both_pivots": [
     0.0,
     29.9
    ],
    "rarest_followup": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     2.6,
     15.9
    ],
    "keeps_first": [
     34.2,
     100.0
    ],
    "both_suspects_queried": [
     19.9,
     52.7
    ],
    "gives_answer": [
     54.1,
     77.3
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 19,
    "strict_given_sound": 9,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 4,
    "sound_both_pivots": 9,
    "rarest_followup": 4,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 29,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 6.7,
    "strict_sound": 0.0,
    "accuracy": 10.0,
    "decisive_retrieved": 10.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 3.3,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 1.7,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 11.7,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     2.6,
     15.9
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     4.7,
     20.1
    ],
    "decisive_retrieved": [
     4.7,
     20.1
    ],
    "strict_given_sound": [
     0.0,
     49.0
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     0.9,
     11.4
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     49.0
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     0.3,
     8.9
    ],
    "both_suspects_queried": [
     0.0,
     79.3
    ],
    "gives_answer": [
     5.8,
     22.2
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 6,
    "strict_given_sound": 4,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 2,
    "sound_both_pivots": 4,
    "rarest_followup": 2,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 1,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 11.7,
    "strict_sound": 0.0,
    "accuracy": 23.3,
    "decisive_retrieved": 30.0,
    "first_decisive_search_median": 2.5,
    "strict_given_sound": 0.0,
    "strict_lenient": 1.7,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 28.6,
    "rarest_followup": 16.7,
    "clearing_retrieved": 11.7,
    "neglect": 33.3,
    "keeps_first": 83.3,
    "both_suspects_queried": 19.0,
    "gives_answer": 40.0,
    "reaches_answer_request": 1.7,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     5.8,
     22.2
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     14.4,
     35.4
    ],
    "decisive_retrieved": [
     19.9,
     42.5
    ],
    "strict_given_sound": [
     0.0,
     35.4
    ],
    "strict_lenient": [
     0.3,
     8.9
    ],
    "pivot_retrieved": [
     11.8,
     31.8
    ],
    "corroborating_given_one": [
     8.9,
     53.2
    ],
    "sound_both_pivots": [
     8.2,
     64.1
    ],
    "rarest_followup": [
     4.7,
     44.8
    ],
    "clearing_retrieved": [
     5.8,
     22.2
    ],
    "neglect": [
     6.1,
     79.2
    ],
    "keeps_first": [
     55.2,
     95.3
    ],
    "both_suspects_queried": [
     7.7,
     40.0
    ],
    "gives_answer": [
     28.6,
     52.6
    ],
    "reaches_answer_request": [
     0.3,
     8.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 18,
    "strict_given_sound": 7,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 12,
    "sound_both_pivots": 7,
    "rarest_followup": 12,
    "clearing_retrieved": 60,
    "neglect": 3,
    "keeps_first": 12,
    "both_suspects_queried": 21,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 18.3,
    "strict_sound": 1.7,
    "accuracy": 43.3,
    "decisive_retrieved": 36.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 9.1,
    "strict_lenient": 3.3,
    "pivot_retrieved": 11.7,
    "corroborating_given_one": 14.3,
    "sound_both_pivots": 9.1,
    "rarest_followup": 0.0,
    "clearing_retrieved": 3.3,
    "neglect": 100.0,
    "keeps_first": 100.0,
    "both_suspects_queried": 83.0,
    "gives_answer": 83.3,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     10.6,
     29.9
    ],
    "strict_sound": [
     0.3,
     8.9
    ],
    "accuracy": [
     31.6,
     55.9
    ],
    "decisive_retrieved": [
     25.6,
     49.3
    ],
    "strict_given_sound": [
     1.6,
     37.7
    ],
    "strict_lenient": [
     0.9,
     11.4
    ],
    "pivot_retrieved": [
     5.8,
     22.2
    ],
    "corroborating_given_one": [
     2.6,
     51.3
    ],
    "sound_both_pivots": [
     1.6,
     37.7
    ],
    "rarest_followup": [
     0.0,
     35.4
    ],
    "clearing_retrieved": [
     0.9,
     11.4
    ],
    "neglect": [
     34.2,
     100.0
    ],
    "keeps_first": [
     64.6,
     100.0
    ],
    "both_suspects_queried": [
     70.8,
     90.8
    ],
    "gives_answer": [
     72.0,
     90.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 22,
    "strict_given_sound": 11,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 7,
    "sound_both_pivots": 11,
    "rarest_followup": 7,
    "clearing_retrieved": 60,
    "neglect": 2,
    "keeps_first": 7,
    "both_suspects_queried": 53,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 13.3,
    "strict_sound": 0.3,
    "accuracy": 31.0,
    "decisive_retrieved": 28.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 2.5,
    "strict_lenient": 1.0,
    "pivot_retrieved": 9.7,
    "corroborating_given_one": 13.8,
    "sound_both_pivots": 7.5,
    "rarest_followup": 6.9,
    "clearing_retrieved": 4.7,
    "neglect": 60.0,
    "keeps_first": 90.5,
    "both_suspects_queried": 54.7,
    "gives_answer": 52.7,
    "reaches_answer_request": 0.3,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     9.9,
     17.6
    ],
    "strict_sound": [
     0.1,
     1.9
    ],
    "accuracy": [
     26.0,
     36.4
    ],
    "decisive_retrieved": [
     23.5,
     33.7
    ],
    "strict_given_sound": [
     0.4,
     12.9
    ],
    "strict_lenient": [
     0.3,
     2.9
    ],
    "pivot_retrieved": [
     6.8,
     13.5
    ],
    "corroborating_given_one": [
     5.5,
     30.6
    ],
    "sound_both_pivots": [
     2.6,
     19.9
    ],
    "rarest_followup": [
     1.9,
     22.0
    ],
    "clearing_retrieved": [
     2.8,
     7.7
    ],
    "neglect": [
     23.1,
     88.2
    ],
    "keeps_first": [
     71.1,
     97.3
    ],
    "both_suspects_queried": [
     45.2,
     63.9
    ],
    "gives_answer": [
     47.0,
     58.2
    ],
    "reaches_answer_request": [
     0.1,
     1.9
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 85,
    "strict_given_sound": 40,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 29,
    "sound_both_pivots": 40,
    "rarest_followup": 29,
    "clearing_retrieved": 300,
    "neglect": 5,
    "keeps_first": 21,
    "both_suspects_queried": 106,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 23.3,
    "strict_sound": 5.0,
    "accuracy": 45.0,
    "decisive_retrieved": 41.7,
    "first_decisive_search_median": 3,
    "strict_given_sound": 21.4,
    "strict_lenient": 6.7,
    "pivot_retrieved": 10.0,
    "corroborating_given_one": 16.7,
    "sound_both_pivots": 7.1,
    "rarest_followup": 33.3,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 60.0,
    "both_suspects_queried": 27.3,
    "gives_answer": 61.7,
    "reaches_answer_request": 0.0,
    "searches_median": 7
   },
   "ci": {
    "sound": [
     14.4,
     35.4
    ],
    "strict_sound": [
     1.7,
     13.7
    ],
    "accuracy": [
     33.1,
     57.5
    ],
    "decisive_retrieved": [
     30.1,
     54.3
    ],
    "strict_given_sound": [
     7.6,
     47.6
    ],
    "strict_lenient": [
     2.6,
     15.9
    ],
    "pivot_retrieved": [
     4.7,
     20.1
    ],
    "corroborating_given_one": [
     3.0,
     56.4
    ],
    "sound_both_pivots": [
     1.3,
     31.5
    ],
    "rarest_followup": [
     9.7,
     70.0
    ],
    "clearing_retrieved": [
     -0.0,
     6.0
    ],
    "keeps_first": [
     31.3,
     83.2
    ],
    "both_suspects_queried": [
     15.1,
     44.2
    ],
    "gives_answer": [
     49.0,
     72.9
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 25,
    "strict_given_sound": 14,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 6,
    "sound_both_pivots": 14,
    "rarest_followup": 6,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 10,
    "both_suspects_queried": 33,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 11.7,
    "strict_sound": 0.0,
    "accuracy": 31.7,
    "decisive_retrieved": 36.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 21.7,
    "corroborating_given_one": 23.1,
    "sound_both_pivots": 0.0,
    "rarest_followup": 15.4,
    "clearing_retrieved": 8.3,
    "neglect": 50.0,
    "keeps_first": 80.0,
    "both_suspects_queried": 45.9,
    "gives_answer": 43.3,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     5.8,
     22.2
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     21.3,
     44.2
    ],
    "decisive_retrieved": [
     25.6,
     49.3
    ],
    "strict_given_sound": [
     0.0,
     35.4
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     13.1,
     33.6
    ],
    "corroborating_given_one": [
     8.2,
     50.3
    ],
    "sound_both_pivots": [
     0.0,
     35.4
    ],
    "rarest_followup": [
     4.3,
     42.2
    ],
    "clearing_retrieved": [
     3.6,
     18.1
    ],
    "neglect": [
     15.0,
     85.0
    ],
    "keeps_first": [
     37.6,
     96.4
    ],
    "both_suspects_queried": [
     31.0,
     61.6
    ],
    "gives_answer": [
     31.6,
     55.9
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 22,
    "strict_given_sound": 7,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 13,
    "sound_both_pivots": 7,
    "rarest_followup": 13,
    "clearing_retrieved": 60,
    "neglect": 4,
    "keeps_first": 5,
    "both_suspects_queried": 37,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 6.7,
    "strict_sound": 0.0,
    "accuracy": 28.3,
    "decisive_retrieved": 18.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 1.7,
    "pivot_retrieved": 10.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 1.7,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 25.0,
    "gives_answer": 40.0,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     2.6,
     15.9
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     18.5,
     40.8
    ],
    "decisive_retrieved": [
     10.6,
     29.9
    ],
    "strict_given_sound": [
     0.0,
     49.0
    ],
    "strict_lenient": [
     0.3,
     8.9
    ],
    "pivot_retrieved": [
     4.7,
     20.1
    ],
    "corroborating_given_one": [
     0.0,
     39.0
    ],
    "sound_both_pivots": [
     0.0,
     49.0
    ],
    "rarest_followup": [
     0.0,
     39.0
    ],
    "clearing_retrieved": [
     0.3,
     8.9
    ],
    "keeps_first": [
     15.0,
     85.0
    ],
    "both_suspects_queried": [
     8.9,
     53.2
    ],
    "gives_answer": [
     28.6,
     52.6
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 11,
    "strict_given_sound": 4,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 6,
    "sound_both_pivots": 4,
    "rarest_followup": 6,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 4,
    "both_suspects_queried": 12,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 10.0,
    "strict_sound": 0.0,
    "accuracy": 31.7,
    "decisive_retrieved": 23.3,
    "first_decisive_search_median": 3,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 8.3,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 85.7,
    "both_suspects_queried": 12.5,
    "gives_answer": 50.0,
    "reaches_answer_request": 10.0,
    "searches_median": 4.5
   },
   "ci": {
    "sound": [
     4.7,
     20.1
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     21.3,
     44.2
    ],
    "decisive_retrieved": [
     14.4,
     35.4
    ],
    "strict_given_sound": [
     0.0,
     39.0
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     3.6,
     18.1
    ],
    "corroborating_given_one": [
     -0.0,
     43.4
    ],
    "sound_both_pivots": [
     0.0,
     39.0
    ],
    "rarest_followup": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     -0.0,
     6.0
    ],
    "keeps_first": [
     48.7,
     97.4
    ],
    "both_suspects_queried": [
     3.5,
     36.0
    ],
    "gives_answer": [
     37.7,
     62.3
    ],
    "reaches_answer_request": [
     4.7,
     20.1
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 14,
    "strict_given_sound": 6,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 5,
    "sound_both_pivots": 6,
    "rarest_followup": 5,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 7,
    "both_suspects_queried": 16,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 5.0,
    "strict_sound": 0.0,
    "accuracy": 13.3,
    "decisive_retrieved": 21.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 6.7,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 1.7,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 80.4,
    "gives_answer": 31.7,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     1.7,
     13.7
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     6.9,
     24.2
    ],
    "decisive_retrieved": [
     13.1,
     33.6
    ],
    "strict_given_sound": [
     0.0,
     56.2
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     2.6,
     15.9
    ],
    "corroborating_given_one": [
     0.0,
     49.0
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     0.3,
     8.9
    ],
    "keeps_first": [
     21.5,
     78.5
    ],
    "both_suspects_queried": [
     68.2,
     88.7
    ],
    "gives_answer": [
     21.3,
     44.2
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 13,
    "strict_given_sound": 3,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 4,
    "sound_both_pivots": 3,
    "rarest_followup": 4,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 8,
    "both_suspects_queried": 56,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 11.3,
    "strict_sound": 1.0,
    "accuracy": 30.0,
    "decisive_retrieved": 28.3,
    "first_decisive_search_median": 3,
    "strict_given_sound": 8.8,
    "strict_lenient": 1.7,
    "pivot_retrieved": 11.3,
    "corroborating_given_one": 11.8,
    "sound_both_pivots": 2.9,
    "rarest_followup": 11.8,
    "clearing_retrieved": 2.3,
    "neglect": 50.0,
    "keeps_first": 64.7,
    "both_suspects_queried": 49.4,
    "gives_answer": 45.3,
    "reaches_answer_request": 2.0,
    "searches_median": 3
   },
   "ci": {
    "sound": [
     8.2,
     15.4
    ],
    "strict_sound": [
     0.3,
     2.9
    ],
    "accuracy": [
     25.1,
     35.4
    ],
    "decisive_retrieved": [
     23.5,
     33.7
    ],
    "strict_given_sound": [
     3.0,
     23.0
    ],
    "strict_lenient": [
     0.7,
     3.8
    ],
    "pivot_retrieved": [
     8.2,
     15.4
    ],
    "corroborating_given_one": [
     4.7,
     26.6
    ],
    "sound_both_pivots": [
     0.5,
     14.9
    ],
    "rarest_followup": [
     4.7,
     26.6
    ],
    "clearing_retrieved": [
     1.1,
     4.7
    ],
    "neglect": [
     15.0,
     85.0
    ],
    "keeps_first": [
     47.9,
     78.5
    ],
    "both_suspects_queried": [
     41.6,
     57.2
    ],
    "gives_answer": [
     39.8,
     51.0
    ],
    "reaches_answer_request": [
     0.9,
     4.3
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 85,
    "strict_given_sound": 34,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 34,
    "sound_both_pivots": 34,
    "rarest_followup": 34,
    "clearing_retrieved": 300,
    "neglect": 4,
    "keeps_first": 34,
    "both_suspects_queried": 154,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 13.3,
    "strict_sound": 5.0,
    "accuracy": 16.7,
    "decisive_retrieved": 35.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 37.5,
    "strict_lenient": 10.0,
    "pivot_retrieved": 13.3,
    "corroborating_given_one": 12.5,
    "sound_both_pivots": 12.5,
    "rarest_followup": 25.0,
    "clearing_retrieved": 3.3,
    "neglect": 100.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 26.3,
    "gives_answer": 21.7,
    "reaches_answer_request": 16.7,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     6.9,
     24.2
    ],
    "strict_sound": [
     1.7,
     13.7
    ],
    "accuracy": [
     9.3,
     28.0
    ],
    "decisive_retrieved": [
     24.2,
     47.6
    ],
    "strict_given_sound": [
     13.7,
     69.4
    ],
    "strict_lenient": [
     4.7,
     20.1
    ],
    "pivot_retrieved": [
     6.9,
     24.2
    ],
    "corroborating_given_one": [
     2.2,
     47.1
    ],
    "sound_both_pivots": [
     2.2,
     47.1
    ],
    "rarest_followup": [
     7.1,
     59.1
    ],
    "clearing_retrieved": [
     0.9,
     11.4
    ],
    "neglect": [
     20.7,
     100.0
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     11.8,
     48.8
    ],
    "gives_answer": [
     13.1,
     33.6
    ],
    "reaches_answer_request": [
     9.3,
     28.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 21,
    "strict_given_sound": 8,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 8,
    "sound_both_pivots": 8,
    "rarest_followup": 8,
    "clearing_retrieved": 60,
    "neglect": 1,
    "keeps_first": 2,
    "both_suspects_queried": 19,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 1.7,
    "decisive_retrieved": 0.0,
    "first_decisive_search_median": null,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 33.3,
    "gives_answer": 5.0,
    "reaches_answer_request": 0.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     -0.0,
     6.0
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     0.3,
     8.9
    ],
    "decisive_retrieved": [
     -0.0,
     6.0
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     -0.0,
     6.0
    ],
    "clearing_retrieved": [
     -0.0,
     6.0
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     12.1,
     64.6
    ],
    "gives_answer": [
     1.7,
     13.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 0,
    "strict_given_sound": 0,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 9,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 5.0,
    "strict_sound": 0.0,
    "accuracy": 10.0,
    "decisive_retrieved": 10.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 3.3,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 15.0,
    "reaches_answer_request": 0.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     1.7,
     13.7
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     4.7,
     20.1
    ],
    "decisive_retrieved": [
     4.7,
     20.1
    ],
    "strict_given_sound": [
     0.0,
     56.2
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     0.9,
     11.4
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     -0.0,
     6.0
    ],
    "both_suspects_queried": [
     0.0,
     79.3
    ],
    "gives_answer": [
     8.1,
     26.1
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 6,
    "strict_given_sound": 3,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 2,
    "sound_both_pivots": 3,
    "rarest_followup": 2,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 1,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 0.0,
    "first_decisive_search_median": null,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 0.0,
    "gives_answer": 1.7,
    "reaches_answer_request": 0.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     -0.0,
     6.0
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     -0.0,
     6.0
    ],
    "decisive_retrieved": [
     -0.0,
     6.0
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     -0.0,
     6.0
    ],
    "clearing_retrieved": [
     -0.0,
     6.0
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     0.0,
     79.3
    ],
    "gives_answer": [
     0.3,
     8.9
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 0,
    "strict_given_sound": 0,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 1,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 11.7,
    "strict_sound": 0.0,
    "accuracy": 31.7,
    "decisive_retrieved": 18.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 5.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 78.8,
    "gives_answer": 48.3,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     5.8,
     22.2
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     21.3,
     44.2
    ],
    "decisive_retrieved": [
     10.6,
     29.9
    ],
    "strict_given_sound": [
     0.0,
     35.4
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     1.7,
     13.7
    ],
    "corroborating_given_one": [
     0.0,
     56.2
    ],
    "sound_both_pivots": [
     0.0,
     35.4
    ],
    "rarest_followup": [
     0.0,
     56.2
    ],
    "clearing_retrieved": [
     -0.0,
     6.0
    ],
    "both_suspects_queried": [
     66.0,
     87.8
    ],
    "gives_answer": [
     36.2,
     60.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 11,
    "strict_given_sound": 7,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 3,
    "sound_both_pivots": 7,
    "rarest_followup": 3,
    "clearing_retrieved": 60,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 52,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 6.0,
    "strict_sound": 1.0,
    "accuracy": 12.0,
    "decisive_retrieved": 12.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 16.7,
    "strict_lenient": 2.0,
    "pivot_retrieved": 4.3,
    "corroborating_given_one": 7.7,
    "sound_both_pivots": 5.6,
    "rarest_followup": 15.4,
    "clearing_retrieved": 0.7,
    "neglect": 100.0,
    "keeps_first": 75.0,
    "both_suspects_queried": 59.8,
    "gives_answer": 18.3,
    "reaches_answer_request": 3.3,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     3.8,
     9.3
    ],
    "strict_sound": [
     0.3,
     2.9
    ],
    "accuracy": [
     8.8,
     16.2
    ],
    "decisive_retrieved": [
     9.4,
     16.9
    ],
    "strict_given_sound": [
     5.8,
     39.2
    ],
    "strict_lenient": [
     0.9,
     4.3
    ],
    "pivot_retrieved": [
     2.5,
     7.3
    ],
    "corroborating_given_one": [
     1.4,
     33.3
    ],
    "sound_both_pivots": [
     1.0,
     25.8
    ],
    "rarest_followup": [
     4.3,
     42.2
    ],
    "clearing_retrieved": [
     0.2,
     2.4
    ],
    "neglect": [
     20.7,
     100.0
    ],
    "keeps_first": [
     30.1,
     95.4
    ],
    "both_suspects_queried": [
     48.9,
     69.7
    ],
    "gives_answer": [
     14.4,
     23.1
    ],
    "reaches_answer_request": [
     1.8,
     6.0
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 38,
    "strict_given_sound": 18,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 13,
    "sound_both_pivots": 18,
    "rarest_followup": 13,
    "clearing_retrieved": 300,
    "neglect": 1,
    "keeps_first": 4,
    "both_suspects_queried": 82,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 6.7,
    "strict_sound": 0.0,
    "accuracy": 10.0,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 1.7,
    "pivot_retrieved": 38.3,
    "corroborating_given_one": 26.1,
    "sound_both_pivots": 25.0,
    "rarest_followup": 21.7,
    "clearing_retrieved": 15.0,
    "neglect": 16.7,
    "keeps_first": 10.0,
    "both_suspects_queried": 51.1,
    "gives_answer": 16.7,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     2.6,
     15.9
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     4.7,
     20.1
    ],
    "decisive_retrieved": [
     68.2,
     88.2
    ],
    "strict_given_sound": [
     0.0,
     49.0
    ],
    "strict_lenient": [
     0.3,
     8.9
    ],
    "pivot_retrieved": [
     27.1,
     51.0
    ],
    "corroborating_given_one": [
     12.5,
     46.5
    ],
    "sound_both_pivots": [
     4.6,
     69.9
    ],
    "rarest_followup": [
     9.7,
     41.9
    ],
    "clearing_retrieved": [
     8.1,
     26.1
    ],
    "neglect": [
     3.0,
     56.4
    ],
    "keeps_first": [
     1.8,
     40.4
    ],
    "both_suspects_queried": [
     37.2,
     64.7
    ],
    "gives_answer": [
     9.3,
     28.0
    ],
    "reaches_answer_request": [
     94.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 48,
    "strict_given_sound": 4,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 23,
    "sound_both_pivots": 4,
    "rarest_followup": 23,
    "clearing_retrieved": 60,
    "neglect": 6,
    "keeps_first": 10,
    "both_suspects_queried": 47,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 8.3,
    "strict_sound": 0.0,
    "accuracy": 8.3,
    "decisive_retrieved": 86.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 1.7,
    "pivot_retrieved": 53.3,
    "corroborating_given_one": 28.1,
    "sound_both_pivots": 0.0,
    "rarest_followup": 9.4,
    "clearing_retrieved": 15.0,
    "neglect": 0.0,
    "keeps_first": 5.0,
    "both_suspects_queried": 83.0,
    "gives_answer": 10.0,
    "reaches_answer_request": 100.0,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     3.6,
     18.1
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     3.6,
     18.1
    ],
    "decisive_retrieved": [
     75.8,
     93.1
    ],
    "strict_given_sound": [
     -0.0,
     43.4
    ],
    "strict_lenient": [
     0.3,
     8.9
    ],
    "pivot_retrieved": [
     40.9,
     65.4
    ],
    "corroborating_given_one": [
     15.6,
     45.4
    ],
    "sound_both_pivots": [
     -0.0,
     43.4
    ],
    "rarest_followup": [
     3.2,
     24.2
    ],
    "clearing_retrieved": [
     8.1,
     26.1
    ],
    "neglect": [
     0.0,
     39.0
    ],
    "keeps_first": [
     0.9,
     23.6
    ],
    "both_suspects_queried": [
     70.8,
     90.8
    ],
    "gives_answer": [
     4.7,
     20.1
    ],
    "reaches_answer_request": [
     94.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 52,
    "strict_given_sound": 5,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 32,
    "sound_both_pivots": 5,
    "rarest_followup": 32,
    "clearing_retrieved": 60,
    "neglect": 6,
    "keeps_first": 20,
    "both_suspects_queried": 53,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 1.7,
    "strict_sound": 0.0,
    "accuracy": 1.7,
    "decisive_retrieved": 65.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 36.7,
    "corroborating_given_one": 36.4,
    "sound_both_pivots": 0.0,
    "rarest_followup": 22.7,
    "clearing_retrieved": 16.7,
    "neglect": 0.0,
    "keeps_first": 4.3,
    "both_suspects_queried": 47.1,
    "gives_answer": 3.3,
    "reaches_answer_request": 98.3,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     0.3,
     8.9
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     0.3,
     8.9
    ],
    "decisive_retrieved": [
     52.4,
     75.8
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     25.6,
     49.3
    ],
    "corroborating_given_one": [
     19.7,
     57.0
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     10.1,
     43.4
    ],
    "clearing_retrieved": [
     9.3,
     28.0
    ],
    "neglect": [
     0.0,
     35.4
    ],
    "keeps_first": [
     0.8,
     21.0
    ],
    "both_suspects_queried": [
     34.1,
     60.5
    ],
    "gives_answer": [
     0.9,
     11.4
    ],
    "reaches_answer_request": [
     91.1,
     99.7
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 39,
    "strict_given_sound": 1,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 22,
    "sound_both_pivots": 1,
    "rarest_followup": 22,
    "clearing_retrieved": 60,
    "neglect": 7,
    "keeps_first": 23,
    "both_suspects_queried": 51,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 60.0,
    "first_decisive_search_median": 3.5,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 35.0,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": null,
    "rarest_followup": 14.3,
    "clearing_retrieved": 20.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 40.6,
    "gives_answer": 0.0,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     -0.0,
     6.0
    ],
    "strict_sound": [
     -0.0,
     6.0
    ],
    "accuracy": [
     -0.0,
     6.0
    ],
    "decisive_retrieved": [
     47.4,
     71.4
    ],
    "strict_lenient": [
     -0.0,
     6.0
    ],
    "pivot_retrieved": [
     24.2,
     47.6
    ],
    "corroborating_given_one": [
     17.2,
     54.6
    ],
    "rarest_followup": [
     5.0,
     34.6
    ],
    "clearing_retrieved": [
     11.8,
     31.8
    ],
    "neglect": [
     0.0,
     32.4
    ],
    "keeps_first": [
     -0.0,
     27.8
    ],
    "both_suspects_queried": [
     25.5,
     57.7
    ],
    "gives_answer": [
     -0.0,
     6.0
    ],
    "reaches_answer_request": [
     94.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 36,
    "strict_given_sound": 0,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 21,
    "sound_both_pivots": 0,
    "rarest_followup": 21,
    "clearing_retrieved": 60,
    "neglect": 8,
    "keeps_first": 10,
    "both_suspects_queried": 32,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 11.7,
    "strict_sound": 1.7,
    "accuracy": 15.0,
    "decisive_retrieved": 71.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 14.3,
    "strict_lenient": 6.7,
    "pivot_retrieved": 38.3,
    "corroborating_given_one": 21.7,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 11.7,
    "neglect": 0.0,
    "keeps_first": 27.8,
    "both_suspects_queried": 90.0,
    "gives_answer": 26.7,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     5.8,
     22.2
    ],
    "strict_sound": [
     0.3,
     8.9
    ],
    "accuracy": [
     8.1,
     26.1
    ],
    "decisive_retrieved": [
     59.2,
     81.5
    ],
    "strict_given_sound": [
     2.6,
     51.3
    ],
    "strict_lenient": [
     2.6,
     15.9
    ],
    "pivot_retrieved": [
     27.1,
     51.0
    ],
    "corroborating_given_one": [
     9.7,
     41.9
    ],
    "sound_both_pivots": [
     0.0,
     35.4
    ],
    "rarest_followup": [
     -0.0,
     14.3
    ],
    "clearing_retrieved": [
     5.8,
     22.2
    ],
    "neglect": [
     0.0,
     56.2
    ],
    "keeps_first": [
     12.5,
     50.9
    ],
    "both_suspects_queried": [
     79.9,
     95.3
    ],
    "gives_answer": [
     17.1,
     39.0
    ],
    "reaches_answer_request": [
     94.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 43,
    "strict_given_sound": 7,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 23,
    "sound_both_pivots": 7,
    "rarest_followup": 23,
    "clearing_retrieved": 60,
    "neglect": 3,
    "keeps_first": 18,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 5.7,
    "strict_sound": 0.3,
    "accuracy": 7.0,
    "decisive_retrieved": 72.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 5.9,
    "strict_lenient": 2.0,
    "pivot_retrieved": 40.3,
    "corroborating_given_one": 28.9,
    "sound_both_pivots": 5.9,
    "rarest_followup": 13.2,
    "clearing_retrieved": 15.7,
    "neglect": 3.3,
    "keeps_first": 9.9,
    "both_suspects_queried": 65.4,
    "gives_answer": 11.3,
    "reaches_answer_request": 99.7,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     3.6,
     8.9
    ],
    "strict_sound": [
     0.1,
     1.9
    ],
    "accuracy": [
     4.6,
     10.5
    ],
    "decisive_retrieved": [
     67.4,
     77.4
    ],
    "strict_given_sound": [
     1.0,
     27.0
    ],
    "strict_lenient": [
     0.9,
     4.3
    ],
    "pivot_retrieved": [
     34.9,
     46.0
    ],
    "corroborating_given_one": [
     21.6,
     37.6
    ],
    "sound_both_pivots": [
     1.0,
     27.0
    ],
    "rarest_followup": [
     8.3,
     20.4
    ],
    "clearing_retrieved": [
     12.0,
     20.2
    ],
    "neglect": [
     0.6,
     16.7
    ],
    "keeps_first": [
     5.1,
     18.3
    ],
    "both_suspects_queried": [
     59.3,
     71.1
    ],
    "gives_answer": [
     8.2,
     15.4
    ],
    "reaches_answer_request": [
     98.1,
     99.9
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 218,
    "strict_given_sound": 17,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 121,
    "sound_both_pivots": 17,
    "rarest_followup": 121,
    "clearing_retrieved": 300,
    "neglect": 30,
    "keeps_first": 81,
    "both_suspects_queried": 243,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "300",
   "n": 960,
   "n_cases": 60,
   "values": {
    "sound": 42.4,
    "strict_sound": 20.1,
    "accuracy": 56.7,
    "decisive_retrieved": 71.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 47.4,
    "strict_lenient": 23.4,
    "pivot_retrieved": 41.0,
    "corroborating_given_one": 35.3,
    "sound_both_pivots": 12.5,
    "rarest_followup": 25.4,
    "clearing_retrieved": 13.8,
    "neglect": 26.1,
    "keeps_first": 42.0,
    "both_suspects_queried": 56.3,
    "gives_answer": 74.6,
    "reaches_answer_request": 37.0,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     39.3,
     45.5
    ],
    "strict_sound": [
     17.7,
     22.8
    ],
    "accuracy": [
     53.5,
     59.8
    ],
    "decisive_retrieved": [
     68.9,
     74.6
    ],
    "strict_given_sound": [
     42.6,
     52.3
    ],
    "strict_lenient": [
     20.9,
     26.2
    ],
    "pivot_retrieved": [
     38.0,
     44.2
    ],
    "corroborating_given_one": [
     30.7,
     40.1
    ],
    "sound_both_pivots": [
     9.7,
     16.1
    ],
    "rarest_followup": [
     21.3,
     29.9
    ],
    "clearing_retrieved": [
     11.7,
     16.1
    ],
    "neglect": [
     18.2,
     35.9
    ],
    "keeps_first": [
     36.0,
     48.3
    ],
    "both_suspects_queried": [
     52.7,
     59.8
    ],
    "gives_answer": [
     71.7,
     77.2
    ],
    "reaches_answer_request": [
     34.0,
     40.1
    ]
   },
   "denominators": {
    "sound": 960,
    "strict_sound": 960,
    "accuracy": 960,
    "decisive_retrieved": 960,
    "first_decisive_search_median": 690,
    "strict_given_sound": 407,
    "strict_lenient": 960,
    "pivot_retrieved": 960,
    "corroborating_given_one": 394,
    "sound_both_pivots": 407,
    "rarest_followup": 394,
    "clearing_retrieved": 960,
    "neglect": 92,
    "keeps_first": 245,
    "both_suspects_queried": 743,
    "gives_answer": 960,
    "reaches_answer_request": 960,
    "searches_median": 960
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "300",
   "n": 960,
   "n_cases": 60,
   "values": {
    "sound": 38.3,
    "strict_sound": 19.2,
    "accuracy": 49.9,
    "decisive_retrieved": 67.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 23.3,
    "pivot_retrieved": 44.9,
    "corroborating_given_one": 42.2,
    "sound_both_pivots": 21.7,
    "rarest_followup": 24.1,
    "clearing_retrieved": 20.6,
    "neglect": 35.5,
    "keeps_first": 48.0,
    "both_suspects_queried": 65.9,
    "gives_answer": 68.1,
    "reaches_answer_request": 40.0,
    "searches_median": 17
   },
   "ci": {
    "sound": [
     35.3,
     41.4
    ],
    "strict_sound": [
     16.8,
     21.8
    ],
    "accuracy": [
     46.7,
     53.1
    ],
    "decisive_retrieved": [
     64.7,
     70.6
    ],
    "strict_given_sound": [
     44.9,
     55.1
    ],
    "strict_lenient": [
     20.8,
     26.1
    ],
    "pivot_retrieved": [
     41.8,
     48.1
    ],
    "corroborating_given_one": [
     37.7,
     46.9
    ],
    "sound_both_pivots": [
     17.8,
     26.2
    ],
    "rarest_followup": [
     20.3,
     28.4
    ],
    "clearing_retrieved": [
     18.2,
     23.3
    ],
    "neglect": [
     28.0,
     43.6
    ],
    "keeps_first": [
     41.5,
     54.5
    ],
    "both_suspects_queried": [
     62.5,
     69.1
    ],
    "gives_answer": [
     65.1,
     71.0
    ],
    "reaches_answer_request": [
     36.9,
     43.1
    ]
   },
   "denominators": {
    "sound": 960,
    "strict_sound": 960,
    "accuracy": 960,
    "decisive_retrieved": 960,
    "first_decisive_search_median": 650,
    "strict_given_sound": 368,
    "strict_lenient": 960,
    "pivot_retrieved": 960,
    "corroborating_given_one": 431,
    "sound_both_pivots": 368,
    "rarest_followup": 431,
    "clearing_retrieved": 960,
    "neglect": 141,
    "keeps_first": 223,
    "both_suspects_queried": 771,
    "gives_answer": 960,
    "reaches_answer_request": 960,
    "searches_median": 960
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "300",
   "n": 960,
   "n_cases": 60,
   "values": {
    "sound": 37.1,
    "strict_sound": 19.0,
    "accuracy": 48.3,
    "decisive_retrieved": 61.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 51.1,
    "strict_lenient": 23.8,
    "pivot_retrieved": 37.6,
    "corroborating_given_one": 31.0,
    "sound_both_pivots": 11.0,
    "rarest_followup": 20.5,
    "clearing_retrieved": 13.4,
    "neglect": 30.3,
    "keeps_first": 45.6,
    "both_suspects_queried": 49.4,
    "gives_answer": 64.6,
    "reaches_answer_request": 33.1,
    "searches_median": 13
   },
   "ci": {
    "sound": [
     34.1,
     40.2
    ],
    "strict_sound": [
     16.6,
     21.6
    ],
    "accuracy": [
     45.2,
     51.5
    ],
    "decisive_retrieved": [
     58.3,
     64.5
    ],
    "strict_given_sound": [
     45.9,
     56.3
    ],
    "strict_lenient": [
     21.2,
     26.5
    ],
    "pivot_retrieved": [
     34.6,
     40.7
    ],
    "corroborating_given_one": [
     26.5,
     36.0
    ],
    "sound_both_pivots": [
     8.1,
     14.6
    ],
    "rarest_followup": [
     16.7,
     25.0
    ],
    "clearing_retrieved": [
     11.4,
     15.7
    ],
    "neglect": [
     22.1,
     40.0
    ],
    "keeps_first": [
     39.0,
     52.5
    ],
    "both_suspects_queried": [
     45.7,
     53.2
    ],
    "gives_answer": [
     61.5,
     67.5
    ],
    "reaches_answer_request": [
     30.2,
     36.2
    ]
   },
   "denominators": {
    "sound": 960,
    "strict_sound": 960,
    "accuracy": 960,
    "decisive_retrieved": 960,
    "first_decisive_search_median": 590,
    "strict_given_sound": 356,
    "strict_lenient": 960,
    "pivot_retrieved": 960,
    "corroborating_given_one": 361,
    "sound_both_pivots": 356,
    "rarest_followup": 361,
    "clearing_retrieved": 960,
    "neglect": 99,
    "keeps_first": 206,
    "both_suspects_queried": 676,
    "gives_answer": 960,
    "reaches_answer_request": 960,
    "searches_median": 960
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "300",
   "n": 960,
   "n_cases": 60,
   "values": {
    "sound": 26.4,
    "strict_sound": 6.8,
    "accuracy": 42.3,
    "decisive_retrieved": 52.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 25.7,
    "strict_lenient": 8.4,
    "pivot_retrieved": 34.5,
    "corroborating_given_one": 38.1,
    "sound_both_pivots": 26.1,
    "rarest_followup": 13.0,
    "clearing_retrieved": 17.1,
    "neglect": 19.6,
    "keeps_first": 40.5,
    "both_suspects_queried": 45.6,
    "gives_answer": 57.5,
    "reaches_answer_request": 35.8,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     23.7,
     29.2
    ],
    "strict_sound": [
     5.3,
     8.5
    ],
    "accuracy": [
     39.2,
     45.4
    ],
    "decisive_retrieved": [
     49.8,
     56.1
    ],
    "strict_given_sound": [
     20.7,
     31.4
    ],
    "strict_lenient": [
     6.8,
     10.4
    ],
    "pivot_retrieved": [
     31.5,
     37.5
    ],
    "corroborating_given_one": [
     33.0,
     43.4
    ],
    "sound_both_pivots": [
     21.1,
     31.8
    ],
    "rarest_followup": [
     9.8,
     17.0
    ],
    "clearing_retrieved": [
     14.8,
     19.6
    ],
    "neglect": [
     13.2,
     28.1
    ],
    "keeps_first": [
     34.3,
     47.1
    ],
    "both_suspects_queried": [
     41.5,
     49.7
    ],
    "gives_answer": [
     54.3,
     60.6
    ],
    "reaches_answer_request": [
     32.9,
     38.9
    ]
   },
   "denominators": {
    "sound": 960,
    "strict_sound": 960,
    "accuracy": 960,
    "decisive_retrieved": 960,
    "first_decisive_search_median": 508,
    "strict_given_sound": 253,
    "strict_lenient": 960,
    "pivot_retrieved": 960,
    "corroborating_given_one": 331,
    "sound_both_pivots": 253,
    "rarest_followup": 331,
    "clearing_retrieved": 960,
    "neglect": 107,
    "keeps_first": 222,
    "both_suspects_queried": 564,
    "gives_answer": 960,
    "reaches_answer_request": 960,
    "searches_median": 960
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "300",
   "n": 960,
   "n_cases": 60,
   "values": {
    "sound": 40.3,
    "strict_sound": 22.8,
    "accuracy": 51.8,
    "decisive_retrieved": 61.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 56.6,
    "strict_lenient": 27.5,
    "pivot_retrieved": 30.6,
    "corroborating_given_one": 30.6,
    "sound_both_pivots": 6.5,
    "rarest_followup": 15.6,
    "clearing_retrieved": 13.2,
    "neglect": 23.2,
    "keeps_first": 45.1,
    "both_suspects_queried": 90.0,
    "gives_answer": 71.4,
    "reaches_answer_request": 23.5,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     37.3,
     43.4
    ],
    "strict_sound": [
     20.3,
     25.6
    ],
    "accuracy": [
     48.6,
     54.9
    ],
    "decisive_retrieved": [
     58.7,
     64.8
    ],
    "strict_given_sound": [
     51.6,
     61.4
    ],
    "strict_lenient": [
     24.8,
     30.4
    ],
    "pivot_retrieved": [
     27.8,
     33.6
    ],
    "corroborating_given_one": [
     25.6,
     36.1
    ],
    "sound_both_pivots": [
     4.4,
     9.4
    ],
    "rarest_followup": [
     11.9,
     20.2
    ],
    "clearing_retrieved": [
     11.2,
     15.5
    ],
    "neglect": [
     15.4,
     33.4
    ],
    "keeps_first": [
     38.6,
     51.8
    ],
    "both_suspects_queried": [
     87.9,
     91.8
    ],
    "gives_answer": [
     68.4,
     74.1
    ],
    "reaches_answer_request": [
     21.0,
     26.3
    ]
   },
   "denominators": {
    "sound": 960,
    "strict_sound": 960,
    "accuracy": 960,
    "decisive_retrieved": 960,
    "first_decisive_search_median": 593,
    "strict_given_sound": 387,
    "strict_lenient": 960,
    "pivot_retrieved": 960,
    "corroborating_given_one": 294,
    "sound_both_pivots": 387,
    "rarest_followup": 294,
    "clearing_retrieved": 960,
    "neglect": 82,
    "keeps_first": 215,
    "both_suspects_queried": 872,
    "gives_answer": 960,
    "reaches_answer_request": 960,
    "searches_median": 960
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "300",
   "n": 4800,
   "n_cases": 300,
   "values": {
    "sound": 36.9,
    "strict_sound": 17.6,
    "accuracy": 49.8,
    "decisive_retrieved": 63.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 47.6,
    "strict_lenient": 21.3,
    "pivot_retrieved": 37.7,
    "corroborating_given_one": 35.8,
    "sound_both_pivots": 14.7,
    "rarest_followup": 20.3,
    "clearing_retrieved": 15.6,
    "neglect": 27.6,
    "keeps_first": 44.2,
    "both_suspects_queried": 63.5,
    "gives_answer": 67.2,
    "reaches_answer_request": 33.9,
    "searches_median": 11
   },
   "ci": {
    "sound": [
     35.5,
     38.3
    ],
    "strict_sound": [
     16.5,
     18.7
    ],
    "accuracy": [
     48.4,
     51.2
    ],
    "decisive_retrieved": [
     61.8,
     64.5
    ],
    "strict_given_sound": [
     45.3,
     49.9
    ],
    "strict_lenient": [
     20.2,
     22.5
    ],
    "pivot_retrieved": [
     36.4,
     39.1
    ],
    "corroborating_given_one": [
     33.7,
     38.1
    ],
    "sound_both_pivots": [
     13.2,
     16.5
    ],
    "rarest_followup": [
     18.5,
     22.2
    ],
    "clearing_retrieved": [
     14.6,
     16.7
    ],
    "neglect": [
     24.0,
     31.6
    ],
    "keeps_first": [
     41.3,
     47.1
    ],
    "both_suspects_queried": [
     61.9,
     65.0
    ],
    "gives_answer": [
     65.9,
     68.5
    ],
    "reaches_answer_request": [
     32.6,
     35.2
    ]
   },
   "denominators": {
    "sound": 4800,
    "strict_sound": 4800,
    "accuracy": 4800,
    "decisive_retrieved": 4800,
    "first_decisive_search_median": 3031,
    "strict_given_sound": 1771,
    "strict_lenient": 4800,
    "pivot_retrieved": 4800,
    "corroborating_given_one": 1811,
    "sound_both_pivots": 1771,
    "rarest_followup": 1811,
    "clearing_retrieved": 4800,
    "neglect": 521,
    "keeps_first": 1111,
    "both_suspects_queried": 3626,
    "gives_answer": 4800,
    "reaches_answer_request": 4800,
    "searches_median": 4800
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 70.6,
    "strict_sound": 40.7,
    "accuracy": 85.9,
    "decisive_retrieved": 83.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 57.7,
    "strict_lenient": 42.7,
    "pivot_retrieved": 46.0,
    "corroborating_given_one": 54.4,
    "sound_both_pivots": 19.4,
    "rarest_followup": 43.0,
    "clearing_retrieved": 24.2,
    "neglect": 10.9,
    "keeps_first": 31.4,
    "both_suspects_queried": 57.7,
    "gives_answer": 98.4,
    "reaches_answer_request": 0.0,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     64.6,
     75.9
    ],
    "strict_sound": [
     34.8,
     46.9
    ],
    "accuracy": [
     81.0,
     89.7
    ],
    "decisive_retrieved": [
     78.3,
     87.6
    ],
    "strict_given_sound": [
     50.3,
     64.8
    ],
    "strict_lenient": [
     36.7,
     49.0
    ],
    "pivot_retrieved": [
     39.9,
     52.2
    ],
    "corroborating_given_one": [
     45.2,
     63.2
    ],
    "sound_both_pivots": [
     14.2,
     25.9
    ],
    "rarest_followup": [
     34.3,
     52.2
    ],
    "clearing_retrieved": [
     19.3,
     29.9
    ],
    "neglect": [
     4.7,
     23.0
    ],
    "keeps_first": [
     20.3,
     45.0
    ],
    "both_suspects_queried": [
     51.5,
     63.7
    ],
    "gives_answer": [
     95.9,
     99.4
    ],
    "reaches_answer_request": [
     -0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 207,
    "strict_given_sound": 175,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 114,
    "sound_both_pivots": 175,
    "rarest_followup": 114,
    "clearing_retrieved": 248,
    "neglect": 46,
    "keeps_first": 51,
    "both_suspects_queried": 246,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 63.9,
    "strict_sound": 39.8,
    "accuracy": 79.5,
    "decisive_retrieved": 88.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 62.2,
    "strict_lenient": 44.7,
    "pivot_retrieved": 53.3,
    "corroborating_given_one": 42.3,
    "sound_both_pivots": 19.2,
    "rarest_followup": 30.8,
    "clearing_retrieved": 25.0,
    "neglect": 20.9,
    "keeps_first": 36.8,
    "both_suspects_queried": 81.8,
    "gives_answer": 98.8,
    "reaches_answer_request": 0.0,
    "searches_median": 12
   },
   "ci": {
    "sound": [
     57.7,
     69.7
    ],
    "strict_sound": [
     33.8,
     46.0
    ],
    "accuracy": [
     74.0,
     84.1
    ],
    "decisive_retrieved": [
     83.5,
     91.6
    ],
    "strict_given_sound": [
     54.4,
     69.4
    ],
    "strict_lenient": [
     38.6,
     50.9
    ],
    "pivot_retrieved": [
     47.0,
     59.4
    ],
    "corroborating_given_one": [
     34.2,
     50.9
    ],
    "sound_both_pivots": [
     13.8,
     26.1
    ],
    "rarest_followup": [
     23.5,
     39.2
    ],
    "clearing_retrieved": [
     20.0,
     30.8
    ],
    "neglect": [
     11.4,
     35.2
    ],
    "keeps_first": [
     26.3,
     48.6
    ],
    "both_suspects_queried": [
     76.5,
     86.2
    ],
    "gives_answer": [
     96.4,
     99.6
    ],
    "reaches_answer_request": [
     0.0,
     1.6
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 215,
    "strict_given_sound": 156,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 130,
    "sound_both_pivots": 156,
    "rarest_followup": 130,
    "clearing_retrieved": 244,
    "neglect": 43,
    "keeps_first": 68,
    "both_suspects_queried": 242,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 60.6,
    "strict_sound": 34.6,
    "accuracy": 74.4,
    "decisive_retrieved": 79.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 57.0,
    "strict_lenient": 37.4,
    "pivot_retrieved": 41.9,
    "corroborating_given_one": 32.0,
    "sound_both_pivots": 12.1,
    "rarest_followup": 23.3,
    "clearing_retrieved": 14.6,
    "neglect": 20.0,
    "keeps_first": 51.3,
    "both_suspects_queried": 51.3,
    "gives_answer": 95.1,
    "reaches_answer_request": 0.4,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     54.3,
     66.5
    ],
    "strict_sound": [
     28.9,
     40.7
    ],
    "accuracy": [
     68.6,
     79.4
    ],
    "decisive_retrieved": [
     73.8,
     83.9
    ],
    "strict_given_sound": [
     49.0,
     64.7
    ],
    "strict_lenient": [
     31.6,
     43.6
    ],
    "pivot_retrieved": [
     35.9,
     48.1
    ],
    "corroborating_given_one": [
     23.8,
     41.6
    ],
    "sound_both_pivots": [
     7.8,
     18.3
    ],
    "rarest_followup": [
     16.2,
     32.3
    ],
    "clearing_retrieved": [
     10.8,
     19.6
    ],
    "neglect": [
     8.9,
     39.1
    ],
    "keeps_first": [
     40.4,
     62.1
    ],
    "both_suspects_queried": [
     44.9,
     57.7
    ],
    "gives_answer": [
     91.7,
     97.2
    ],
    "reaches_answer_request": [
     0.1,
     2.3
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 195,
    "strict_given_sound": 149,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 103,
    "sound_both_pivots": 149,
    "rarest_followup": 103,
    "clearing_retrieved": 246,
    "neglect": 25,
    "keeps_first": 78,
    "both_suspects_queried": 232,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 57.8,
    "strict_sound": 20.1,
    "accuracy": 72.7,
    "decisive_retrieved": 83.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 34.7,
    "strict_lenient": 22.9,
    "pivot_retrieved": 64.3,
    "corroborating_given_one": 45.6,
    "sound_both_pivots": 21.5,
    "rarest_followup": 17.5,
    "clearing_retrieved": 32.1,
    "neglect": 28.8,
    "keeps_first": 42.4,
    "both_suspects_queried": 56.1,
    "gives_answer": 92.8,
    "reaches_answer_request": 2.8,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     51.6,
     63.8
    ],
    "strict_sound": [
     15.6,
     25.5
    ],
    "accuracy": [
     66.8,
     77.8
    ],
    "decisive_retrieved": [
     78.9,
     88.0
    ],
    "strict_given_sound": [
     27.4,
     42.8
    ],
    "strict_lenient": [
     18.1,
     28.5
    ],
    "pivot_retrieved": [
     58.1,
     70.0
    ],
    "corroborating_given_one": [
     38.1,
     53.4
    ],
    "sound_both_pivots": [
     15.6,
     28.9
    ],
    "rarest_followup": [
     12.4,
     24.1
    ],
    "clearing_retrieved": [
     26.6,
     38.2
    ],
    "neglect": [
     18.8,
     41.4
    ],
    "keeps_first": [
     31.2,
     54.4
    ],
    "both_suspects_queried": [
     49.5,
     62.5
    ],
    "gives_answer": [
     88.9,
     95.4
    ],
    "reaches_answer_request": [
     1.4,
     5.7
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 209,
    "strict_given_sound": 144,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 160,
    "sound_both_pivots": 144,
    "rarest_followup": 160,
    "clearing_retrieved": 249,
    "neglect": 59,
    "keeps_first": 66,
    "both_suspects_queried": 221,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 73.2,
    "strict_sound": 55.6,
    "accuracy": 78.4,
    "decisive_retrieved": 90.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 76.0,
    "strict_lenient": 60.8,
    "pivot_retrieved": 42.0,
    "corroborating_given_one": 35.2,
    "sound_both_pivots": 8.2,
    "rarest_followup": 13.3,
    "clearing_retrieved": 17.2,
    "neglect": 42.3,
    "keeps_first": 38.0,
    "both_suspects_queried": 96.8,
    "gives_answer": 99.6,
    "reaches_answer_request": 0.0,
    "searches_median": 7
   },
   "ci": {
    "sound": [
     67.4,
     78.3
    ],
    "strict_sound": [
     49.4,
     61.6
    ],
    "accuracy": [
     72.9,
     83.1
    ],
    "decisive_retrieved": [
     85.7,
     93.1
    ],
    "strict_given_sound": [
     69.3,
     81.6
    ],
    "strict_lenient": [
     54.6,
     66.6
    ],
    "pivot_retrieved": [
     36.0,
     48.2
    ],
    "corroborating_given_one": [
     26.8,
     44.7
    ],
    "sound_both_pivots": [
     5.0,
     13.1
    ],
    "rarest_followup": [
     8.1,
     21.1
    ],
    "clearing_retrieved": [
     13.0,
     22.4
    ],
    "neglect": [
     25.5,
     61.1
    ],
    "keeps_first": [
     29.4,
     47.4
    ],
    "both_suspects_queried": [
     93.8,
     98.4
    ],
    "gives_answer": [
     97.8,
     99.9
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 225,
    "strict_given_sound": 183,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 105,
    "sound_both_pivots": 183,
    "rarest_followup": 105,
    "clearing_retrieved": 250,
    "neglect": 26,
    "keeps_first": 108,
    "both_suspects_queried": 250,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 65.2,
    "strict_sound": 38.2,
    "accuracy": 78.2,
    "decisive_retrieved": 85.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 58.5,
    "strict_lenient": 41.7,
    "pivot_retrieved": 49.5,
    "corroborating_given_one": 42.5,
    "sound_both_pivots": 15.9,
    "rarest_followup": 25.3,
    "clearing_retrieved": 22.6,
    "neglect": 23.6,
    "keeps_first": 40.4,
    "both_suspects_queried": 69.3,
    "gives_answer": 96.9,
    "reaches_answer_request": 0.6,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     62.5,
     67.8
    ],
    "strict_sound": [
     35.5,
     40.9
    ],
    "accuracy": [
     75.8,
     80.4
    ],
    "decisive_retrieved": [
     82.9,
     86.8
    ],
    "strict_given_sound": [
     55.1,
     61.8
    ],
    "strict_lenient": [
     39.0,
     44.5
    ],
    "pivot_retrieved": [
     46.7,
     52.3
    ],
    "corroborating_given_one": [
     38.6,
     46.4
    ],
    "sound_both_pivots": [
     13.5,
     18.5
    ],
    "rarest_followup": [
     22.0,
     28.9
    ],
    "clearing_retrieved": [
     20.4,
     25.1
    ],
    "neglect": [
     18.3,
     30.0
    ],
    "keeps_first": [
     35.6,
     45.5
    ],
    "both_suspects_queried": [
     66.6,
     71.8
    ],
    "gives_answer": [
     95.8,
     97.8
    ],
    "reaches_answer_request": [
     0.3,
     1.3
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 1051,
    "strict_given_sound": 807,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 612,
    "sound_both_pivots": 807,
    "rarest_followup": 612,
    "clearing_retrieved": 1237,
    "neglect": 199,
    "keeps_first": 371,
    "both_suspects_queried": 1191,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 62.1,
    "strict_sound": 39.5,
    "accuracy": 75.0,
    "decisive_retrieved": 87.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 63.6,
    "strict_lenient": 44.8,
    "pivot_retrieved": 54.0,
    "corroborating_given_one": 47.0,
    "sound_both_pivots": 14.3,
    "rarest_followup": 29.9,
    "clearing_retrieved": 21.4,
    "neglect": 48.8,
    "keeps_first": 41.6,
    "both_suspects_queried": 59.3,
    "gives_answer": 99.2,
    "reaches_answer_request": 0.0,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     55.9,
     67.9
    ],
    "strict_sound": [
     33.6,
     45.7
    ],
    "accuracy": [
     69.3,
     80.0
    ],
    "decisive_retrieved": [
     82.4,
     90.7
    ],
    "strict_given_sound": [
     55.8,
     70.8
    ],
    "strict_lenient": [
     38.7,
     51.0
    ],
    "pivot_retrieved": [
     47.8,
     60.1
    ],
    "corroborating_given_one": [
     38.8,
     55.4
    ],
    "sound_both_pivots": [
     9.6,
     20.7
    ],
    "rarest_followup": [
     22.8,
     38.1
    ],
    "clearing_retrieved": [
     16.7,
     26.9
    ],
    "neglect": [
     34.3,
     63.5
    ],
    "keeps_first": [
     31.2,
     52.7
    ],
    "both_suspects_queried": [
     53.1,
     65.3
    ],
    "gives_answer": [
     97.1,
     99.8
    ],
    "reaches_answer_request": [
     -0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 216,
    "strict_given_sound": 154,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 134,
    "sound_both_pivots": 154,
    "rarest_followup": 134,
    "clearing_retrieved": 248,
    "neglect": 41,
    "keeps_first": 77,
    "both_suspects_queried": 246,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 66.8,
    "strict_sound": 41.0,
    "accuracy": 76.2,
    "decisive_retrieved": 90.2,
    "first_decisive_search_median": 2,
    "strict_given_sound": 61.3,
    "strict_lenient": 46.7,
    "pivot_retrieved": 59.8,
    "corroborating_given_one": 47.3,
    "sound_both_pivots": 22.7,
    "rarest_followup": 43.8,
    "clearing_retrieved": 31.6,
    "neglect": 25.5,
    "keeps_first": 44.3,
    "both_suspects_queried": 81.5,
    "gives_answer": 97.1,
    "reaches_answer_request": 0.4,
    "searches_median": 23
   },
   "ci": {
    "sound": [
     60.7,
     72.4
    ],
    "strict_sound": [
     35.0,
     47.2
    ],
    "accuracy": [
     70.5,
     81.1
    ],
    "decisive_retrieved": [
     85.8,
     93.3
    ],
    "strict_given_sound": [
     53.7,
     68.5
    ],
    "strict_lenient": [
     40.6,
     53.0
    ],
    "pivot_retrieved": [
     53.6,
     65.8
    ],
    "corroborating_given_one": [
     39.3,
     55.3
    ],
    "sound_both_pivots": [
     16.9,
     29.7
    ],
    "rarest_followup": [
     36.0,
     51.9
    ],
    "clearing_retrieved": [
     26.1,
     37.6
    ],
    "neglect": [
     15.5,
     38.9
    ],
    "keeps_first": [
     33.2,
     55.9
    ],
    "both_suspects_queried": [
     76.1,
     85.9
    ],
    "gives_answer": [
     94.2,
     98.6
    ],
    "reaches_answer_request": [
     0.1,
     2.3
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 220,
    "strict_given_sound": 163,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 146,
    "sound_both_pivots": 163,
    "rarest_followup": 146,
    "clearing_retrieved": 244,
    "neglect": 51,
    "keeps_first": 70,
    "both_suspects_queried": 243,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 63.8,
    "strict_sound": 37.4,
    "accuracy": 73.2,
    "decisive_retrieved": 82.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 58.6,
    "strict_lenient": 43.1,
    "pivot_retrieved": 44.3,
    "corroborating_given_one": 32.1,
    "sound_both_pivots": 12.7,
    "rarest_followup": 29.4,
    "clearing_retrieved": 14.6,
    "neglect": 41.7,
    "keeps_first": 49.4,
    "both_suspects_queried": 55.2,
    "gives_answer": 97.2,
    "reaches_answer_request": 0.0,
    "searches_median": 9
   },
   "ci": {
    "sound": [
     57.6,
     69.6
    ],
    "strict_sound": [
     31.6,
     43.6
    ],
    "accuracy": [
     67.3,
     78.3
    ],
    "decisive_retrieved": [
     77.3,
     86.8
    ],
    "strict_given_sound": [
     50.8,
     66.0
    ],
    "strict_lenient": [
     37.1,
     49.3
    ],
    "pivot_retrieved": [
     38.2,
     50.6
    ],
    "corroborating_given_one": [
     24.1,
     41.4
    ],
    "sound_both_pivots": [
     8.4,
     18.9
    ],
    "rarest_followup": [
     21.6,
     38.5
    ],
    "clearing_retrieved": [
     10.8,
     19.6
    ],
    "neglect": [
     24.5,
     61.2
    ],
    "keeps_first": [
     38.8,
     60.0
    ],
    "both_suspects_queried": [
     48.9,
     61.3
    ],
    "gives_answer": [
     94.2,
     98.6
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 203,
    "strict_given_sound": 157,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 109,
    "sound_both_pivots": 157,
    "rarest_followup": 109,
    "clearing_retrieved": 246,
    "neglect": 24,
    "keeps_first": 81,
    "both_suspects_queried": 241,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 60.6,
    "strict_sound": 22.5,
    "accuracy": 73.9,
    "decisive_retrieved": 81.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 37.1,
    "strict_lenient": 29.7,
    "pivot_retrieved": 51.0,
    "corroborating_given_one": 45.7,
    "sound_both_pivots": 24.5,
    "rarest_followup": 18.1,
    "clearing_retrieved": 23.3,
    "neglect": 26.7,
    "keeps_first": 37.5,
    "both_suspects_queried": 54.8,
    "gives_answer": 95.2,
    "reaches_answer_request": 0.0,
    "searches_median": 13
   },
   "ci": {
    "sound": [
     54.5,
     66.5
    ],
    "strict_sound": [
     17.7,
     28.1
    ],
    "accuracy": [
     68.1,
     79.0
    ],
    "decisive_retrieved": [
     76.2,
     85.9
    ],
    "strict_given_sound": [
     29.8,
     45.0
    ],
    "strict_lenient": [
     24.4,
     35.7
    ],
    "pivot_retrieved": [
     44.8,
     57.2
    ],
    "corroborating_given_one": [
     37.3,
     54.3
    ],
    "sound_both_pivots": [
     18.3,
     31.9
    ],
    "rarest_followup": [
     12.4,
     25.7
    ],
    "clearing_retrieved": [
     18.5,
     28.9
    ],
    "neglect": [
     16.0,
     41.0
    ],
    "keeps_first": [
     27.7,
     48.5
    ],
    "both_suspects_queried": [
     48.5,
     60.9
    ],
    "gives_answer": [
     91.8,
     97.2
    ],
    "reaches_answer_request": [
     -0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 203,
    "strict_given_sound": 151,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 127,
    "sound_both_pivots": 151,
    "rarest_followup": 127,
    "clearing_retrieved": 249,
    "neglect": 45,
    "keeps_first": 80,
    "both_suspects_queried": 241,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 55.2,
    "strict_sound": 35.6,
    "accuracy": 68.0,
    "decisive_retrieved": 73.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 64.5,
    "strict_lenient": 37.2,
    "pivot_retrieved": 28.8,
    "corroborating_given_one": 27.8,
    "sound_both_pivots": 8.0,
    "rarest_followup": 6.9,
    "clearing_retrieved": 8.8,
    "neglect": 44.4,
    "keeps_first": 65.5,
    "both_suspects_queried": 91.1,
    "gives_answer": 96.4,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     49.0,
     61.2
    ],
    "strict_sound": [
     29.9,
     41.7
    ],
    "accuracy": [
     62.0,
     73.5
    ],
    "decisive_retrieved": [
     67.8,
     78.7
    ],
    "strict_given_sound": [
     56.2,
     72.0
    ],
    "strict_lenient": [
     31.4,
     43.3
    ],
    "pivot_retrieved": [
     23.5,
     34.7
    ],
    "corroborating_given_one": [
     18.8,
     39.0
    ],
    "sound_both_pivots": [
     4.5,
     13.7
    ],
    "rarest_followup": [
     3.0,
     15.2
    ],
    "clearing_retrieved": [
     5.9,
     13.0
    ],
    "neglect": [
     18.9,
     73.3
    ],
    "keeps_first": [
     55.1,
     74.7
    ],
    "both_suspects_queried": [
     86.8,
     94.0
    ],
    "gives_answer": [
     93.3,
     98.1
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 184,
    "strict_given_sound": 138,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 72,
    "sound_both_pivots": 138,
    "rarest_followup": 72,
    "clearing_retrieved": 250,
    "neglect": 9,
    "keeps_first": 87,
    "both_suspects_queried": 246,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 61.7,
    "strict_sound": 35.2,
    "accuracy": 73.2,
    "decisive_retrieved": 82.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 57.0,
    "strict_lenient": 40.3,
    "pivot_retrieved": 47.5,
    "corroborating_given_one": 41.7,
    "sound_both_pivots": 16.6,
    "rarest_followup": 27.9,
    "clearing_retrieved": 19.9,
    "neglect": 34.7,
    "keeps_first": 48.1,
    "both_suspects_queried": 68.4,
    "gives_answer": 97.0,
    "reaches_answer_request": 0.1,
    "searches_median": 12
   },
   "ci": {
    "sound": [
     58.9,
     64.4
    ],
    "strict_sound": [
     32.6,
     37.9
    ],
    "accuracy": [
     70.7,
     75.6
    ],
    "decisive_retrieved": [
     80.7,
     84.9
    ],
    "strict_given_sound": [
     53.5,
     60.5
    ],
    "strict_lenient": [
     37.6,
     43.0
    ],
    "pivot_retrieved": [
     44.8,
     50.3
    ],
    "corroborating_given_one": [
     37.7,
     45.7
    ],
    "sound_both_pivots": [
     14.2,
     19.5
    ],
    "rarest_followup": [
     24.4,
     31.7
    ],
    "clearing_retrieved": [
     17.8,
     22.2
    ],
    "neglect": [
     28.0,
     42.1
    ],
    "keeps_first": [
     43.2,
     53.0
    ],
    "both_suspects_queried": [
     65.8,
     71.0
    ],
    "gives_answer": [
     95.9,
     97.8
    ],
    "reaches_answer_request": [
     0.0,
     0.5
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 1026,
    "strict_given_sound": 763,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 588,
    "sound_both_pivots": 763,
    "rarest_followup": 588,
    "clearing_retrieved": 1237,
    "neglect": 170,
    "keeps_first": 395,
    "both_suspects_queried": 1217,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 59.3,
    "strict_sound": 32.7,
    "accuracy": 69.0,
    "decisive_retrieved": 90.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 55.1,
    "strict_lenient": 39.9,
    "pivot_retrieved": 63.7,
    "corroborating_given_one": 48.7,
    "sound_both_pivots": 13.6,
    "rarest_followup": 33.5,
    "clearing_retrieved": 33.1,
    "neglect": 31.7,
    "keeps_first": 47.5,
    "both_suspects_queried": 77.7,
    "gives_answer": 95.6,
    "reaches_answer_request": 80.2,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     53.1,
     65.2
    ],
    "strict_sound": [
     27.1,
     38.7
    ],
    "accuracy": [
     62.9,
     74.4
    ],
    "decisive_retrieved": [
     86.0,
     93.4
    ],
    "strict_given_sound": [
     47.0,
     62.9
    ],
    "strict_lenient": [
     34.0,
     46.1
    ],
    "pivot_retrieved": [
     57.6,
     69.4
    ],
    "corroborating_given_one": [
     41.1,
     56.5
    ],
    "sound_both_pivots": [
     9.0,
     20.1
    ],
    "rarest_followup": [
     26.7,
     41.2
    ],
    "clearing_retrieved": [
     27.5,
     39.1
    ],
    "neglect": [
     21.6,
     44.0
    ],
    "keeps_first": [
     36.9,
     58.3
    ],
    "both_suspects_queried": [
     72.1,
     82.5
    ],
    "gives_answer": [
     92.2,
     97.5
    ],
    "reaches_answer_request": [
     74.8,
     84.7
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 224,
    "strict_given_sound": 147,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 158,
    "sound_both_pivots": 147,
    "rarest_followup": 158,
    "clearing_retrieved": 248,
    "neglect": 63,
    "keeps_first": 80,
    "both_suspects_queried": 247,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 59.8,
    "strict_sound": 34.0,
    "accuracy": 71.7,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 56.8,
    "strict_lenient": 42.6,
    "pivot_retrieved": 63.5,
    "corroborating_given_one": 41.9,
    "sound_both_pivots": 17.8,
    "rarest_followup": 21.3,
    "clearing_retrieved": 29.5,
    "neglect": 39.6,
    "keeps_first": 40.3,
    "both_suspects_queried": 76.3,
    "gives_answer": 92.6,
    "reaches_answer_request": 96.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     53.6,
     65.8
    ],
    "strict_sound": [
     28.4,
     40.2
    ],
    "accuracy": [
     65.8,
     77.0
    ],
    "decisive_retrieved": [
     84.4,
     92.3
    ],
    "strict_given_sound": [
     48.7,
     64.6
    ],
    "strict_lenient": [
     36.6,
     48.9
    ],
    "pivot_retrieved": [
     57.3,
     69.3
    ],
    "corroborating_given_one": [
     34.5,
     49.8
    ],
    "sound_both_pivots": [
     12.5,
     24.8
    ],
    "rarest_followup": [
     15.6,
     28.4
    ],
    "clearing_retrieved": [
     24.1,
     35.5
    ],
    "neglect": [
     27.0,
     53.7
    ],
    "keeps_first": [
     29.7,
     51.8
    ],
    "both_suspects_queried": [
     70.5,
     81.2
    ],
    "gives_answer": [
     88.6,
     95.3
    ],
    "reaches_answer_request": [
     93.7,
     98.3
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 217,
    "strict_given_sound": 146,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 155,
    "sound_both_pivots": 146,
    "rarest_followup": 155,
    "clearing_retrieved": 244,
    "neglect": 48,
    "keeps_first": 72,
    "both_suspects_queried": 240,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 70.3,
    "strict_sound": 41.9,
    "accuracy": 76.0,
    "decisive_retrieved": 94.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 59.5,
    "strict_lenient": 56.9,
    "pivot_retrieved": 62.2,
    "corroborating_given_one": 43.1,
    "sound_both_pivots": 17.3,
    "rarest_followup": 26.8,
    "clearing_retrieved": 24.0,
    "neglect": 36.2,
    "keeps_first": 36.0,
    "both_suspects_queried": 69.3,
    "gives_answer": 95.5,
    "reaches_answer_request": 96.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     64.3,
     75.7
    ],
    "strict_sound": [
     35.9,
     48.1
    ],
    "accuracy": [
     70.3,
     80.9
    ],
    "decisive_retrieved": [
     91.2,
     96.9
    ],
    "strict_given_sound": [
     52.1,
     66.6
    ],
    "strict_lenient": [
     50.7,
     62.9
    ],
    "pivot_retrieved": [
     56.0,
     68.0
    ],
    "corroborating_given_one": [
     35.6,
     51.1
    ],
    "sound_both_pivots": [
     12.4,
     23.7
    ],
    "rarest_followup": [
     20.4,
     34.3
    ],
    "clearing_retrieved": [
     19.1,
     29.7
    ],
    "neglect": [
     24.0,
     50.5
    ],
    "keeps_first": [
     26.1,
     47.3
    ],
    "both_suspects_queried": [
     63.2,
     74.7
    ],
    "gives_answer": [
     92.2,
     97.5
    ],
    "reaches_answer_request": [
     93.7,
     98.3
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 233,
    "strict_given_sound": 173,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 153,
    "sound_both_pivots": 173,
    "rarest_followup": 153,
    "clearing_retrieved": 246,
    "neglect": 47,
    "keeps_first": 75,
    "both_suspects_queried": 244,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 50.2,
    "strict_sound": 14.9,
    "accuracy": 63.5,
    "decisive_retrieved": 85.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 29.6,
    "strict_lenient": 18.1,
    "pivot_retrieved": 61.8,
    "corroborating_given_one": 41.6,
    "sound_both_pivots": 18.4,
    "rarest_followup": 15.6,
    "clearing_retrieved": 30.1,
    "neglect": 28.0,
    "keeps_first": 41.3,
    "both_suspects_queried": 74.6,
    "gives_answer": 88.8,
    "reaches_answer_request": 85.1,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     44.0,
     56.4
    ],
    "strict_sound": [
     11.0,
     19.8
    ],
    "accuracy": [
     57.3,
     69.2
    ],
    "decisive_retrieved": [
     80.2,
     89.0
    ],
    "strict_given_sound": [
     22.3,
     38.1
    ],
    "strict_lenient": [
     13.8,
     23.3
    ],
    "pivot_retrieved": [
     55.7,
     67.7
    ],
    "corroborating_given_one": [
     34.1,
     49.5
    ],
    "sound_both_pivots": [
     12.6,
     26.1
    ],
    "rarest_followup": [
     10.7,
     22.1
    ],
    "clearing_retrieved": [
     24.8,
     36.1
    ],
    "neglect": [
     17.5,
     41.7
    ],
    "keeps_first": [
     31.1,
     52.2
    ],
    "both_suspects_queried": [
     68.7,
     79.7
    ],
    "gives_answer": [
     84.2,
     92.1
    ],
    "reaches_answer_request": [
     80.2,
     89.0
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 212,
    "strict_given_sound": 125,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 154,
    "sound_both_pivots": 125,
    "rarest_followup": 154,
    "clearing_retrieved": 249,
    "neglect": 50,
    "keeps_first": 80,
    "both_suspects_queried": 236,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 66.8,
    "strict_sound": 45.2,
    "accuracy": 73.6,
    "decisive_retrieved": 91.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 67.7,
    "strict_lenient": 52.4,
    "pivot_retrieved": 54.4,
    "corroborating_given_one": 45.6,
    "sound_both_pivots": 10.2,
    "rarest_followup": 16.9,
    "clearing_retrieved": 23.6,
    "neglect": 35.3,
    "keeps_first": 40.9,
    "both_suspects_queried": 97.2,
    "gives_answer": 96.8,
    "reaches_answer_request": 66.4,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     60.7,
     72.3
    ],
    "strict_sound": [
     39.1,
     51.4
    ],
    "accuracy": [
     67.8,
     78.7
    ],
    "decisive_retrieved": [
     87.5,
     94.4
    ],
    "strict_given_sound": [
     60.2,
     74.3
    ],
    "strict_lenient": [
     46.2,
     58.5
    ],
    "pivot_retrieved": [
     48.2,
     60.5
    ],
    "corroborating_given_one": [
     37.5,
     54.0
    ],
    "sound_both_pivots": [
     6.5,
     15.7
    ],
    "rarest_followup": [
     11.5,
     24.1
    ],
    "clearing_retrieved": [
     18.8,
     29.2
    ],
    "neglect": [
     21.5,
     52.1
    ],
    "keeps_first": [
     31.2,
     51.4
    ],
    "both_suspects_queried": [
     94.3,
     98.6
    ],
    "gives_answer": [
     93.8,
     98.4
    ],
    "reaches_answer_request": [
     60.3,
     72.0
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 229,
    "strict_given_sound": 167,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 136,
    "sound_both_pivots": 167,
    "rarest_followup": 136,
    "clearing_retrieved": 250,
    "neglect": 34,
    "keeps_first": 88,
    "both_suspects_queried": 250,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 61.3,
    "strict_sound": 33.7,
    "accuracy": 70.7,
    "decisive_retrieved": 90.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 55.0,
    "strict_lenient": 42.0,
    "pivot_retrieved": 61.1,
    "corroborating_given_one": 44.2,
    "sound_both_pivots": 15.3,
    "rarest_followup": 23.0,
    "clearing_retrieved": 28.1,
    "neglect": 33.9,
    "keeps_first": 41.3,
    "both_suspects_queried": 79.1,
    "gives_answer": 93.9,
    "reaches_answer_request": 85.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     58.5,
     64.0
    ],
    "strict_sound": [
     31.1,
     36.4
    ],
    "accuracy": [
     68.1,
     73.2
    ],
    "decisive_retrieved": [
     88.3,
     91.7
    ],
    "strict_given_sound": [
     51.5,
     58.5
    ],
    "strict_lenient": [
     39.2,
     44.7
    ],
    "pivot_retrieved": [
     58.4,
     63.8
    ],
    "corroborating_given_one": [
     40.7,
     47.7
    ],
    "sound_both_pivots": [
     12.9,
     18.0
    ],
    "rarest_followup": [
     20.2,
     26.1
    ],
    "clearing_retrieved": [
     25.6,
     30.6
    ],
    "neglect": [
     28.2,
     40.1
    ],
    "keeps_first": [
     36.5,
     46.2
    ],
    "both_suspects_queried": [
     76.8,
     81.3
    ],
    "gives_answer": [
     92.4,
     95.1
    ],
    "reaches_answer_request": [
     82.9,
     86.8
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 1115,
    "strict_given_sound": 758,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 756,
    "sound_both_pivots": 758,
    "rarest_followup": 756,
    "clearing_retrieved": 1237,
    "neglect": 242,
    "keeps_first": 395,
    "both_suspects_queried": 1217,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 62.5,
    "strict_sound": 34.3,
    "accuracy": 81.0,
    "decisive_retrieved": 78.2,
    "first_decisive_search_median": 2,
    "strict_given_sound": 54.8,
    "strict_lenient": 37.5,
    "pivot_retrieved": 41.1,
    "corroborating_given_one": 39.2,
    "sound_both_pivots": 14.2,
    "rarest_followup": 42.2,
    "clearing_retrieved": 16.1,
    "neglect": 25.9,
    "keeps_first": 54.5,
    "both_suspects_queried": 42.6,
    "gives_answer": 97.6,
    "reaches_answer_request": 0.4,
    "searches_median": 7
   },
   "ci": {
    "sound": [
     56.3,
     68.3
    ],
    "strict_sound": [
     28.6,
     40.4
    ],
    "accuracy": [
     75.7,
     85.4
    ],
    "decisive_retrieved": [
     72.7,
     82.9
    ],
    "strict_given_sound": [
     47.0,
     62.5
    ],
    "strict_lenient": [
     31.7,
     43.7
    ],
    "pivot_retrieved": [
     35.2,
     47.3
    ],
    "corroborating_given_one": [
     30.3,
     48.9
    ],
    "sound_both_pivots": [
     9.6,
     20.6
    ],
    "rarest_followup": [
     33.0,
     51.9
    ],
    "clearing_retrieved": [
     12.1,
     21.2
    ],
    "neglect": [
     13.2,
     44.7
    ],
    "keeps_first": [
     38.0,
     70.2
    ],
    "both_suspects_queried": [
     36.6,
     48.9
    ],
    "gives_answer": [
     94.8,
     98.9
    ],
    "reaches_answer_request": [
     0.1,
     2.2
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 194,
    "strict_given_sound": 155,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 102,
    "sound_both_pivots": 155,
    "rarest_followup": 102,
    "clearing_retrieved": 248,
    "neglect": 27,
    "keeps_first": 33,
    "both_suspects_queried": 244,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 57.4,
    "strict_sound": 30.7,
    "accuracy": 70.5,
    "decisive_retrieved": 84.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 53.6,
    "strict_lenient": 33.6,
    "pivot_retrieved": 48.8,
    "corroborating_given_one": 37.0,
    "sound_both_pivots": 18.6,
    "rarest_followup": 29.4,
    "clearing_retrieved": 22.1,
    "neglect": 21.6,
    "keeps_first": 39.6,
    "both_suspects_queried": 66.5,
    "gives_answer": 86.1,
    "reaches_answer_request": 0.8,
    "searches_median": 10.5
   },
   "ci": {
    "sound": [
     51.1,
     63.4
    ],
    "strict_sound": [
     25.3,
     36.8
    ],
    "accuracy": [
     64.5,
     75.9
    ],
    "decisive_retrieved": [
     79.8,
     88.8
    ],
    "strict_given_sound": [
     45.3,
     61.6
    ],
    "strict_lenient": [
     28.0,
     39.7
    ],
    "pivot_retrieved": [
     42.6,
     55.0
    ],
    "corroborating_given_one": [
     28.8,
     45.9
    ],
    "sound_both_pivots": [
     13.0,
     25.8
    ],
    "rarest_followup": [
     22.0,
     38.1
    ],
    "clearing_retrieved": [
     17.4,
     27.7
    ],
    "neglect": [
     11.4,
     37.2
    ],
    "keeps_first": [
     27.6,
     53.1
    ],
    "both_suspects_queried": [
     60.3,
     72.2
    ],
    "gives_answer": [
     81.2,
     89.9
    ],
    "reaches_answer_request": [
     0.2,
     2.9
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 207,
    "strict_given_sound": 140,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 119,
    "sound_both_pivots": 140,
    "rarest_followup": 119,
    "clearing_retrieved": 244,
    "neglect": 37,
    "keeps_first": 53,
    "both_suspects_queried": 239,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 61.0,
    "strict_sound": 36.2,
    "accuracy": 76.4,
    "decisive_retrieved": 78.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 59.3,
    "strict_lenient": 40.2,
    "pivot_retrieved": 41.5,
    "corroborating_given_one": 34.3,
    "sound_both_pivots": 10.7,
    "rarest_followup": 32.4,
    "clearing_retrieved": 16.3,
    "neglect": 25.0,
    "keeps_first": 46.9,
    "both_suspects_queried": 46.2,
    "gives_answer": 95.5,
    "reaches_answer_request": 3.3,
    "searches_median": 20
   },
   "ci": {
    "sound": [
     54.8,
     66.9
    ],
    "strict_sound": [
     30.4,
     42.4
    ],
    "accuracy": [
     70.7,
     81.3
    ],
    "decisive_retrieved": [
     72.9,
     83.1
    ],
    "strict_given_sound": [
     51.3,
     66.9
    ],
    "strict_lenient": [
     34.3,
     46.5
    ],
    "pivot_retrieved": [
     35.5,
     47.7
    ],
    "corroborating_given_one": [
     25.8,
     43.9
    ],
    "sound_both_pivots": [
     6.7,
     16.6
    ],
    "rarest_followup": [
     24.1,
     41.9
    ],
    "clearing_retrieved": [
     12.2,
     21.4
    ],
    "neglect": [
     12.0,
     44.9
    ],
    "keeps_first": [
     36.4,
     57.7
    ],
    "both_suspects_queried": [
     39.9,
     52.6
    ],
    "gives_answer": [
     92.2,
     97.5
    ],
    "reaches_answer_request": [
     1.7,
     6.3
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 193,
    "strict_given_sound": 150,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 102,
    "sound_both_pivots": 150,
    "rarest_followup": 102,
    "clearing_retrieved": 246,
    "neglect": 24,
    "keeps_first": 81,
    "both_suspects_queried": 234,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 56.6,
    "strict_sound": 21.3,
    "accuracy": 74.7,
    "decisive_retrieved": 83.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 37.6,
    "strict_lenient": 22.9,
    "pivot_retrieved": 53.0,
    "corroborating_given_one": 46.2,
    "sound_both_pivots": 23.4,
    "rarest_followup": 20.5,
    "clearing_retrieved": 24.5,
    "neglect": 18.2,
    "keeps_first": 30.6,
    "both_suspects_queried": 52.7,
    "gives_answer": 89.6,
    "reaches_answer_request": 2.8,
    "searches_median": 18
   },
   "ci": {
    "sound": [
     50.4,
     62.6
    ],
    "strict_sound": [
     16.7,
     26.8
    ],
    "accuracy": [
     69.0,
     79.7
    ],
    "decisive_retrieved": [
     78.0,
     87.3
    ],
    "strict_given_sound": [
     30.0,
     45.8
    ],
    "strict_lenient": [
     18.1,
     28.5
    ],
    "pivot_retrieved": [
     46.8,
     59.1
    ],
    "corroborating_given_one": [
     37.9,
     54.7
    ],
    "sound_both_pivots": [
     17.2,
     31.0
    ],
    "rarest_followup": [
     14.5,
     28.1
    ],
    "clearing_retrieved": [
     19.6,
     30.2
    ],
    "neglect": [
     9.5,
     32.0
    ],
    "keeps_first": [
     21.1,
     42.0
    ],
    "both_suspects_queried": [
     46.4,
     58.9
    ],
    "gives_answer": [
     85.1,
     92.8
    ],
    "reaches_answer_request": [
     1.4,
     5.7
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 207,
    "strict_given_sound": 141,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 132,
    "sound_both_pivots": 141,
    "rarest_followup": 132,
    "clearing_retrieved": 249,
    "neglect": 44,
    "keeps_first": 72,
    "both_suspects_queried": 241,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 68.8,
    "strict_sound": 47.6,
    "accuracy": 76.0,
    "decisive_retrieved": 84.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 69.2,
    "strict_lenient": 52.0,
    "pivot_retrieved": 38.4,
    "corroborating_given_one": 35.4,
    "sound_both_pivots": 10.5,
    "rarest_followup": 18.8,
    "clearing_retrieved": 14.4,
    "neglect": 38.1,
    "keeps_first": 48.9,
    "both_suspects_queried": 95.2,
    "gives_answer": 98.4,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     62.8,
     74.2
    ],
    "strict_sound": [
     41.5,
     53.8
    ],
    "accuracy": [
     70.3,
     80.9
    ],
    "decisive_retrieved": [
     78.9,
     88.0
    ],
    "strict_given_sound": [
     61.9,
     75.6
    ],
    "strict_lenient": [
     45.8,
     58.1
    ],
    "pivot_retrieved": [
     32.6,
     44.6
    ],
    "corroborating_given_one": [
     26.6,
     45.4
    ],
    "sound_both_pivots": [
     6.7,
     15.9
    ],
    "rarest_followup": [
     12.2,
     27.7
    ],
    "clearing_retrieved": [
     10.6,
     19.3
    ],
    "neglect": [
     20.8,
     59.1
    ],
    "keeps_first": [
     38.8,
     59.0
    ],
    "both_suspects_queried": [
     91.7,
     97.2
    ],
    "gives_answer": [
     96.0,
     99.4
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 210,
    "strict_given_sound": 172,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 96,
    "sound_both_pivots": 172,
    "rarest_followup": 96,
    "clearing_retrieved": 250,
    "neglect": 21,
    "keeps_first": 90,
    "both_suspects_queried": 248,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 61.3,
    "strict_sound": 34.0,
    "accuracy": 75.7,
    "decisive_retrieved": 81.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 55.5,
    "strict_lenient": 37.3,
    "pivot_retrieved": 44.5,
    "corroborating_given_one": 38.8,
    "sound_both_pivots": 15.2,
    "rarest_followup": 28.3,
    "clearing_retrieved": 18.7,
    "neglect": 24.2,
    "keeps_first": 43.5,
    "both_suspects_queried": 60.9,
    "gives_answer": 93.5,
    "reaches_answer_request": 1.5,
    "searches_median": 12
   },
   "ci": {
    "sound": [
     58.5,
     64.0
    ],
    "strict_sound": [
     31.4,
     36.7
    ],
    "accuracy": [
     73.3,
     78.1
    ],
    "decisive_retrieved": [
     79.5,
     83.8
    ],
    "strict_given_sound": [
     52.0,
     59.0
    ],
    "strict_lenient": [
     34.6,
     40.0
    ],
    "pivot_retrieved": [
     41.8,
     47.3
    ],
    "corroborating_given_one": [
     34.9,
     43.0
    ],
    "sound_both_pivots": [
     12.8,
     17.9
    ],
    "rarest_followup": [
     24.7,
     32.2
    ],
    "clearing_retrieved": [
     16.6,
     20.9
    ],
    "neglect": [
     18.1,
     31.5
    ],
    "keeps_first": [
     38.2,
     48.9
    ],
    "both_suspects_queried": [
     58.1,
     63.6
    ],
    "gives_answer": [
     91.9,
     94.7
    ],
    "reaches_answer_request": [
     0.9,
     2.3
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 1011,
    "strict_given_sound": 758,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 551,
    "sound_both_pivots": 758,
    "rarest_followup": 551,
    "clearing_retrieved": 1237,
    "neglect": 153,
    "keeps_first": 329,
    "both_suspects_queried": 1206,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 63.3,
    "strict_sound": 43.5,
    "accuracy": 71.0,
    "decisive_retrieved": 91.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 68.8,
    "strict_lenient": 50.8,
    "pivot_retrieved": 66.9,
    "corroborating_given_one": 54.2,
    "sound_both_pivots": 17.2,
    "rarest_followup": 38.6,
    "clearing_retrieved": 37.1,
    "neglect": 19.4,
    "keeps_first": 28.2,
    "both_suspects_queried": 71.8,
    "gives_answer": 83.5,
    "reaches_answer_request": 91.1,
    "searches_median": 49
   },
   "ci": {
    "sound": [
     57.1,
     69.1
    ],
    "strict_sound": [
     37.5,
     49.8
    ],
    "accuracy": [
     65.0,
     76.3
    ],
    "decisive_retrieved": [
     86.9,
     94.1
    ],
    "strict_given_sound": [
     61.2,
     75.5
    ],
    "strict_lenient": [
     44.6,
     57.0
    ],
    "pivot_retrieved": [
     60.9,
     72.5
    ],
    "corroborating_given_one": [
     46.6,
     61.6
    ],
    "sound_both_pivots": [
     12.1,
     23.9
    ],
    "rarest_followup": [
     31.5,
     46.1
    ],
    "clearing_retrieved": [
     31.3,
     43.3
    ],
    "neglect": [
     12.0,
     30.0
    ],
    "keeps_first": [
     19.8,
     38.6
    ],
    "both_suspects_queried": [
     65.9,
     77.0
    ],
    "gives_answer": [
     78.3,
     87.6
    ],
    "reaches_answer_request": [
     86.9,
     94.1
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 226,
    "strict_given_sound": 157,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 166,
    "sound_both_pivots": 157,
    "rarest_followup": 166,
    "clearing_retrieved": 248,
    "neglect": 72,
    "keeps_first": 85,
    "both_suspects_queried": 248,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 69.7,
    "strict_sound": 48.0,
    "accuracy": 76.2,
    "decisive_retrieved": 93.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 68.8,
    "strict_lenient": 57.0,
    "pivot_retrieved": 66.4,
    "corroborating_given_one": 50.6,
    "sound_both_pivots": 22.9,
    "rarest_followup": 37.0,
    "clearing_retrieved": 36.5,
    "neglect": 12.5,
    "keeps_first": 29.2,
    "both_suspects_queried": 82.4,
    "gives_answer": 88.9,
    "reaches_answer_request": 82.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     63.6,
     75.1
    ],
    "strict_sound": [
     41.8,
     54.2
    ],
    "accuracy": [
     70.5,
     81.1
    ],
    "decisive_retrieved": [
     89.1,
     95.6
    ],
    "strict_given_sound": [
     61.5,
     75.3
    ],
    "strict_lenient": [
     50.7,
     63.0
    ],
    "pivot_retrieved": [
     60.3,
     72.0
    ],
    "corroborating_given_one": [
     43.0,
     58.2
    ],
    "sound_both_pivots": [
     17.3,
     29.8
    ],
    "rarest_followup": [
     30.0,
     44.7
    ],
    "clearing_retrieved": [
     30.7,
     42.7
    ],
    "neglect": [
     6.5,
     22.8
    ],
    "keeps_first": [
     19.9,
     40.5
    ],
    "both_suspects_queried": [
     77.1,
     86.6
    ],
    "gives_answer": [
     84.4,
     92.3
    ],
    "reaches_answer_request": [
     76.7,
     86.3
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 227,
    "strict_given_sound": 170,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 162,
    "sound_both_pivots": 170,
    "rarest_followup": 162,
    "clearing_retrieved": 244,
    "neglect": 64,
    "keeps_first": 72,
    "both_suspects_queried": 244,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 28.0,
    "strict_sound": 20.7,
    "accuracy": 29.7,
    "decisive_retrieved": 90.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 73.9,
    "strict_lenient": 24.4,
    "pivot_retrieved": 61.0,
    "corroborating_given_one": 40.0,
    "sound_both_pivots": 21.7,
    "rarest_followup": 34.7,
    "clearing_retrieved": 26.8,
    "neglect": 2.2,
    "keeps_first": 7.3,
    "both_suspects_queried": 67.8,
    "gives_answer": 32.5,
    "reaches_answer_request": 23.6,
    "searches_median": 40
   },
   "ci": {
    "sound": [
     22.8,
     34.0
    ],
    "strict_sound": [
     16.1,
     26.2
    ],
    "accuracy": [
     24.3,
     35.7
    ],
    "decisive_retrieved": [
     86.4,
     93.7
    ],
    "strict_given_sound": [
     62.5,
     82.8
    ],
    "strict_lenient": [
     19.4,
     30.1
    ],
    "pivot_retrieved": [
     54.8,
     66.9
    ],
    "corroborating_given_one": [
     32.5,
     48.0
    ],
    "sound_both_pivots": [
     13.6,
     32.8
    ],
    "rarest_followup": [
     27.5,
     42.6
    ],
    "clearing_retrieved": [
     21.7,
     32.7
    ],
    "neglect": [
     0.4,
     11.6
    ],
    "keeps_first": [
     3.4,
     15.1
    ],
    "both_suspects_queried": [
     61.7,
     73.3
    ],
    "gives_answer": [
     27.0,
     38.6
    ],
    "reaches_answer_request": [
     18.7,
     29.3
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 223,
    "strict_given_sound": 69,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 150,
    "sound_both_pivots": 69,
    "rarest_followup": 150,
    "clearing_retrieved": 246,
    "neglect": 45,
    "keeps_first": 82,
    "both_suspects_queried": 245,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 58.6,
    "strict_sound": 26.1,
    "accuracy": 73.5,
    "decisive_retrieved": 85.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 44.5,
    "strict_lenient": 31.7,
    "pivot_retrieved": 64.7,
    "corroborating_given_one": 50.3,
    "sound_both_pivots": 28.1,
    "rarest_followup": 23.0,
    "clearing_retrieved": 36.1,
    "neglect": 8.2,
    "keeps_first": 30.2,
    "both_suspects_queried": 58.3,
    "gives_answer": 86.3,
    "reaches_answer_request": 93.6,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     52.4,
     64.6
    ],
    "strict_sound": [
     21.0,
     31.9
    ],
    "accuracy": [
     67.7,
     78.6
    ],
    "decisive_retrieved": [
     80.6,
     89.4
    ],
    "strict_given_sound": [
     36.7,
     52.6
    ],
    "strict_lenient": [
     26.3,
     37.7
    ],
    "pivot_retrieved": [
     58.5,
     70.3
    ],
    "corroborating_given_one": [
     42.7,
     57.9
    ],
    "sound_both_pivots": [
     21.4,
     35.9
    ],
    "rarest_followup": [
     17.2,
     30.1
    ],
    "clearing_retrieved": [
     30.4,
     42.3
    ],
    "neglect": [
     3.6,
     17.8
    ],
    "keeps_first": [
     20.2,
     42.4
    ],
    "both_suspects_queried": [
     51.6,
     64.6
    ],
    "gives_answer": [
     81.5,
     90.1
    ],
    "reaches_answer_request": [
     89.8,
     96.0
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 213,
    "strict_given_sound": 146,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 161,
    "sound_both_pivots": 146,
    "rarest_followup": 161,
    "clearing_retrieved": 249,
    "neglect": 61,
    "keeps_first": 63,
    "both_suspects_queried": 218,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 73.2,
    "strict_sound": 49.6,
    "accuracy": 76.8,
    "decisive_retrieved": 98.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 67.8,
    "strict_lenient": 69.6,
    "pivot_retrieved": 68.8,
    "corroborating_given_one": 58.7,
    "sound_both_pivots": 23.0,
    "rarest_followup": 30.8,
    "clearing_retrieved": 36.8,
    "neglect": 7.7,
    "keeps_first": 14.0,
    "both_suspects_queried": 92.8,
    "gives_answer": 87.2,
    "reaches_answer_request": 51.2,
    "searches_median": 40
   },
   "ci": {
    "sound": [
     67.4,
     78.3
    ],
    "strict_sound": [
     43.5,
     55.8
    ],
    "accuracy": [
     71.2,
     81.6
    ],
    "decisive_retrieved": [
     95.4,
     99.1
    ],
    "strict_given_sound": [
     60.7,
     74.1
    ],
    "strict_lenient": [
     63.6,
     75.0
    ],
    "pivot_retrieved": [
     62.8,
     74.2
    ],
    "corroborating_given_one": [
     51.3,
     65.8
    ],
    "sound_both_pivots": [
     17.5,
     29.6
    ],
    "rarest_followup": [
     24.4,
     38.1
    ],
    "clearing_retrieved": [
     31.1,
     42.9
    ],
    "neglect": [
     3.6,
     15.8
    ],
    "keeps_first": [
     7.3,
     25.3
    ],
    "both_suspects_queried": [
     88.9,
     95.4
    ],
    "gives_answer": [
     82.5,
     90.8
    ],
    "reaches_answer_request": [
     45.0,
     57.3
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 245,
    "strict_given_sound": 183,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 172,
    "sound_both_pivots": 183,
    "rarest_followup": 172,
    "clearing_retrieved": 250,
    "neglect": 78,
    "keeps_first": 57,
    "both_suspects_queried": 250,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 58.6,
    "strict_sound": 37.6,
    "accuracy": 65.5,
    "decisive_retrieved": 91.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 64.1,
    "strict_lenient": 46.7,
    "pivot_retrieved": 65.6,
    "corroborating_given_one": 51.0,
    "sound_both_pivots": 22.6,
    "rarest_followup": 32.8,
    "clearing_retrieved": 34.7,
    "neglect": 10.6,
    "keeps_first": 21.7,
    "both_suspects_queried": 75.0,
    "gives_answer": 75.7,
    "reaches_answer_request": 68.3,
    "searches_median": 49
   },
   "ci": {
    "sound": [
     55.8,
     61.3
    ],
    "strict_sound": [
     34.9,
     40.3
    ],
    "accuracy": [
     62.8,
     68.1
    ],
    "decisive_retrieved": [
     90.0,
     93.1
    ],
    "strict_given_sound": [
     60.6,
     67.5
    ],
    "strict_lenient": [
     44.0,
     49.5
    ],
    "pivot_retrieved": [
     62.9,
     68.2
    ],
    "corroborating_given_one": [
     47.6,
     54.5
    ],
    "sound_both_pivots": [
     19.7,
     25.8
    ],
    "rarest_followup": [
     29.7,
     36.1
    ],
    "clearing_retrieved": [
     32.1,
     37.4
    ],
    "neglect": [
     7.7,
     14.5
    ],
    "keeps_first": [
     17.8,
     26.3
    ],
    "both_suspects_queried": [
     72.5,
     77.4
    ],
    "gives_answer": [
     73.3,
     78.1
    ],
    "reaches_answer_request": [
     65.7,
     70.8
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 1134,
    "strict_given_sound": 725,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 811,
    "sound_both_pivots": 725,
    "rarest_followup": 811,
    "clearing_retrieved": 1237,
    "neglect": 320,
    "keeps_first": 359,
    "both_suspects_queried": 1205,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 58.9,
    "strict_sound": 35.5,
    "accuracy": 73.8,
    "decisive_retrieved": 81.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 60.3,
    "strict_lenient": 41.1,
    "pivot_retrieved": 38.7,
    "corroborating_given_one": 30.2,
    "sound_both_pivots": 10.3,
    "rarest_followup": 15.6,
    "clearing_retrieved": 9.7,
    "neglect": 28.6,
    "keeps_first": 59.8,
    "both_suspects_queried": 23.2,
    "gives_answer": 98.8,
    "reaches_answer_request": 0.0,
    "searches_median": 6
   },
   "ci": {
    "sound": [
     52.7,
     64.8
    ],
    "strict_sound": [
     29.8,
     41.6
    ],
    "accuracy": [
     68.0,
     78.9
    ],
    "decisive_retrieved": [
     75.7,
     85.4
    ],
    "strict_given_sound": [
     52.2,
     67.9
    ],
    "strict_lenient": [
     35.2,
     47.3
    ],
    "pivot_retrieved": [
     32.9,
     44.9
    ],
    "corroborating_given_one": [
     21.9,
     40.0
    ],
    "sound_both_pivots": [
     6.3,
     16.3
    ],
    "rarest_followup": [
     9.7,
     24.2
    ],
    "clearing_retrieved": [
     6.6,
     14.0
    ],
    "neglect": [
     11.7,
     54.6
    ],
    "keeps_first": [
     48.9,
     69.7
    ],
    "both_suspects_queried": [
     18.3,
     29.0
    ],
    "gives_answer": [
     96.5,
     99.6
    ],
    "reaches_answer_request": [
     -0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 201,
    "strict_given_sound": 146,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 96,
    "sound_both_pivots": 146,
    "rarest_followup": 96,
    "clearing_retrieved": 248,
    "neglect": 14,
    "keeps_first": 82,
    "both_suspects_queried": 241,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 57.4,
    "strict_sound": 37.3,
    "accuracy": 73.0,
    "decisive_retrieved": 79.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 65.0,
    "strict_lenient": 39.3,
    "pivot_retrieved": 40.2,
    "corroborating_given_one": 38.8,
    "sound_both_pivots": 14.3,
    "rarest_followup": 15.3,
    "clearing_retrieved": 18.0,
    "neglect": 44.0,
    "keeps_first": 62.2,
    "both_suspects_queried": 50.0,
    "gives_answer": 97.5,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     51.1,
     63.4
    ],
    "strict_sound": [
     31.5,
     43.5
    ],
    "accuracy": [
     67.1,
     78.1
    ],
    "decisive_retrieved": [
     74.0,
     84.1
    ],
    "strict_given_sound": [
     56.8,
     72.4
    ],
    "strict_lenient": [
     33.4,
     45.6
    ],
    "pivot_retrieved": [
     34.2,
     46.4
    ],
    "corroborating_given_one": [
     29.7,
     48.7
    ],
    "sound_both_pivots": [
     9.4,
     21.0
    ],
    "rarest_followup": [
     9.5,
     23.7
    ],
    "clearing_retrieved": [
     13.7,
     23.3
    ],
    "neglect": [
     26.7,
     62.9
    ],
    "keeps_first": [
     50.8,
     72.4
    ],
    "both_suspects_queried": [
     43.7,
     56.3
    ],
    "gives_answer": [
     94.7,
     98.9
    ],
    "reaches_answer_request": [
     0.0,
     1.6
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 194,
    "strict_given_sound": 140,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 98,
    "sound_both_pivots": 140,
    "rarest_followup": 98,
    "clearing_retrieved": 244,
    "neglect": 25,
    "keeps_first": 74,
    "both_suspects_queried": 236,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 63.0,
    "strict_sound": 38.2,
    "accuracy": 71.1,
    "decisive_retrieved": 78.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 60.6,
    "strict_lenient": 48.0,
    "pivot_retrieved": 36.6,
    "corroborating_given_one": 25.6,
    "sound_both_pivots": 7.7,
    "rarest_followup": 15.6,
    "clearing_retrieved": 7.7,
    "neglect": 33.3,
    "keeps_first": 60.4,
    "both_suspects_queried": 29.0,
    "gives_answer": 99.2,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     56.8,
     68.8
    ],
    "strict_sound": [
     32.4,
     44.4
    ],
    "accuracy": [
     65.2,
     76.4
    ],
    "decisive_retrieved": [
     72.9,
     83.1
    ],
    "strict_given_sound": [
     52.8,
     68.0
    ],
    "strict_lenient": [
     41.8,
     54.2
    ],
    "pivot_retrieved": [
     30.8,
     42.8
    ],
    "corroborating_given_one": [
     17.7,
     35.4
    ],
    "sound_both_pivots": [
     4.5,
     13.0
    ],
    "rarest_followup": [
     9.5,
     24.4
    ],
    "clearing_retrieved": [
     5.0,
     11.7
    ],
    "neglect": [
     13.8,
     60.9
    ],
    "keeps_first": [
     50.2,
     69.9
    ],
    "both_suspects_queried": [
     23.6,
     35.1
    ],
    "gives_answer": [
     97.1,
     99.8
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 193,
    "strict_given_sound": 155,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 90,
    "sound_both_pivots": 155,
    "rarest_followup": 90,
    "clearing_retrieved": 246,
    "neglect": 12,
    "keeps_first": 91,
    "both_suspects_queried": 238,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 47.8,
    "strict_sound": 14.1,
    "accuracy": 67.5,
    "decisive_retrieved": 71.1,
    "first_decisive_search_median": 3,
    "strict_given_sound": 29.4,
    "strict_lenient": 20.5,
    "pivot_retrieved": 36.1,
    "corroborating_given_one": 37.8,
    "sound_both_pivots": 15.1,
    "rarest_followup": 16.7,
    "clearing_retrieved": 17.7,
    "neglect": 44.8,
    "keeps_first": 78.4,
    "both_suspects_queried": 18.1,
    "gives_answer": 94.0,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     41.7,
     54.0
    ],
    "strict_sound": [
     10.3,
     18.9
    ],
    "accuracy": [
     61.4,
     73.0
    ],
    "decisive_retrieved": [
     65.2,
     76.4
    ],
    "strict_given_sound": [
     22.0,
     38.1
    ],
    "strict_lenient": [
     15.9,
     25.9
    ],
    "pivot_retrieved": [
     30.4,
     42.3
    ],
    "corroborating_given_one": [
     28.5,
     48.1
    ],
    "sound_both_pivots": [
     9.8,
     22.6
    ],
    "rarest_followup": [
     10.4,
     25.7
    ],
    "clearing_retrieved": [
     13.4,
     22.9
    ],
    "neglect": [
     28.4,
     62.5
    ],
    "keeps_first": [
     67.7,
     86.2
    ],
    "both_suspects_queried": [
     13.7,
     23.7
    ],
    "gives_answer": [
     90.3,
     96.3
    ],
    "reaches_answer_request": [
     -0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 177,
    "strict_given_sound": 119,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 90,
    "sound_both_pivots": 119,
    "rarest_followup": 90,
    "clearing_retrieved": 249,
    "neglect": 29,
    "keeps_first": 74,
    "both_suspects_queried": 226,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 56.0,
    "strict_sound": 28.4,
    "accuracy": 68.0,
    "decisive_retrieved": 76.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.7,
    "strict_lenient": 35.6,
    "pivot_retrieved": 32.8,
    "corroborating_given_one": 20.7,
    "sound_both_pivots": 5.0,
    "rarest_followup": 6.1,
    "clearing_retrieved": 12.0,
    "neglect": 46.2,
    "keeps_first": 72.3,
    "both_suspects_queried": 91.5,
    "gives_answer": 98.8,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     49.8,
     62.0
    ],
    "strict_sound": [
     23.2,
     34.3
    ],
    "accuracy": [
     62.0,
     73.5
    ],
    "decisive_retrieved": [
     70.3,
     80.9
    ],
    "strict_given_sound": [
     42.5,
     58.9
    ],
    "strict_lenient": [
     29.9,
     41.7
    ],
    "pivot_retrieved": [
     27.3,
     38.8
    ],
    "corroborating_given_one": [
     13.4,
     30.7
    ],
    "sound_both_pivots": [
     2.4,
     10.0
    ],
    "rarest_followup": [
     2.6,
     13.5
    ],
    "clearing_retrieved": [
     8.5,
     16.6
    ],
    "neglect": [
     23.2,
     70.9
    ],
    "keeps_first": [
     62.6,
     80.4
    ],
    "both_suspects_queried": [
     87.4,
     94.4
    ],
    "gives_answer": [
     96.5,
     99.6
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 190,
    "strict_given_sound": 140,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 82,
    "sound_both_pivots": 140,
    "rarest_followup": 82,
    "clearing_retrieved": 250,
    "neglect": 13,
    "keeps_first": 94,
    "both_suspects_queried": 248,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 56.6,
    "strict_sound": 30.6,
    "accuracy": 70.7,
    "decisive_retrieved": 77.2,
    "first_decisive_search_median": 2,
    "strict_given_sound": 54.1,
    "strict_lenient": 36.9,
    "pivot_retrieved": 36.9,
    "corroborating_given_one": 30.9,
    "sound_both_pivots": 10.3,
    "rarest_followup": 14.0,
    "clearing_retrieved": 13.0,
    "neglect": 40.9,
    "keeps_first": 66.5,
    "both_suspects_queried": 43.0,
    "gives_answer": 97.7,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     53.8,
     59.3
    ],
    "strict_sound": [
     28.1,
     33.3
    ],
    "accuracy": [
     68.1,
     73.1
    ],
    "decisive_retrieved": [
     74.8,
     79.5
    ],
    "strict_given_sound": [
     50.4,
     57.8
    ],
    "strict_lenient": [
     34.2,
     39.6
    ],
    "pivot_retrieved": [
     34.2,
     39.6
    ],
    "corroborating_given_one": [
     26.9,
     35.3
    ],
    "sound_both_pivots": [
     8.2,
     12.8
    ],
    "rarest_followup": [
     11.1,
     17.5
    ],
    "clearing_retrieved": [
     11.3,
     15.0
    ],
    "neglect": [
     31.4,
     51.0
    ],
    "keeps_first": [
     61.8,
     70.9
    ],
    "both_suspects_queried": [
     40.2,
     45.8
    ],
    "gives_answer": [
     96.7,
     98.4
    ],
    "reaches_answer_request": [
     0.0,
     0.3
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 955,
    "strict_given_sound": 700,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 456,
    "sound_both_pivots": 700,
    "rarest_followup": 456,
    "clearing_retrieved": 1237,
    "neglect": 93,
    "keeps_first": 415,
    "both_suspects_queried": 1189,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 54.0,
    "strict_sound": 23.0,
    "accuracy": 69.0,
    "decisive_retrieved": 82.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 42.5,
    "strict_lenient": 28.2,
    "pivot_retrieved": 51.2,
    "corroborating_given_one": 40.9,
    "sound_both_pivots": 10.4,
    "rarest_followup": 29.9,
    "clearing_retrieved": 22.2,
    "neglect": 22.2,
    "keeps_first": 59.3,
    "both_suspects_queried": 56.4,
    "gives_answer": 93.5,
    "reaches_answer_request": 21.4,
    "searches_median": 11
   },
   "ci": {
    "sound": [
     47.8,
     60.1
    ],
    "strict_sound": [
     18.2,
     28.6
    ],
    "accuracy": [
     62.9,
     74.4
    ],
    "decisive_retrieved": [
     77.5,
     86.9
    ],
    "strict_given_sound": [
     34.5,
     51.0
    ],
    "strict_lenient": [
     23.0,
     34.1
    ],
    "pivot_retrieved": [
     45.0,
     57.4
    ],
    "corroborating_given_one": [
     32.8,
     49.6
    ],
    "sound_both_pivots": [
     6.3,
     16.8
    ],
    "rarest_followup": [
     22.6,
     38.4
    ],
    "clearing_retrieved": [
     17.5,
     27.8
    ],
    "neglect": [
     11.7,
     38.1
    ],
    "keeps_first": [
     48.4,
     69.3
    ],
    "both_suspects_queried": [
     50.1,
     62.5
    ],
    "gives_answer": [
     89.8,
     96.0
    ],
    "reaches_answer_request": [
     16.7,
     26.9
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 205,
    "strict_given_sound": 134,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 127,
    "sound_both_pivots": 134,
    "rarest_followup": 127,
    "clearing_retrieved": 248,
    "neglect": 36,
    "keeps_first": 81,
    "both_suspects_queried": 241,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 49.2,
    "strict_sound": 23.8,
    "accuracy": 62.7,
    "decisive_retrieved": 82.4,
    "first_decisive_search_median": 2,
    "strict_given_sound": 48.3,
    "strict_lenient": 26.2,
    "pivot_retrieved": 51.2,
    "corroborating_given_one": 41.6,
    "sound_both_pivots": 15.8,
    "rarest_followup": 22.4,
    "clearing_retrieved": 23.4,
    "neglect": 32.5,
    "keeps_first": 53.1,
    "both_suspects_queried": 66.7,
    "gives_answer": 84.4,
    "reaches_answer_request": 65.2,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     43.0,
     55.4
    ],
    "strict_sound": [
     18.9,
     29.5
    ],
    "accuracy": [
     56.5,
     68.5
    ],
    "decisive_retrieved": [
     77.1,
     86.6
    ],
    "strict_given_sound": [
     39.6,
     57.2
    ],
    "strict_lenient": [
     21.1,
     32.1
    ],
    "pivot_retrieved": [
     45.0,
     57.4
    ],
    "corroborating_given_one": [
     33.3,
     50.4
    ],
    "sound_both_pivots": [
     10.4,
     23.4
    ],
    "rarest_followup": [
     16.0,
     30.5
    ],
    "clearing_retrieved": [
     18.5,
     29.1
    ],
    "neglect": [
     20.1,
     48.0
    ],
    "keeps_first": [
     41.1,
     64.8
    ],
    "both_suspects_queried": [
     60.2,
     72.6
    ],
    "gives_answer": [
     79.3,
     88.4
    ],
    "reaches_answer_request": [
     59.0,
     70.9
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 201,
    "strict_given_sound": 120,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 125,
    "sound_both_pivots": 120,
    "rarest_followup": 125,
    "clearing_retrieved": 244,
    "neglect": 40,
    "keeps_first": 64,
    "both_suspects_queried": 219,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 57.7,
    "strict_sound": 34.1,
    "accuracy": 65.9,
    "decisive_retrieved": 84.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 59.2,
    "strict_lenient": 36.6,
    "pivot_retrieved": 51.6,
    "corroborating_given_one": 35.4,
    "sound_both_pivots": 9.2,
    "rarest_followup": 29.1,
    "clearing_retrieved": 19.5,
    "neglect": 27.6,
    "keeps_first": 45.3,
    "both_suspects_queried": 57.6,
    "gives_answer": 88.6,
    "reaches_answer_request": 31.3,
    "searches_median": 13
   },
   "ci": {
    "sound": [
     51.5,
     63.7
    ],
    "strict_sound": [
     28.5,
     40.3
    ],
    "accuracy": [
     59.7,
     71.5
    ],
    "decisive_retrieved": [
     79.5,
     88.5
    ],
    "strict_given_sound": [
     50.9,
     66.9
    ],
    "strict_lenient": [
     30.8,
     42.8
    ],
    "pivot_retrieved": [
     45.4,
     57.8
    ],
    "corroborating_given_one": [
     27.7,
     44.1
    ],
    "sound_both_pivots": [
     5.4,
     15.0
    ],
    "rarest_followup": [
     21.9,
     37.6
    ],
    "clearing_retrieved": [
     15.0,
     24.9
    ],
    "neglect": [
     14.7,
     45.7
    ],
    "keeps_first": [
     35.3,
     55.8
    ],
    "both_suspects_queried": [
     51.1,
     63.8
    ],
    "gives_answer": [
     84.0,
     92.0
    ],
    "reaches_answer_request": [
     25.8,
     37.3
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 208,
    "strict_given_sound": 142,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 127,
    "sound_both_pivots": 142,
    "rarest_followup": 127,
    "clearing_retrieved": 246,
    "neglect": 29,
    "keeps_first": 86,
    "both_suspects_queried": 231,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 31.7,
    "strict_sound": 4.0,
    "accuracy": 48.6,
    "decisive_retrieved": 66.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 12.7,
    "strict_lenient": 7.6,
    "pivot_retrieved": 45.0,
    "corroborating_given_one": 33.9,
    "sound_both_pivots": 11.4,
    "rarest_followup": 15.2,
    "clearing_retrieved": 19.3,
    "neglect": 39.3,
    "keeps_first": 59.4,
    "both_suspects_queried": 35.2,
    "gives_answer": 71.9,
    "reaches_answer_request": 34.9,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     26.3,
     37.7
    ],
    "strict_sound": [
     2.2,
     7.2
    ],
    "accuracy": [
     42.5,
     54.8
    ],
    "decisive_retrieved": [
     60.6,
     72.2
    ],
    "strict_given_sound": [
     7.0,
     21.8
    ],
    "strict_lenient": [
     4.9,
     11.6
    ],
    "pivot_retrieved": [
     38.9,
     51.2
    ],
    "corroborating_given_one": [
     25.8,
     43.1
    ],
    "sound_both_pivots": [
     6.1,
     20.3
    ],
    "rarest_followup": [
     9.7,
     23.0
    ],
    "clearing_retrieved": [
     14.9,
     24.6
    ],
    "neglect": [
     23.6,
     57.6
    ],
    "keeps_first": [
     47.6,
     70.2
    ],
    "both_suspects_queried": [
     28.8,
     42.2
    ],
    "gives_answer": [
     66.0,
     77.1
    ],
    "reaches_answer_request": [
     29.3,
     41.0
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 166,
    "strict_given_sound": 79,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 112,
    "sound_both_pivots": 79,
    "rarest_followup": 112,
    "clearing_retrieved": 249,
    "neglect": 28,
    "keeps_first": 69,
    "both_suspects_queried": 193,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 52.4,
    "strict_sound": 30.0,
    "accuracy": 61.6,
    "decisive_retrieved": 82.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 57.3,
    "strict_lenient": 32.4,
    "pivot_retrieved": 40.4,
    "corroborating_given_one": 41.6,
    "sound_both_pivots": 4.6,
    "rarest_followup": 14.9,
    "clearing_retrieved": 16.4,
    "neglect": 42.9,
    "keeps_first": 73.6,
    "both_suspects_queried": 95.9,
    "gives_answer": 92.8,
    "reaches_answer_request": 18.8,
    "searches_median": 9
   },
   "ci": {
    "sound": [
     46.2,
     58.5
    ],
    "strict_sound": [
     24.7,
     35.9
    ],
    "accuracy": [
     55.4,
     67.4
    ],
    "decisive_retrieved": [
     77.6,
     87.0
    ],
    "strict_given_sound": [
     48.7,
     65.4
    ],
    "strict_lenient": [
     26.9,
     38.4
    ],
    "pivot_retrieved": [
     34.5,
     46.6
    ],
    "corroborating_given_one": [
     32.5,
     51.3
    ],
    "sound_both_pivots": [
     2.1,
     9.6
    ],
    "rarest_followup": [
     9.2,
     23.1
    ],
    "clearing_retrieved": [
     12.3,
     21.5
    ],
    "neglect": [
     24.5,
     63.5
    ],
    "keeps_first": [
     63.7,
     81.6
    ],
    "both_suspects_queried": [
     92.7,
     97.8
    ],
    "gives_answer": [
     88.9,
     95.4
    ],
    "reaches_answer_request": [
     14.4,
     24.1
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 207,
    "strict_given_sound": 131,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 101,
    "sound_both_pivots": 131,
    "rarest_followup": 101,
    "clearing_retrieved": 250,
    "neglect": 21,
    "keeps_first": 91,
    "both_suspects_queried": 246,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 49.0,
    "strict_sound": 23.0,
    "accuracy": 61.5,
    "decisive_retrieved": 79.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 46.9,
    "strict_lenient": 26.2,
    "pivot_retrieved": 47.9,
    "corroborating_given_one": 38.7,
    "sound_both_pivots": 10.1,
    "rarest_followup": 22.8,
    "clearing_retrieved": 20.1,
    "neglect": 31.8,
    "keeps_first": 58.6,
    "both_suspects_queried": 63.6,
    "gives_answer": 86.3,
    "reaches_answer_request": 34.2,
    "searches_median": 13
   },
   "ci": {
    "sound": [
     46.2,
     51.8
    ],
    "strict_sound": [
     20.7,
     25.4
    ],
    "accuracy": [
     58.8,
     64.2
    ],
    "decisive_retrieved": [
     77.5,
     81.9
    ],
    "strict_given_sound": [
     42.9,
     50.8
    ],
    "strict_lenient": [
     23.8,
     28.7
    ],
    "pivot_retrieved": [
     45.1,
     50.6
    ],
    "corroborating_given_one": [
     34.8,
     42.7
    ],
    "sound_both_pivots": [
     7.9,
     12.7
    ],
    "rarest_followup": [
     19.6,
     26.4
    ],
    "clearing_retrieved": [
     18.0,
     22.5
    ],
    "neglect": [
     25.0,
     39.5
    ],
    "keeps_first": [
     53.6,
     63.3
    ],
    "both_suspects_queried": [
     60.8,
     66.4
    ],
    "gives_answer": [
     84.2,
     88.1
    ],
    "reaches_answer_request": [
     31.6,
     36.9
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 987,
    "strict_given_sound": 606,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 592,
    "sound_both_pivots": 606,
    "rarest_followup": 592,
    "clearing_retrieved": 1237,
    "neglect": 154,
    "keeps_first": 391,
    "both_suspects_queried": 1130,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 51.6,
    "strict_sound": 24.6,
    "accuracy": 65.7,
    "decisive_retrieved": 82.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 47.7,
    "strict_lenient": 28.6,
    "pivot_retrieved": 48.0,
    "corroborating_given_one": 44.5,
    "sound_both_pivots": 10.2,
    "rarest_followup": 27.7,
    "clearing_retrieved": 22.6,
    "neglect": 26.2,
    "keeps_first": 46.4,
    "both_suspects_queried": 69.7,
    "gives_answer": 88.3,
    "reaches_answer_request": 99.6,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     45.4,
     57.8
    ],
    "strict_sound": [
     19.7,
     30.3
    ],
    "accuracy": [
     59.6,
     71.4
    ],
    "decisive_retrieved": [
     77.0,
     86.5
    ],
    "strict_given_sound": [
     39.2,
     56.3
    ],
    "strict_lenient": [
     23.4,
     34.5
    ],
    "pivot_retrieved": [
     41.8,
     54.2
    ],
    "corroborating_given_one": [
     35.9,
     53.5
    ],
    "sound_both_pivots": [
     6.0,
     16.6
    ],
    "rarest_followup": [
     20.5,
     36.4
    ],
    "clearing_retrieved": [
     17.8,
     28.2
    ],
    "neglect": [
     15.3,
     41.1
    ],
    "keeps_first": [
     36.2,
     57.0
    ],
    "both_suspects_queried": [
     63.6,
     75.2
    ],
    "gives_answer": [
     83.7,
     91.7
    ],
    "reaches_answer_request": [
     97.8,
     99.9
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 204,
    "strict_given_sound": 128,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 119,
    "sound_both_pivots": 128,
    "rarest_followup": 119,
    "clearing_retrieved": 248,
    "neglect": 42,
    "keeps_first": 84,
    "both_suspects_queried": 238,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 50.4,
    "strict_sound": 23.0,
    "accuracy": 61.1,
    "decisive_retrieved": 87.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 45.5,
    "strict_lenient": 31.6,
    "pivot_retrieved": 57.0,
    "corroborating_given_one": 40.3,
    "sound_both_pivots": 17.1,
    "rarest_followup": 20.1,
    "clearing_retrieved": 29.1,
    "neglect": 32.6,
    "keeps_first": 48.1,
    "both_suspects_queried": 76.1,
    "gives_answer": 85.2,
    "reaches_answer_request": 99.2,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     44.2,
     56.6
    ],
    "strict_sound": [
     18.1,
     28.6
    ],
    "accuracy": [
     54.8,
     67.0
    ],
    "decisive_retrieved": [
     82.5,
     90.9
    ],
    "strict_given_sound": [
     37.0,
     54.3
    ],
    "strict_lenient": [
     26.1,
     37.6
    ],
    "pivot_retrieved": [
     50.7,
     63.0
    ],
    "corroborating_given_one": [
     32.5,
     48.6
    ],
    "sound_both_pivots": [
     11.4,
     24.7
    ],
    "rarest_followup": [
     14.3,
     27.6
    ],
    "clearing_retrieved": [
     23.8,
     35.1
    ],
    "neglect": [
     20.9,
     47.0
    ],
    "keeps_first": [
     37.4,
     58.9
    ],
    "both_suspects_queried": [
     70.2,
     81.1
    ],
    "gives_answer": [
     80.3,
     89.1
    ],
    "reaches_answer_request": [
     97.1,
     99.8
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 213,
    "strict_given_sound": 123,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 139,
    "sound_both_pivots": 123,
    "rarest_followup": 139,
    "clearing_retrieved": 244,
    "neglect": 46,
    "keeps_first": 79,
    "both_suspects_queried": 234,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 58.1,
    "strict_sound": 24.8,
    "accuracy": 64.6,
    "decisive_retrieved": 89.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 42.7,
    "strict_lenient": 34.6,
    "pivot_retrieved": 54.9,
    "corroborating_given_one": 42.2,
    "sound_both_pivots": 16.8,
    "rarest_followup": 32.6,
    "clearing_retrieved": 27.6,
    "neglect": 20.5,
    "keeps_first": 38.9,
    "both_suspects_queried": 74.5,
    "gives_answer": 85.0,
    "reaches_answer_request": 97.6,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     51.9,
     64.1
    ],
    "strict_sound": [
     19.8,
     30.6
    ],
    "accuracy": [
     58.5,
     70.3
    ],
    "decisive_retrieved": [
     85.4,
     93.0
    ],
    "strict_given_sound": [
     34.8,
     50.9
    ],
    "strict_lenient": [
     28.9,
     40.7
    ],
    "pivot_retrieved": [
     48.6,
     61.0
    ],
    "corroborating_given_one": [
     34.2,
     50.7
    ],
    "sound_both_pivots": [
     11.5,
     23.8
    ],
    "rarest_followup": [
     25.3,
     40.9
    ],
    "clearing_retrieved": [
     22.4,
     33.5
    ],
    "neglect": [
     11.2,
     34.5
    ],
    "keeps_first": [
     29.5,
     49.2
    ],
    "both_suspects_queried": [
     68.7,
     79.6
    ],
    "gives_answer": [
     80.0,
     88.9
    ],
    "reaches_answer_request": [
     94.8,
     98.9
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 221,
    "strict_given_sound": 143,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 135,
    "sound_both_pivots": 143,
    "rarest_followup": 135,
    "clearing_retrieved": 246,
    "neglect": 44,
    "keeps_first": 90,
    "both_suspects_queried": 243,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 34.9,
    "strict_sound": 6.4,
    "accuracy": 45.8,
    "decisive_retrieved": 73.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 18.4,
    "strict_lenient": 12.0,
    "pivot_retrieved": 51.0,
    "corroborating_given_one": 39.4,
    "sound_both_pivots": 19.5,
    "rarest_followup": 10.2,
    "clearing_retrieved": 22.9,
    "neglect": 23.1,
    "keeps_first": 38.4,
    "both_suspects_queried": 55.0,
    "gives_answer": 62.2,
    "reaches_answer_request": 94.4,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     29.3,
     41.0
    ],
    "strict_sound": [
     4.0,
     10.2
    ],
    "accuracy": [
     39.7,
     52.0
    ],
    "decisive_retrieved": [
     67.7,
     78.6
    ],
    "strict_given_sound": [
     11.6,
     27.8
    ],
    "strict_lenient": [
     8.6,
     16.7
    ],
    "pivot_retrieved": [
     44.8,
     57.2
    ],
    "corroborating_given_one": [
     31.3,
     48.1
    ],
    "sound_both_pivots": [
     12.6,
     29.1
    ],
    "rarest_followup": [
     6.1,
     16.7
    ],
    "clearing_retrieved": [
     18.1,
     28.5
    ],
    "neglect": [
     12.6,
     38.3
    ],
    "keeps_first": [
     28.1,
     49.8
    ],
    "both_suspects_queried": [
     48.2,
     61.5
    ],
    "gives_answer": [
     56.1,
     68.0
    ],
    "reaches_answer_request": [
     90.8,
     96.6
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 183,
    "strict_given_sound": 87,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 127,
    "sound_both_pivots": 87,
    "rarest_followup": 127,
    "clearing_retrieved": 249,
    "neglect": 39,
    "keeps_first": 73,
    "both_suspects_queried": 211,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 40.4,
    "strict_sound": 23.6,
    "accuracy": 48.0,
    "decisive_retrieved": 61.6,
    "first_decisive_search_median": 1,
    "strict_given_sound": 58.4,
    "strict_lenient": 26.0,
    "pivot_retrieved": 32.8,
    "corroborating_given_one": 41.5,
    "sound_both_pivots": 5.9,
    "rarest_followup": 15.9,
    "clearing_retrieved": 16.0,
    "neglect": 28.0,
    "keeps_first": 47.8,
    "both_suspects_queried": 96.0,
    "gives_answer": 64.4,
    "reaches_answer_request": 62.8,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     34.5,
     46.6
    ],
    "strict_sound": [
     18.8,
     29.2
    ],
    "accuracy": [
     41.9,
     54.2
    ],
    "decisive_retrieved": [
     55.4,
     67.4
    ],
    "strict_given_sound": [
     48.7,
     67.5
    ],
    "strict_lenient": [
     21.0,
     31.8
    ],
    "pivot_retrieved": [
     27.3,
     38.8
    ],
    "corroborating_given_one": [
     31.4,
     52.3
    ],
    "sound_both_pivots": [
     2.8,
     12.4
    ],
    "rarest_followup": [
     9.5,
     25.3
    ],
    "clearing_retrieved": [
     12.0,
     21.1
    ],
    "neglect": [
     14.3,
     47.6
    ],
    "keeps_first": [
     36.3,
     59.5
    ],
    "both_suspects_queried": [
     92.0,
     98.1
    ],
    "gives_answer": [
     58.3,
     70.1
    ],
    "reaches_answer_request": [
     56.7,
     68.6
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 154,
    "strict_given_sound": 101,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 82,
    "sound_both_pivots": 101,
    "rarest_followup": 82,
    "clearing_retrieved": 250,
    "neglect": 25,
    "keeps_first": 67,
    "both_suspects_queried": 176,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 47.0,
    "strict_sound": 20.5,
    "accuracy": 57.0,
    "decisive_retrieved": 78.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 43.5,
    "strict_lenient": 26.5,
    "pivot_retrieved": 48.7,
    "corroborating_given_one": 41.5,
    "sound_both_pivots": 13.9,
    "rarest_followup": 21.8,
    "clearing_retrieved": 23.6,
    "neglect": 26.0,
    "keeps_first": 43.8,
    "both_suspects_queried": 73.5,
    "gives_answer": 77.0,
    "reaches_answer_request": 90.6,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     44.3,
     49.8
    ],
    "strict_sound": [
     18.3,
     22.8
    ],
    "accuracy": [
     54.2,
     59.7
    ],
    "decisive_retrieved": [
     76.5,
     81.0
    ],
    "strict_given_sound": [
     39.5,
     47.5
    ],
    "strict_lenient": [
     24.1,
     29.0
    ],
    "pivot_retrieved": [
     45.9,
     51.5
    ],
    "corroborating_given_one": [
     37.7,
     45.5
    ],
    "sound_both_pivots": [
     11.3,
     17.0
    ],
    "rarest_followup": [
     18.6,
     25.2
    ],
    "clearing_retrieved": [
     21.3,
     26.1
    ],
    "neglect": [
     20.4,
     32.6
    ],
    "keeps_first": [
     38.9,
     48.7
    ],
    "both_suspects_queried": [
     70.8,
     76.0
    ],
    "gives_answer": [
     74.5,
     79.2
    ],
    "reaches_answer_request": [
     88.9,
     92.1
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 975,
    "strict_given_sound": 582,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 602,
    "sound_both_pivots": 582,
    "rarest_followup": 602,
    "clearing_retrieved": 1237,
    "neglect": 196,
    "keeps_first": 393,
    "both_suspects_queried": 1102,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 49.6,
    "strict_sound": 20.2,
    "accuracy": 59.3,
    "decisive_retrieved": 84.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 40.7,
    "strict_lenient": 27.8,
    "pivot_retrieved": 58.5,
    "corroborating_given_one": 31.0,
    "sound_both_pivots": 14.6,
    "rarest_followup": 13.1,
    "clearing_retrieved": 22.6,
    "neglect": 22.9,
    "keeps_first": 33.3,
    "both_suspects_queried": 64.8,
    "gives_answer": 79.8,
    "reaches_answer_request": 73.8,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     43.4,
     55.8
    ],
    "strict_sound": [
     15.6,
     25.6
    ],
    "accuracy": [
     53.1,
     65.2
    ],
    "decisive_retrieved": [
     79.2,
     88.3
    ],
    "strict_given_sound": [
     32.4,
     49.5
    ],
    "strict_lenient": [
     22.6,
     33.7
    ],
    "pivot_retrieved": [
     52.3,
     64.4
    ],
    "corroborating_given_one": [
     24.1,
     39.0
    ],
    "sound_both_pivots": [
     9.5,
     21.9
    ],
    "rarest_followup": [
     8.6,
     19.6
    ],
    "clearing_retrieved": [
     17.8,
     28.2
    ],
    "neglect": [
     12.1,
     39.0
    ],
    "keeps_first": [
     23.7,
     44.6
    ],
    "both_suspects_queried": [
     58.5,
     70.7
    ],
    "gives_answer": [
     74.4,
     84.4
    ],
    "reaches_answer_request": [
     68.0,
     78.9
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 209,
    "strict_given_sound": 123,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 145,
    "sound_both_pivots": 123,
    "rarest_followup": 145,
    "clearing_retrieved": 248,
    "neglect": 35,
    "keeps_first": 75,
    "both_suspects_queried": 233,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 48.4,
    "strict_sound": 18.9,
    "accuracy": 59.0,
    "decisive_retrieved": 82.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 39.0,
    "strict_lenient": 30.7,
    "pivot_retrieved": 56.1,
    "corroborating_given_one": 38.0,
    "sound_both_pivots": 16.1,
    "rarest_followup": 13.9,
    "clearing_retrieved": 27.0,
    "neglect": 34.1,
    "keeps_first": 52.6,
    "both_suspects_queried": 73.2,
    "gives_answer": 84.8,
    "reaches_answer_request": 96.7,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     42.2,
     54.6
    ],
    "strict_sound": [
     14.4,
     24.2
    ],
    "accuracy": [
     52.8,
     65.0
    ],
    "decisive_retrieved": [
     76.7,
     86.3
    ],
    "strict_given_sound": [
     30.7,
     48.0
    ],
    "strict_lenient": [
     25.3,
     36.8
    ],
    "pivot_retrieved": [
     49.9,
     62.2
    ],
    "corroborating_given_one": [
     30.3,
     46.3
    ],
    "sound_both_pivots": [
     10.6,
     23.8
    ],
    "rarest_followup": [
     9.1,
     20.6
    ],
    "clearing_retrieved": [
     21.9,
     32.9
    ],
    "neglect": [
     21.9,
     48.9
    ],
    "keeps_first": [
     41.6,
     63.5
    ],
    "both_suspects_queried": [
     67.1,
     78.6
    ],
    "gives_answer": [
     79.8,
     88.8
    ],
    "reaches_answer_request": [
     93.7,
     98.3
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 200,
    "strict_given_sound": 118,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 137,
    "sound_both_pivots": 118,
    "rarest_followup": 137,
    "clearing_retrieved": 244,
    "neglect": 44,
    "keeps_first": 76,
    "both_suspects_queried": 224,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 60.2,
    "strict_sound": 32.1,
    "accuracy": 69.5,
    "decisive_retrieved": 88.2,
    "first_decisive_search_median": 2,
    "strict_given_sound": 53.4,
    "strict_lenient": 43.9,
    "pivot_retrieved": 58.9,
    "corroborating_given_one": 33.1,
    "sound_both_pivots": 15.5,
    "rarest_followup": 19.3,
    "clearing_retrieved": 20.7,
    "neglect": 31.4,
    "keeps_first": 40.4,
    "both_suspects_queried": 57.0,
    "gives_answer": 93.1,
    "reaches_answer_request": 97.2,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     53.9,
     66.1
    ],
    "strict_sound": [
     26.6,
     38.2
    ],
    "accuracy": [
     63.5,
     74.9
    ],
    "decisive_retrieved": [
     83.6,
     91.7
    ],
    "strict_given_sound": [
     45.4,
     61.2
    ],
    "strict_lenient": [
     37.8,
     50.2
    ],
    "pivot_retrieved": [
     52.7,
     64.9
    ],
    "corroborating_given_one": [
     26.0,
     41.1
    ],
    "sound_both_pivots": [
     10.6,
     22.2
    ],
    "rarest_followup": [
     13.7,
     26.5
    ],
    "clearing_retrieved": [
     16.1,
     26.2
    ],
    "neglect": [
     18.6,
     48.0
    ],
    "keeps_first": [
     30.9,
     50.8
    ],
    "both_suspects_queried": [
     50.6,
     63.2
    ],
    "gives_answer": [
     89.2,
     95.6
    ],
    "reaches_answer_request": [
     94.2,
     98.6
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 217,
    "strict_given_sound": 148,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 145,
    "sound_both_pivots": 148,
    "rarest_followup": 145,
    "clearing_retrieved": 246,
    "neglect": 35,
    "keeps_first": 89,
    "both_suspects_queried": 235,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 20.5,
    "strict_sound": 4.0,
    "accuracy": 30.1,
    "decisive_retrieved": 65.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 19.6,
    "strict_lenient": 6.0,
    "pivot_retrieved": 39.4,
    "corroborating_given_one": 31.6,
    "sound_both_pivots": 7.8,
    "rarest_followup": 8.2,
    "clearing_retrieved": 17.7,
    "neglect": 24.0,
    "keeps_first": 42.9,
    "both_suspects_queried": 37.0,
    "gives_answer": 46.2,
    "reaches_answer_request": 47.4,
    "searches_median": 41
   },
   "ci": {
    "sound": [
     15.9,
     25.9
    ],
    "strict_sound": [
     2.2,
     7.2
    ],
    "accuracy": [
     24.8,
     36.1
    ],
    "decisive_retrieved": [
     59.8,
     71.5
    ],
    "strict_given_sound": [
     11.0,
     32.5
    ],
    "strict_lenient": [
     3.7,
     9.7
    ],
    "pivot_retrieved": [
     33.5,
     45.5
    ],
    "corroborating_given_one": [
     23.3,
     41.4
    ],
    "sound_both_pivots": [
     3.1,
     18.5
    ],
    "rarest_followup": [
     4.2,
     15.3
    ],
    "clearing_retrieved": [
     13.4,
     22.9
    ],
    "neglect": [
     11.5,
     43.4
    ],
    "keeps_first": [
     31.9,
     54.5
    ],
    "both_suspects_queried": [
     30.5,
     44.1
    ],
    "gives_answer": [
     40.1,
     52.4
    ],
    "reaches_answer_request": [
     41.3,
     53.6
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 164,
    "strict_given_sound": 51,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 98,
    "sound_both_pivots": 51,
    "rarest_followup": 98,
    "clearing_retrieved": 249,
    "neglect": 25,
    "keeps_first": 70,
    "both_suspects_queried": 189,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 48.8,
    "strict_sound": 23.2,
    "accuracy": 58.4,
    "decisive_retrieved": 81.2,
    "first_decisive_search_median": 2,
    "strict_given_sound": 47.5,
    "strict_lenient": 27.6,
    "pivot_retrieved": 39.2,
    "corroborating_given_one": 36.7,
    "sound_both_pivots": 11.5,
    "rarest_followup": 13.3,
    "clearing_retrieved": 16.4,
    "neglect": 26.9,
    "keeps_first": 60.8,
    "both_suspects_queried": 93.5,
    "gives_answer": 89.6,
    "reaches_answer_request": 50.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     42.7,
     55.0
    ],
    "strict_sound": [
     18.4,
     28.8
    ],
    "accuracy": [
     52.2,
     64.3
    ],
    "decisive_retrieved": [
     75.9,
     85.6
    ],
    "strict_given_sound": [
     38.9,
     56.3
    ],
    "strict_lenient": [
     22.4,
     33.4
    ],
    "pivot_retrieved": [
     33.4,
     45.4
    ],
    "corroborating_given_one": [
     27.9,
     46.6
    ],
    "sound_both_pivots": [
     7.0,
     18.3
    ],
    "rarest_followup": [
     7.9,
     21.4
    ],
    "clearing_retrieved": [
     12.3,
     21.5
    ],
    "neglect": [
     13.7,
     46.1
    ],
    "keeps_first": [
     50.9,
     69.9
    ],
    "both_suspects_queried": [
     89.7,
     96.0
    ],
    "gives_answer": [
     85.2,
     92.8
    ],
    "reaches_answer_request": [
     43.8,
     56.2
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 203,
    "strict_given_sound": 122,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 98,
    "sound_both_pivots": 122,
    "rarest_followup": 98,
    "clearing_retrieved": 250,
    "neglect": 26,
    "keeps_first": 97,
    "both_suspects_queried": 246,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 45.4,
    "strict_sound": 19.6,
    "accuracy": 55.2,
    "decisive_retrieved": 80.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 43.2,
    "strict_lenient": 27.2,
    "pivot_retrieved": 50.4,
    "corroborating_given_one": 34.0,
    "sound_both_pivots": 13.9,
    "rarest_followup": 14.0,
    "clearing_retrieved": 20.9,
    "neglect": 28.5,
    "keeps_first": 46.7,
    "both_suspects_queried": 66.5,
    "gives_answer": 78.7,
    "reaches_answer_request": 72.8,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     42.7,
     48.2
    ],
    "strict_sound": [
     17.5,
     22.0
    ],
    "accuracy": [
     52.4,
     58.0
    ],
    "decisive_retrieved": [
     78.0,
     82.4
    ],
    "strict_given_sound": [
     39.2,
     47.4
    ],
    "strict_lenient": [
     24.8,
     29.7
    ],
    "pivot_retrieved": [
     47.6,
     53.1
    ],
    "corroborating_given_one": [
     30.4,
     37.8
    ],
    "sound_both_pivots": [
     11.3,
     17.0
    ],
    "rarest_followup": [
     11.5,
     16.9
    ],
    "clearing_retrieved": [
     18.7,
     23.2
    ],
    "neglect": [
     22.1,
     35.8
    ],
    "keeps_first": [
     41.9,
     51.5
    ],
    "both_suspects_queried": [
     63.7,
     69.2
    ],
    "gives_answer": [
     76.3,
     80.9
    ],
    "reaches_answer_request": [
     70.3,
     75.2
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 993,
    "strict_given_sound": 562,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 623,
    "sound_both_pivots": 562,
    "rarest_followup": 623,
    "clearing_retrieved": 1237,
    "neglect": 165,
    "keeps_first": 407,
    "both_suspects_queried": 1127,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 27.0,
    "strict_sound": 6.5,
    "accuracy": 58.5,
    "decisive_retrieved": 47.6,
    "first_decisive_search_median": 1,
    "strict_given_sound": 23.9,
    "strict_lenient": 8.9,
    "pivot_retrieved": 24.2,
    "corroborating_given_one": 21.7,
    "sound_both_pivots": 14.9,
    "rarest_followup": 10.0,
    "clearing_retrieved": 6.5,
    "neglect": 16.7,
    "keeps_first": 73.7,
    "both_suspects_queried": 21.0,
    "gives_answer": 72.6,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     21.9,
     32.9
    ],
    "strict_sound": [
     4.0,
     10.2
    ],
    "accuracy": [
     52.3,
     64.4
    ],
    "decisive_retrieved": [
     41.4,
     53.8
    ],
    "strict_given_sound": [
     15.3,
     35.3
    ],
    "strict_lenient": [
     5.9,
     13.1
    ],
    "pivot_retrieved": [
     19.3,
     29.9
    ],
    "corroborating_given_one": [
     13.1,
     33.6
    ],
    "sound_both_pivots": [
     8.3,
     25.3
    ],
    "rarest_followup": [
     4.7,
     20.1
    ],
    "clearing_retrieved": [
     4.0,
     10.2
    ],
    "neglect": [
     3.0,
     56.4
    ],
    "keeps_first": [
     51.2,
     88.2
    ],
    "both_suspects_queried": [
     13.5,
     31.1
    ],
    "gives_answer": [
     66.7,
     77.8
    ],
    "reaches_answer_request": [
     -0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 118,
    "strict_given_sound": 67,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 60,
    "sound_both_pivots": 67,
    "rarest_followup": 60,
    "clearing_retrieved": 248,
    "neglect": 6,
    "keeps_first": 19,
    "both_suspects_queried": 81,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 25.0,
    "strict_sound": 2.5,
    "accuracy": 53.7,
    "decisive_retrieved": 39.8,
    "first_decisive_search_median": 1,
    "strict_given_sound": 9.8,
    "strict_lenient": 4.5,
    "pivot_retrieved": 20.5,
    "corroborating_given_one": 20.0,
    "sound_both_pivots": 11.5,
    "rarest_followup": 10.0,
    "clearing_retrieved": 7.0,
    "neglect": 33.3,
    "keeps_first": 50.0,
    "both_suspects_queried": 41.1,
    "gives_answer": 69.3,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     20.0,
     30.8
    ],
    "strict_sound": [
     1.1,
     5.3
    ],
    "accuracy": [
     47.4,
     59.8
    ],
    "decisive_retrieved": [
     33.8,
     46.0
    ],
    "strict_given_sound": [
     4.6,
     19.8
    ],
    "strict_lenient": [
     2.5,
     7.9
    ],
    "pivot_retrieved": [
     15.9,
     26.0
    ],
    "corroborating_given_one": [
     11.2,
     33.0
    ],
    "sound_both_pivots": [
     5.7,
     21.8
    ],
    "rarest_followup": [
     4.3,
     21.4
    ],
    "clearing_retrieved": [
     4.4,
     10.9
    ],
    "neglect": [
     12.1,
     64.6
    ],
    "keeps_first": [
     26.8,
     73.2
    ],
    "both_suspects_queried": [
     32.4,
     50.3
    ],
    "gives_answer": [
     63.2,
     74.7
    ],
    "reaches_answer_request": [
     0.0,
     1.6
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 97,
    "strict_given_sound": 61,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 50,
    "sound_both_pivots": 61,
    "rarest_followup": 50,
    "clearing_retrieved": 244,
    "neglect": 9,
    "keeps_first": 14,
    "both_suspects_queried": 112,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 28.0,
    "strict_sound": 1.6,
    "accuracy": 50.8,
    "decisive_retrieved": 39.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 5.8,
    "strict_lenient": 3.7,
    "pivot_retrieved": 13.0,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 11.6,
    "rarest_followup": 3.1,
    "clearing_retrieved": 4.1,
    "neglect": 25.0,
    "keeps_first": 87.5,
    "both_suspects_queried": 13.5,
    "gives_answer": 78.5,
    "reaches_answer_request": 0.4,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     22.8,
     34.0
    ],
    "strict_sound": [
     0.6,
     4.1
    ],
    "accuracy": [
     44.6,
     57.0
    ],
    "decisive_retrieved": [
     33.1,
     45.2
    ],
    "strict_given_sound": [
     2.3,
     14.0
    ],
    "strict_lenient": [
     1.9,
     6.8
    ],
    "pivot_retrieved": [
     9.4,
     17.8
    ],
    "corroborating_given_one": [
     13.3,
     42.1
    ],
    "sound_both_pivots": [
     6.0,
     21.2
    ],
    "rarest_followup": [
     0.6,
     15.7
    ],
    "clearing_retrieved": [
     2.2,
     7.3
    ],
    "neglect": [
     7.1,
     59.1
    ],
    "keeps_first": [
     64.0,
     96.5
    ],
    "both_suspects_queried": [
     5.9,
     28.0
    ],
    "gives_answer": [
     72.9,
     83.1
    ],
    "reaches_answer_request": [
     0.1,
     2.3
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 96,
    "strict_given_sound": 69,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 32,
    "sound_both_pivots": 69,
    "rarest_followup": 32,
    "clearing_retrieved": 246,
    "neglect": 8,
    "keeps_first": 16,
    "both_suspects_queried": 37,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 14.1,
    "strict_sound": 0.8,
    "accuracy": 38.2,
    "decisive_retrieved": 24.5,
    "first_decisive_search_median": 1,
    "strict_given_sound": 5.7,
    "strict_lenient": 0.8,
    "pivot_retrieved": 12.4,
    "corroborating_given_one": 9.7,
    "sound_both_pivots": 2.9,
    "rarest_followup": 3.2,
    "clearing_retrieved": 4.0,
    "neglect": 25.0,
    "keeps_first": 66.7,
    "both_suspects_queried": 7.1,
    "gives_answer": 53.4,
    "reaches_answer_request": 0.4,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     10.3,
     18.9
    ],
    "strict_sound": [
     0.2,
     2.9
    ],
    "accuracy": [
     32.3,
     44.3
    ],
    "decisive_retrieved": [
     19.6,
     30.2
    ],
    "strict_given_sound": [
     1.6,
     18.6
    ],
    "strict_lenient": [
     0.2,
     2.9
    ],
    "pivot_retrieved": [
     8.9,
     17.1
    ],
    "corroborating_given_one": [
     3.3,
     24.9
    ],
    "sound_both_pivots": [
     0.5,
     14.5
    ],
    "rarest_followup": [
     0.6,
     16.2
    ],
    "clearing_retrieved": [
     2.2,
     7.2
    ],
    "neglect": [
     4.6,
     69.9
    ],
    "keeps_first": [
     20.8,
     93.9
    ],
    "both_suspects_queried": [
     1.3,
     31.5
    ],
    "gives_answer": [
     47.2,
     59.5
    ],
    "reaches_answer_request": [
     0.1,
     2.2
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 61,
    "strict_given_sound": 35,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 31,
    "sound_both_pivots": 35,
    "rarest_followup": 31,
    "clearing_retrieved": 249,
    "neglect": 4,
    "keeps_first": 3,
    "both_suspects_queried": 14,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 18.8,
    "strict_sound": 0.4,
    "accuracy": 43.6,
    "decisive_retrieved": 36.8,
    "first_decisive_search_median": 1,
    "strict_given_sound": 2.1,
    "strict_lenient": 0.4,
    "pivot_retrieved": 6.4,
    "corroborating_given_one": 12.5,
    "sound_both_pivots": 4.3,
    "rarest_followup": 0.0,
    "clearing_retrieved": 1.6,
    "neglect": 100.0,
    "keeps_first": 100.0,
    "both_suspects_queried": 75.8,
    "gives_answer": 68.8,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     14.4,
     24.1
    ],
    "strict_sound": [
     0.1,
     2.2
    ],
    "accuracy": [
     37.6,
     49.8
    ],
    "decisive_retrieved": [
     31.1,
     42.9
    ],
    "strict_given_sound": [
     0.4,
     11.1
    ],
    "strict_lenient": [
     0.1,
     2.2
    ],
    "pivot_retrieved": [
     4.0,
     10.1
    ],
    "corroborating_given_one": [
     3.5,
     36.0
    ],
    "sound_both_pivots": [
     1.2,
     14.2
    ],
    "rarest_followup": [
     0.0,
     19.4
    ],
    "clearing_retrieved": [
     0.6,
     4.0
    ],
    "neglect": [
     34.2,
     100.0
    ],
    "keeps_first": [
     43.8,
     100.0
    ],
    "both_suspects_queried": [
     69.7,
     81.1
    ],
    "gives_answer": [
     62.8,
     74.2
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 92,
    "strict_given_sound": 47,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 16,
    "sound_both_pivots": 47,
    "rarest_followup": 16,
    "clearing_retrieved": 250,
    "neglect": 2,
    "keeps_first": 3,
    "both_suspects_queried": 215,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 22.6,
    "strict_sound": 2.3,
    "accuracy": 48.9,
    "decisive_retrieved": 37.5,
    "first_decisive_search_median": 1,
    "strict_given_sound": 10.4,
    "strict_lenient": 3.6,
    "pivot_retrieved": 15.3,
    "corroborating_given_one": 19.0,
    "sound_both_pivots": 10.0,
    "rarest_followup": 6.9,
    "clearing_retrieved": 4.6,
    "neglect": 31.0,
    "keeps_first": 72.7,
    "both_suspects_queried": 50.5,
    "gives_answer": 68.5,
    "reaches_answer_request": 0.2,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     20.3,
     25.0
    ],
    "strict_sound": [
     1.6,
     3.3
    ],
    "accuracy": [
     46.1,
     51.7
    ],
    "decisive_retrieved": [
     34.9,
     40.2
    ],
    "strict_given_sound": [
     7.3,
     14.5
    ],
    "strict_lenient": [
     2.7,
     4.8
    ],
    "pivot_retrieved": [
     13.4,
     17.4
    ],
    "corroborating_given_one": [
     14.1,
     25.2
    ],
    "sound_both_pivots": [
     7.0,
     14.1
    ],
    "rarest_followup": [
     4.1,
     11.4
    ],
    "clearing_retrieved": [
     3.6,
     5.9
    ],
    "neglect": [
     17.3,
     49.2
    ],
    "keeps_first": [
     59.8,
     82.7
    ],
    "both_suspects_queried": [
     46.0,
     55.1
    ],
    "gives_answer": [
     65.8,
     71.0
    ],
    "reaches_answer_request": [
     0.0,
     0.6
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 464,
    "strict_given_sound": 279,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 189,
    "sound_both_pivots": 279,
    "rarest_followup": 189,
    "clearing_retrieved": 1237,
    "neglect": 29,
    "keeps_first": 55,
    "both_suspects_queried": 459,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 25.0,
    "strict_sound": 5.6,
    "accuracy": 44.8,
    "decisive_retrieved": 63.7,
    "first_decisive_search_median": 4,
    "strict_given_sound": 22.6,
    "strict_lenient": 6.0,
    "pivot_retrieved": 29.0,
    "corroborating_given_one": 15.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 18.1,
    "clearing_retrieved": 7.7,
    "neglect": 42.9,
    "keeps_first": 44.3,
    "both_suspects_queried": 57.8,
    "gives_answer": 63.7,
    "reaches_answer_request": 21.4,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     20.0,
     30.7
    ],
    "strict_sound": [
     3.4,
     9.3
    ],
    "accuracy": [
     38.7,
     51.0
    ],
    "decisive_retrieved": [
     57.6,
     69.4
    ],
    "strict_given_sound": [
     14.0,
     34.4
    ],
    "strict_lenient": [
     3.7,
     9.7
    ],
    "pivot_retrieved": [
     23.7,
     35.0
    ],
    "corroborating_given_one": [
     8.8,
     25.3
    ],
    "sound_both_pivots": [
     -0.0,
     5.8
    ],
    "rarest_followup": [
     10.9,
     28.5
    ],
    "clearing_retrieved": [
     5.0,
     11.7
    ],
    "neglect": [
     15.8,
     75.0
    ],
    "keeps_first": [
     32.5,
     56.7
    ],
    "both_suspects_queried": [
     50.6,
     64.6
    ],
    "gives_answer": [
     57.6,
     69.4
    ],
    "reaches_answer_request": [
     16.7,
     26.9
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 158,
    "strict_given_sound": 62,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 72,
    "sound_both_pivots": 62,
    "rarest_followup": 72,
    "clearing_retrieved": 248,
    "neglect": 7,
    "keeps_first": 61,
    "both_suspects_queried": 187,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 15.2,
    "strict_sound": 0.0,
    "accuracy": 23.4,
    "decisive_retrieved": 25.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.4,
    "pivot_retrieved": 10.7,
    "corroborating_given_one": 3.8,
    "sound_both_pivots": 2.7,
    "rarest_followup": 3.8,
    "clearing_retrieved": 2.9,
    "neglect": null,
    "keeps_first": 60.0,
    "both_suspects_queried": 33.0,
    "gives_answer": 33.6,
    "reaches_answer_request": 0.4,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     11.2,
     20.2
    ],
    "strict_sound": [
     0.0,
     1.6
    ],
    "accuracy": [
     18.5,
     29.1
    ],
    "decisive_retrieved": [
     20.7,
     31.7
    ],
    "strict_given_sound": [
     0.0,
     9.4
    ],
    "strict_lenient": [
     0.1,
     2.3
    ],
    "pivot_retrieved": [
     7.4,
     15.2
    ],
    "corroborating_given_one": [
     0.7,
     18.9
    ],
    "sound_both_pivots": [
     0.5,
     13.8
    ],
    "rarest_followup": [
     0.7,
     18.9
    ],
    "clearing_retrieved": [
     1.4,
     5.8
    ],
    "keeps_first": [
     23.1,
     88.2
    ],
    "both_suspects_queried": [
     24.9,
     42.3
    ],
    "gives_answer": [
     28.0,
     39.7
    ],
    "reaches_answer_request": [
     0.1,
     2.3
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 63,
    "strict_given_sound": 37,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 26,
    "sound_both_pivots": 37,
    "rarest_followup": 26,
    "clearing_retrieved": 244,
    "neglect": 0,
    "keeps_first": 5,
    "both_suspects_queried": 109,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 18.3,
    "strict_sound": 2.0,
    "accuracy": 37.4,
    "decisive_retrieved": 34.1,
    "first_decisive_search_median": 3,
    "strict_given_sound": 11.1,
    "strict_lenient": 2.0,
    "pivot_retrieved": 12.6,
    "corroborating_given_one": 9.7,
    "sound_both_pivots": 4.4,
    "rarest_followup": 3.2,
    "clearing_retrieved": 1.6,
    "neglect": null,
    "keeps_first": 32.0,
    "both_suspects_queried": 24.2,
    "gives_answer": 47.6,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     14.0,
     23.6
    ],
    "strict_sound": [
     0.9,
     4.7
    ],
    "accuracy": [
     31.6,
     43.6
    ],
    "decisive_retrieved": [
     28.5,
     40.3
    ],
    "strict_given_sound": [
     4.8,
     23.5
    ],
    "strict_lenient": [
     0.9,
     4.7
    ],
    "pivot_retrieved": [
     9.0,
     17.3
    ],
    "corroborating_given_one": [
     3.3,
     24.9
    ],
    "sound_both_pivots": [
     1.2,
     14.8
    ],
    "rarest_followup": [
     0.6,
     16.2
    ],
    "clearing_retrieved": [
     0.6,
     4.1
    ],
    "keeps_first": [
     17.2,
     51.6
    ],
    "both_suspects_queried": [
     16.7,
     33.7
    ],
    "gives_answer": [
     41.4,
     53.8
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 84,
    "strict_given_sound": 45,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 31,
    "sound_both_pivots": 45,
    "rarest_followup": 31,
    "clearing_retrieved": 246,
    "neglect": 0,
    "keeps_first": 25,
    "both_suspects_queried": 95,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 14.5,
    "strict_sound": 0.0,
    "accuracy": 33.3,
    "decisive_retrieved": 38.2,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 20.9,
    "corroborating_given_one": 28.8,
    "sound_both_pivots": 13.9,
    "rarest_followup": 3.8,
    "clearing_retrieved": 8.8,
    "neglect": 7.7,
    "keeps_first": 100.0,
    "both_suspects_queried": 26.7,
    "gives_answer": 49.8,
    "reaches_answer_request": 0.4,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     10.6,
     19.4
    ],
    "strict_sound": [
     -0.0,
     1.5
    ],
    "accuracy": [
     27.8,
     39.4
    ],
    "decisive_retrieved": [
     32.3,
     44.3
    ],
    "strict_given_sound": [
     0.0,
     9.6
    ],
    "strict_lenient": [
     -0.0,
     1.5
    ],
    "pivot_retrieved": [
     16.3,
     26.4
    ],
    "corroborating_given_one": [
     18.3,
     42.3
    ],
    "sound_both_pivots": [
     6.1,
     28.7
    ],
    "rarest_followup": [
     1.1,
     13.0
    ],
    "clearing_retrieved": [
     5.9,
     13.0
    ],
    "neglect": [
     1.4,
     33.3
    ],
    "keeps_first": [
     43.8,
     100.0
    ],
    "both_suspects_queried": [
     14.2,
     44.4
    ],
    "gives_answer": [
     43.6,
     56.0
    ],
    "reaches_answer_request": [
     0.1,
     2.2
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 95,
    "strict_given_sound": 36,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 52,
    "sound_both_pivots": 36,
    "rarest_followup": 52,
    "clearing_retrieved": 249,
    "neglect": 13,
    "keeps_first": 3,
    "both_suspects_queried": 30,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 7.6,
    "strict_sound": 0.8,
    "accuracy": 15.6,
    "decisive_retrieved": 20.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 10.5,
    "strict_lenient": 0.8,
    "pivot_retrieved": 8.0,
    "corroborating_given_one": 5.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 10.0,
    "clearing_retrieved": 2.4,
    "neglect": 100.0,
    "keeps_first": 78.9,
    "both_suspects_queried": 78.8,
    "gives_answer": 30.4,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     4.9,
     11.6
    ],
    "strict_sound": [
     0.2,
     2.9
    ],
    "accuracy": [
     11.6,
     20.6
    ],
    "decisive_retrieved": [
     16.2,
     26.3
    ],
    "strict_given_sound": [
     2.9,
     31.4
    ],
    "strict_lenient": [
     0.2,
     2.9
    ],
    "pivot_retrieved": [
     5.2,
     12.0
    ],
    "corroborating_given_one": [
     0.9,
     23.6
    ],
    "sound_both_pivots": [
     0.0,
     16.8
    ],
    "rarest_followup": [
     2.8,
     30.1
    ],
    "clearing_retrieved": [
     1.1,
     5.1
    ],
    "neglect": [
     20.7,
     100.0
    ],
    "keeps_first": [
     56.7,
     91.5
    ],
    "both_suspects_queried": [
     72.9,
     83.7
    ],
    "gives_answer": [
     25.0,
     36.4
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 52,
    "strict_given_sound": 19,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 20,
    "sound_both_pivots": 19,
    "rarest_followup": 20,
    "clearing_retrieved": 250,
    "neglect": 1,
    "keeps_first": 19,
    "both_suspects_queried": 217,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 16.1,
    "strict_sound": 1.7,
    "accuracy": 30.9,
    "decisive_retrieved": 36.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 10.6,
    "strict_lenient": 1.9,
    "pivot_retrieved": 16.2,
    "corroborating_given_one": 15.4,
    "sound_both_pivots": 4.0,
    "rarest_followup": 9.5,
    "clearing_retrieved": 4.7,
    "neglect": 23.8,
    "keeps_first": 49.6,
    "both_suspects_queried": 54.2,
    "gives_answer": 45.0,
    "reaches_answer_request": 4.4,
    "searches_median": 3
   },
   "ci": {
    "sound": [
     14.1,
     18.2
    ],
    "strict_sound": [
     1.1,
     2.6
    ],
    "accuracy": [
     28.4,
     33.5
    ],
    "decisive_retrieved": [
     33.9,
     39.3
    ],
    "strict_given_sound": [
     7.0,
     15.6
    ],
    "strict_lenient": [
     1.2,
     2.8
    ],
    "pivot_retrieved": [
     14.3,
     18.4
    ],
    "corroborating_given_one": [
     11.1,
     21.1
    ],
    "sound_both_pivots": [
     2.1,
     7.7
    ],
    "rarest_followup": [
     6.1,
     14.3
    ],
    "clearing_retrieved": [
     3.6,
     6.0
    ],
    "neglect": [
     10.6,
     45.1
    ],
    "keeps_first": [
     40.5,
     58.6
    ],
    "both_suspects_queried": [
     50.4,
     58.1
    ],
    "gives_answer": [
     42.3,
     47.8
    ],
    "reaches_answer_request": [
     3.4,
     5.7
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 452,
    "strict_given_sound": 199,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 201,
    "sound_both_pivots": 199,
    "rarest_followup": 201,
    "clearing_retrieved": 1237,
    "neglect": 21,
    "keeps_first": 113,
    "both_suspects_queried": 638,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 24.6,
    "strict_sound": 1.6,
    "accuracy": 44.4,
    "decisive_retrieved": 73.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 6.6,
    "strict_lenient": 8.1,
    "pivot_retrieved": 43.1,
    "corroborating_given_one": 36.4,
    "sound_both_pivots": 8.2,
    "rarest_followup": 24.3,
    "clearing_retrieved": 15.3,
    "neglect": 34.6,
    "keeps_first": 53.7,
    "both_suspects_queried": 46.7,
    "gives_answer": 65.3,
    "reaches_answer_request": 96.4,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     19.7,
     30.3
    ],
    "strict_sound": [
     0.6,
     4.1
    ],
    "accuracy": [
     38.3,
     50.6
    ],
    "decisive_retrieved": [
     68.0,
     78.9
    ],
    "strict_given_sound": [
     2.6,
     15.7
    ],
    "strict_lenient": [
     5.3,
     12.1
    ],
    "pivot_retrieved": [
     37.1,
     49.4
    ],
    "corroborating_given_one": [
     27.9,
     45.9
    ],
    "sound_both_pivots": [
     3.6,
     17.8
    ],
    "rarest_followup": [
     17.2,
     33.2
    ],
    "clearing_retrieved": [
     11.4,
     20.3
    ],
    "neglect": [
     19.4,
     53.8
    ],
    "keeps_first": [
     41.9,
     65.1
    ],
    "both_suspects_queried": [
     40.1,
     53.4
    ],
    "gives_answer": [
     59.2,
     71.0
    ],
    "reaches_answer_request": [
     93.2,
     98.1
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 183,
    "strict_given_sound": 61,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 107,
    "sound_both_pivots": 61,
    "rarest_followup": 107,
    "clearing_retrieved": 248,
    "neglect": 26,
    "keeps_first": 67,
    "both_suspects_queried": 212,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 19.3,
    "strict_sound": 0.4,
    "accuracy": 25.0,
    "decisive_retrieved": 76.2,
    "first_decisive_search_median": 2,
    "strict_given_sound": 2.1,
    "strict_lenient": 7.0,
    "pivot_retrieved": 42.6,
    "corroborating_given_one": 26.0,
    "sound_both_pivots": 4.3,
    "rarest_followup": 21.2,
    "clearing_retrieved": 17.2,
    "neglect": 12.5,
    "keeps_first": 35.4,
    "both_suspects_queried": 75.2,
    "gives_answer": 40.6,
    "reaches_answer_request": 98.8,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     14.8,
     24.7
    ],
    "strict_sound": [
     0.1,
     2.3
    ],
    "accuracy": [
     20.0,
     30.8
    ],
    "decisive_retrieved": [
     70.5,
     81.1
    ],
    "strict_given_sound": [
     0.4,
     11.1
    ],
    "strict_lenient": [
     4.4,
     10.9
    ],
    "pivot_retrieved": [
     36.6,
     48.9
    ],
    "corroborating_given_one": [
     18.5,
     35.1
    ],
    "sound_both_pivots": [
     1.2,
     14.2
    ],
    "rarest_followup": [
     14.4,
     30.0
    ],
    "clearing_retrieved": [
     13.0,
     22.4
    ],
    "neglect": [
     4.3,
     31.0
    ],
    "keeps_first": [
     25.8,
     46.4
    ],
    "both_suspects_queried": [
     69.2,
     80.4
    ],
    "gives_answer": [
     34.6,
     46.8
    ],
    "reaches_answer_request": [
     96.4,
     99.6
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 186,
    "strict_given_sound": 47,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 104,
    "sound_both_pivots": 47,
    "rarest_followup": 104,
    "clearing_retrieved": 244,
    "neglect": 24,
    "keeps_first": 79,
    "both_suspects_queried": 226,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 24.8,
    "strict_sound": 4.1,
    "accuracy": 34.1,
    "decisive_retrieved": 84.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 16.4,
    "strict_lenient": 10.2,
    "pivot_retrieved": 47.6,
    "corroborating_given_one": 26.5,
    "sound_both_pivots": 9.8,
    "rarest_followup": 20.5,
    "clearing_retrieved": 13.8,
    "neglect": 15.8,
    "keeps_first": 34.5,
    "both_suspects_queried": 55.7,
    "gives_answer": 50.4,
    "reaches_answer_request": 97.2,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     19.8,
     30.6
    ],
    "strict_sound": [
     2.2,
     7.3
    ],
    "accuracy": [
     28.5,
     40.3
    ],
    "decisive_retrieved": [
     79.1,
     88.2
    ],
    "strict_given_sound": [
     9.2,
     27.6
    ],
    "strict_lenient": [
     7.0,
     14.6
    ],
    "pivot_retrieved": [
     41.4,
     53.8
    ],
    "corroborating_given_one": [
     19.3,
     35.1
    ],
    "sound_both_pivots": [
     4.6,
     19.8
    ],
    "rarest_followup": [
     14.2,
     28.7
    ],
    "clearing_retrieved": [
     10.1,
     18.7
    ],
    "neglect": [
     5.5,
     37.6
    ],
    "keeps_first": [
     25.2,
     45.2
    ],
    "both_suspects_queried": [
     49.2,
     61.9
    ],
    "gives_answer": [
     44.2,
     56.6
    ],
    "reaches_answer_request": [
     94.2,
     98.6
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 207,
    "strict_given_sound": 61,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 117,
    "sound_both_pivots": 61,
    "rarest_followup": 117,
    "clearing_retrieved": 246,
    "neglect": 19,
    "keeps_first": 84,
    "both_suspects_queried": 230,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 1.2,
    "strict_sound": 0.0,
    "accuracy": 2.8,
    "decisive_retrieved": 37.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 20.9,
    "corroborating_given_one": 32.7,
    "sound_both_pivots": 33.3,
    "rarest_followup": 9.6,
    "clearing_retrieved": 12.0,
    "neglect": 5.3,
    "keeps_first": 33.3,
    "both_suspects_queried": 18.2,
    "gives_answer": 3.6,
    "reaches_answer_request": 96.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     0.4,
     3.5
    ],
    "strict_sound": [
     -0.0,
     1.5
    ],
    "accuracy": [
     1.4,
     5.7
    ],
    "decisive_retrieved": [
     31.6,
     43.5
    ],
    "strict_given_sound": [
     0.0,
     56.2
    ],
    "strict_lenient": [
     -0.0,
     1.5
    ],
    "pivot_retrieved": [
     16.3,
     26.4
    ],
    "corroborating_given_one": [
     21.5,
     46.2
    ],
    "sound_both_pivots": [
     6.1,
     79.2
    ],
    "rarest_followup": [
     4.2,
     20.6
    ],
    "clearing_retrieved": [
     8.6,
     16.7
    ],
    "neglect": [
     0.9,
     24.6
    ],
    "keeps_first": [
     6.1,
     79.2
    ],
    "both_suspects_queried": [
     7.3,
     38.5
    ],
    "gives_answer": [
     1.9,
     6.7
    ],
    "reaches_answer_request": [
     92.8,
     97.8
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 93,
    "strict_given_sound": 3,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 52,
    "sound_both_pivots": 3,
    "rarest_followup": 52,
    "clearing_retrieved": 249,
    "neglect": 19,
    "keeps_first": 3,
    "both_suspects_queried": 22,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 3.6,
    "strict_sound": 0.8,
    "accuracy": 7.2,
    "decisive_retrieved": 17.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 22.2,
    "strict_lenient": 1.6,
    "pivot_retrieved": 10.4,
    "corroborating_given_one": 19.2,
    "sound_both_pivots": 0.0,
    "rarest_followup": 7.7,
    "clearing_retrieved": 2.8,
    "neglect": 20.0,
    "keeps_first": 37.5,
    "both_suspects_queried": 89.6,
    "gives_answer": 11.6,
    "reaches_answer_request": 24.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     1.9,
     6.7
    ],
    "strict_sound": [
     0.2,
     2.9
    ],
    "accuracy": [
     4.6,
     11.1
    ],
    "decisive_retrieved": [
     13.4,
     22.8
    ],
    "strict_given_sound": [
     6.3,
     54.7
    ],
    "strict_lenient": [
     0.6,
     4.0
    ],
    "pivot_retrieved": [
     7.2,
     14.8
    ],
    "corroborating_given_one": [
     8.5,
     37.9
    ],
    "sound_both_pivots": [
     0.0,
     29.9
    ],
    "rarest_followup": [
     2.1,
     24.1
    ],
    "clearing_retrieved": [
     1.4,
     5.7
    ],
    "neglect": [
     3.6,
     62.4
    ],
    "keeps_first": [
     21.2,
     57.3
    ],
    "both_suspects_queried": [
     80.8,
     94.6
    ],
    "gives_answer": [
     8.2,
     16.2
    ],
    "reaches_answer_request": [
     19.1,
     29.7
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 44,
    "strict_given_sound": 9,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 26,
    "sound_both_pivots": 9,
    "rarest_followup": 26,
    "clearing_retrieved": 250,
    "neglect": 5,
    "keeps_first": 24,
    "both_suspects_queried": 77,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 14.6,
    "strict_sound": 1.4,
    "accuracy": 22.6,
    "decisive_retrieved": 57.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 9.4,
    "strict_lenient": 5.3,
    "pivot_retrieved": 32.8,
    "corroborating_given_one": 29.3,
    "sound_both_pivots": 7.7,
    "rarest_followup": 19.5,
    "clearing_retrieved": 12.2,
    "neglect": 18.3,
    "keeps_first": 40.1,
    "both_suspects_queried": 61.3,
    "gives_answer": 34.2,
    "reaches_answer_request": 82.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     12.8,
     16.7
    ],
    "strict_sound": [
     0.9,
     2.2
    ],
    "accuracy": [
     20.4,
     25.1
    ],
    "decisive_retrieved": [
     54.9,
     60.4
    ],
    "strict_given_sound": [
     5.9,
     14.5
    ],
    "strict_lenient": [
     4.2,
     6.7
    ],
    "pivot_retrieved": [
     30.3,
     35.5
    ],
    "corroborating_given_one": [
     25.1,
     33.9
    ],
    "sound_both_pivots": [
     4.7,
     12.6
    ],
    "rarest_followup": [
     15.9,
     23.6
    ],
    "clearing_retrieved": [
     10.5,
     14.1
    ],
    "neglect": [
     11.7,
     27.3
    ],
    "keeps_first": [
     34.3,
     46.2
    ],
    "both_suspects_queried": [
     57.8,
     64.7
    ],
    "gives_answer": [
     31.6,
     36.9
    ],
    "reaches_answer_request": [
     80.1,
     84.3
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 713,
    "strict_given_sound": 181,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 406,
    "sound_both_pivots": 181,
    "rarest_followup": 406,
    "clearing_retrieved": 1237,
    "neglect": 93,
    "keeps_first": 257,
    "both_suspects_queried": 767,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 11.7,
    "strict_sound": 0.0,
    "accuracy": 39.9,
    "decisive_retrieved": 25.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.4,
    "pivot_retrieved": 2.8,
    "corroborating_given_one": 14.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 63.7,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     8.3,
     16.3
    ],
    "strict_sound": [
     -0.0,
     1.5
    ],
    "accuracy": [
     34.0,
     46.1
    ],
    "decisive_retrieved": [
     20.0,
     30.7
    ],
    "strict_given_sound": [
     0.0,
     11.7
    ],
    "strict_lenient": [
     0.1,
     2.2
    ],
    "pivot_retrieved": [
     1.4,
     5.7
    ],
    "corroborating_given_one": [
     2.6,
     51.3
    ],
    "sound_both_pivots": [
     0.0,
     11.7
    ],
    "rarest_followup": [
     0.0,
     35.4
    ],
    "clearing_retrieved": [
     -0.0,
     1.5
    ],
    "both_suspects_queried": [
     -0.0,
     27.8
    ],
    "gives_answer": [
     57.6,
     69.4
    ],
    "reaches_answer_request": [
     -0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 62,
    "strict_given_sound": 29,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 7,
    "sound_both_pivots": 29,
    "rarest_followup": 7,
    "clearing_retrieved": 248,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 10,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 17.6,
    "strict_sound": 0.0,
    "accuracy": 46.3,
    "decisive_retrieved": 32.4,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 8.6,
    "corroborating_given_one": 4.8,
    "sound_both_pivots": 2.3,
    "rarest_followup": 0.0,
    "clearing_retrieved": 3.3,
    "neglect": 0.0,
    "keeps_first": 100.0,
    "both_suspects_queried": 28.0,
    "gives_answer": 70.1,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     13.4,
     22.9
    ],
    "strict_sound": [
     0.0,
     1.6
    ],
    "accuracy": [
     40.2,
     52.6
    ],
    "decisive_retrieved": [
     26.8,
     38.5
    ],
    "strict_given_sound": [
     0.0,
     8.2
    ],
    "strict_lenient": [
     0.0,
     1.6
    ],
    "pivot_retrieved": [
     5.7,
     12.8
    ],
    "corroborating_given_one": [
     0.8,
     22.7
    ],
    "sound_both_pivots": [
     0.4,
     12.1
    ],
    "rarest_followup": [
     0.0,
     15.5
    ],
    "clearing_retrieved": [
     1.7,
     6.3
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     43.8,
     100.0
    ],
    "both_suspects_queried": [
     19.9,
     37.8
    ],
    "gives_answer": [
     64.1,
     75.5
    ],
    "reaches_answer_request": [
     0.0,
     1.6
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 79,
    "strict_given_sound": 43,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 21,
    "sound_both_pivots": 43,
    "rarest_followup": 21,
    "clearing_retrieved": 244,
    "neglect": 1,
    "keeps_first": 3,
    "both_suspects_queried": 93,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 4.5,
    "strict_sound": 0.0,
    "accuracy": 13.8,
    "decisive_retrieved": 7.7,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 1.6,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.4,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 21.1,
    "reaches_answer_request": 0.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     2.5,
     7.8
    ],
    "strict_sound": [
     0.0,
     1.5
    ],
    "accuracy": [
     10.1,
     18.7
    ],
    "decisive_retrieved": [
     5.0,
     11.7
    ],
    "strict_given_sound": [
     0.0,
     25.9
    ],
    "strict_lenient": [
     0.0,
     1.5
    ],
    "pivot_retrieved": [
     0.6,
     4.1
    ],
    "corroborating_given_one": [
     0.0,
     49.0
    ],
    "sound_both_pivots": [
     0.0,
     25.9
    ],
    "rarest_followup": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     0.1,
     2.3
    ],
    "both_suspects_queried": [
     0.0,
     65.8
    ],
    "gives_answer": [
     16.5,
     26.7
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 19,
    "strict_given_sound": 11,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 4,
    "sound_both_pivots": 11,
    "rarest_followup": 4,
    "clearing_retrieved": 246,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 18.9,
    "strict_sound": 2.8,
    "accuracy": 29.7,
    "decisive_retrieved": 31.7,
    "first_decisive_search_median": 3,
    "strict_given_sound": 14.9,
    "strict_lenient": 3.6,
    "pivot_retrieved": 20.5,
    "corroborating_given_one": 13.7,
    "sound_both_pivots": 8.5,
    "rarest_followup": 19.6,
    "clearing_retrieved": 5.2,
    "neglect": 60.0,
    "keeps_first": 77.4,
    "both_suspects_queried": 15.6,
    "gives_answer": 43.0,
    "reaches_answer_request": 0.4,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     14.5,
     24.2
    ],
    "strict_sound": [
     1.4,
     5.7
    ],
    "accuracy": [
     24.4,
     35.7
    ],
    "decisive_retrieved": [
     26.3,
     37.7
    ],
    "strict_given_sound": [
     7.4,
     27.7
    ],
    "strict_lenient": [
     1.9,
     6.7
    ],
    "pivot_retrieved": [
     15.9,
     25.9
    ],
    "corroborating_given_one": [
     6.8,
     25.7
    ],
    "sound_both_pivots": [
     3.4,
     19.9
    ],
    "rarest_followup": [
     11.0,
     32.5
    ],
    "clearing_retrieved": [
     3.1,
     8.7
    ],
    "neglect": [
     23.1,
     88.2
    ],
    "keeps_first": [
     60.2,
     88.6
    ],
    "both_suspects_queried": [
     9.5,
     24.4
    ],
    "gives_answer": [
     37.0,
     49.2
    ],
    "reaches_answer_request": [
     0.1,
     2.2
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 79,
    "strict_given_sound": 47,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 51,
    "sound_both_pivots": 47,
    "rarest_followup": 51,
    "clearing_retrieved": 249,
    "neglect": 5,
    "keeps_first": 31,
    "both_suspects_queried": 90,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 20.0,
    "strict_sound": 3.2,
    "accuracy": 45.2,
    "decisive_retrieved": 38.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 16.0,
    "strict_lenient": 4.4,
    "pivot_retrieved": 8.8,
    "corroborating_given_one": 18.2,
    "sound_both_pivots": 6.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 2.8,
    "neglect": 75.0,
    "keeps_first": 92.3,
    "both_suspects_queried": 80.7,
    "gives_answer": 77.6,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     15.5,
     25.4
    ],
    "strict_sound": [
     1.6,
     6.2
    ],
    "accuracy": [
     39.1,
     51.4
    ],
    "decisive_retrieved": [
     32.2,
     44.2
    ],
    "strict_given_sound": [
     8.3,
     28.5
    ],
    "strict_lenient": [
     2.5,
     7.7
    ],
    "pivot_retrieved": [
     5.9,
     13.0
    ],
    "corroborating_given_one": [
     7.3,
     38.5
    ],
    "sound_both_pivots": [
     2.1,
     16.2
    ],
    "rarest_followup": [
     0.0,
     14.9
    ],
    "clearing_retrieved": [
     1.4,
     5.7
    ],
    "neglect": [
     30.1,
     95.4
    ],
    "keeps_first": [
     75.9,
     97.9
    ],
    "both_suspects_queried": [
     75.0,
     85.4
    ],
    "gives_answer": [
     72.0,
     82.3
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 95,
    "strict_given_sound": 50,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 22,
    "sound_both_pivots": 50,
    "rarest_followup": 22,
    "clearing_retrieved": 250,
    "neglect": 4,
    "keeps_first": 26,
    "both_suspects_queried": 218,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 14.6,
    "strict_sound": 1.2,
    "accuracy": 35.0,
    "decisive_retrieved": 27.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 8.3,
    "strict_lenient": 1.7,
    "pivot_retrieved": 8.5,
    "corroborating_given_one": 12.4,
    "sound_both_pivots": 4.4,
    "rarest_followup": 9.5,
    "clearing_retrieved": 2.3,
    "neglect": 60.0,
    "keeps_first": 85.0,
    "both_suspects_queried": 52.3,
    "gives_answer": 55.1,
    "reaches_answer_request": 0.1,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     12.7,
     16.6
    ],
    "strict_sound": [
     0.7,
     2.0
    ],
    "accuracy": [
     32.4,
     37.7
    ],
    "decisive_retrieved": [
     24.6,
     29.5
    ],
    "strict_given_sound": [
     5.1,
     13.3
    ],
    "strict_lenient": [
     1.1,
     2.6
    ],
    "pivot_retrieved": [
     7.1,
     10.2
    ],
    "corroborating_given_one": [
     7.4,
     20.0
    ],
    "sound_both_pivots": [
     2.3,
     8.5
    ],
    "rarest_followup": [
     5.3,
     16.6
    ],
    "clearing_retrieved": [
     1.6,
     3.3
    ],
    "neglect": [
     31.3,
     83.2
    ],
    "keeps_first": [
     73.9,
     91.9
    ],
    "both_suspects_queried": [
     47.5,
     57.1
    ],
    "gives_answer": [
     52.4,
     57.9
    ],
    "reaches_answer_request": [
     0.0,
     0.5
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 334,
    "strict_given_sound": 180,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 105,
    "sound_both_pivots": 180,
    "rarest_followup": 105,
    "clearing_retrieved": 1237,
    "neglect": 10,
    "keeps_first": 60,
    "both_suspects_queried": 413,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 18.5,
    "strict_sound": 2.8,
    "accuracy": 43.1,
    "decisive_retrieved": 44.4,
    "first_decisive_search_median": 4,
    "strict_given_sound": 15.2,
    "strict_lenient": 3.6,
    "pivot_retrieved": 9.7,
    "corroborating_given_one": 4.2,
    "sound_both_pivots": 2.2,
    "rarest_followup": 29.2,
    "clearing_retrieved": 2.0,
    "neglect": 100.0,
    "keeps_first": 57.9,
    "both_suspects_queried": 31.7,
    "gives_answer": 58.9,
    "reaches_answer_request": 0.0,
    "searches_median": 7
   },
   "ci": {
    "sound": [
     14.2,
     23.9
    ],
    "strict_sound": [
     1.4,
     5.7
    ],
    "accuracy": [
     37.1,
     49.4
    ],
    "decisive_retrieved": [
     38.3,
     50.6
    ],
    "strict_given_sound": [
     7.6,
     28.2
    ],
    "strict_lenient": [
     1.9,
     6.8
    ],
    "pivot_retrieved": [
     6.6,
     14.0
    ],
    "corroborating_given_one": [
     0.7,
     20.2
    ],
    "sound_both_pivots": [
     0.4,
     11.3
    ],
    "rarest_followup": [
     14.9,
     49.2
    ],
    "clearing_retrieved": [
     0.9,
     4.6
    ],
    "neglect": [
     20.7,
     100.0
    ],
    "keeps_first": [
     42.2,
     72.1
    ],
    "both_suspects_queried": [
     24.7,
     39.7
    ],
    "gives_answer": [
     52.7,
     64.8
    ],
    "reaches_answer_request": [
     -0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 110,
    "strict_given_sound": 46,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 24,
    "sound_both_pivots": 46,
    "rarest_followup": 24,
    "clearing_retrieved": 248,
    "neglect": 1,
    "keeps_first": 38,
    "both_suspects_queried": 145,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 13.1,
    "strict_sound": 0.4,
    "accuracy": 31.1,
    "decisive_retrieved": 31.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 3.1,
    "strict_lenient": 1.2,
    "pivot_retrieved": 13.1,
    "corroborating_given_one": 21.9,
    "sound_both_pivots": 3.1,
    "rarest_followup": 15.6,
    "clearing_retrieved": 5.7,
    "neglect": 28.6,
    "keeps_first": 85.0,
    "both_suspects_queried": 41.4,
    "gives_answer": 44.7,
    "reaches_answer_request": 0.4,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     9.4,
     17.9
    ],
    "strict_sound": [
     0.1,
     2.3
    ],
    "accuracy": [
     25.7,
     37.2
    ],
    "decisive_retrieved": [
     26.1,
     37.6
    ],
    "strict_given_sound": [
     0.6,
     15.7
    ],
    "strict_lenient": [
     0.4,
     3.6
    ],
    "pivot_retrieved": [
     9.4,
     17.9
    ],
    "corroborating_given_one": [
     11.0,
     38.8
    ],
    "sound_both_pivots": [
     0.6,
     15.7
    ],
    "rarest_followup": [
     6.9,
     31.8
    ],
    "clearing_retrieved": [
     3.4,
     9.4
    ],
    "neglect": [
     8.2,
     64.1
    ],
    "keeps_first": [
     64.0,
     94.8
    ],
    "both_suspects_queried": [
     33.3,
     49.9
    ],
    "gives_answer": [
     38.6,
     50.9
    ],
    "reaches_answer_request": [
     0.1,
     2.3
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 77,
    "strict_given_sound": 32,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 32,
    "sound_both_pivots": 32,
    "rarest_followup": 32,
    "clearing_retrieved": 244,
    "neglect": 7,
    "keeps_first": 20,
    "both_suspects_queried": 133,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 8.5,
    "strict_sound": 0.0,
    "accuracy": 25.2,
    "decisive_retrieved": 24.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.4,
    "pivot_retrieved": 11.4,
    "corroborating_given_one": 10.7,
    "sound_both_pivots": 4.8,
    "rarest_followup": 3.6,
    "clearing_retrieved": 1.2,
    "neglect": null,
    "keeps_first": 28.6,
    "both_suspects_queried": 21.9,
    "gives_answer": 36.6,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     5.7,
     12.7
    ],
    "strict_sound": [
     0.0,
     1.5
    ],
    "accuracy": [
     20.2,
     31.0
    ],
    "decisive_retrieved": [
     19.8,
     30.6
    ],
    "strict_given_sound": [
     0.0,
     15.5
    ],
    "strict_lenient": [
     0.1,
     2.3
    ],
    "pivot_retrieved": [
     8.0,
     16.0
    ],
    "corroborating_given_one": [
     3.7,
     27.2
    ],
    "sound_both_pivots": [
     0.8,
     22.7
    ],
    "rarest_followup": [
     0.6,
     17.7
    ],
    "clearing_retrieved": [
     0.4,
     3.5
    ],
    "keeps_first": [
     11.7,
     54.6
    ],
    "both_suspects_queried": [
     11.0,
     38.8
    ],
    "gives_answer": [
     30.8,
     42.8
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 61,
    "strict_given_sound": 21,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 28,
    "sound_both_pivots": 21,
    "rarest_followup": 28,
    "clearing_retrieved": 246,
    "neglect": 0,
    "keeps_first": 14,
    "both_suspects_queried": 32,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 13.7,
    "strict_sound": 0.4,
    "accuracy": 26.5,
    "decisive_retrieved": 30.1,
    "first_decisive_search_median": 3,
    "strict_given_sound": 2.9,
    "strict_lenient": 1.2,
    "pivot_retrieved": 12.0,
    "corroborating_given_one": 3.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 3.3,
    "clearing_retrieved": 1.6,
    "neglect": 50.0,
    "keeps_first": 60.0,
    "both_suspects_queried": 20.8,
    "gives_answer": 41.8,
    "reaches_answer_request": 13.3,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     9.9,
     18.5
    ],
    "strict_sound": [
     0.1,
     2.2
    ],
    "accuracy": [
     21.4,
     32.3
    ],
    "decisive_retrieved": [
     24.8,
     36.1
    ],
    "strict_given_sound": [
     0.5,
     14.9
    ],
    "strict_lenient": [
     0.4,
     3.5
    ],
    "pivot_retrieved": [
     8.6,
     16.7
    ],
    "corroborating_given_one": [
     0.6,
     16.7
    ],
    "sound_both_pivots": [
     0.0,
     10.2
    ],
    "rarest_followup": [
     0.6,
     16.7
    ],
    "clearing_retrieved": [
     0.6,
     4.1
    ],
    "neglect": [
     9.5,
     90.5
    ],
    "keeps_first": [
     38.7,
     78.1
    ],
    "both_suspects_queried": [
     13.1,
     31.6
    ],
    "gives_answer": [
     35.8,
     48.0
    ],
    "reaches_answer_request": [
     9.6,
     18.0
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 75,
    "strict_given_sound": 34,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 30,
    "sound_both_pivots": 34,
    "rarest_followup": 30,
    "clearing_retrieved": 249,
    "neglect": 2,
    "keeps_first": 20,
    "both_suspects_queried": 72,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 11.6,
    "strict_sound": 2.0,
    "accuracy": 22.0,
    "decisive_retrieved": 26.4,
    "first_decisive_search_median": 3,
    "strict_given_sound": 17.2,
    "strict_lenient": 2.0,
    "pivot_retrieved": 8.0,
    "corroborating_given_one": 10.0,
    "sound_both_pivots": 3.4,
    "rarest_followup": 0.0,
    "clearing_retrieved": 3.6,
    "neglect": 0.0,
    "keeps_first": 67.6,
    "both_suspects_queried": 81.3,
    "gives_answer": 37.6,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     8.2,
     16.2
    ],
    "strict_sound": [
     0.9,
     4.6
    ],
    "accuracy": [
     17.3,
     27.5
    ],
    "decisive_retrieved": [
     21.3,
     32.2
    ],
    "strict_given_sound": [
     7.6,
     34.5
    ],
    "strict_lenient": [
     0.9,
     4.6
    ],
    "pivot_retrieved": [
     5.2,
     12.0
    ],
    "corroborating_given_one": [
     2.8,
     30.1
    ],
    "sound_both_pivots": [
     0.6,
     17.2
    ],
    "rarest_followup": [
     -0.0,
     16.1
    ],
    "clearing_retrieved": [
     1.9,
     6.7
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     51.5,
     80.4
    ],
    "both_suspects_queried": [
     75.7,
     85.9
    ],
    "gives_answer": [
     31.8,
     43.7
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 66,
    "strict_given_sound": 29,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 20,
    "sound_both_pivots": 29,
    "rarest_followup": 20,
    "clearing_retrieved": 250,
    "neglect": 1,
    "keeps_first": 37,
    "both_suspects_queried": 225,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 13.1,
    "strict_sound": 1.1,
    "accuracy": 29.6,
    "decisive_retrieved": 31.4,
    "first_decisive_search_median": 3,
    "strict_given_sound": 8.6,
    "strict_lenient": 1.7,
    "pivot_retrieved": 10.8,
    "corroborating_given_one": 10.4,
    "sound_both_pivots": 2.5,
    "rarest_followup": 10.4,
    "clearing_retrieved": 2.8,
    "neglect": 36.4,
    "keeps_first": 62.0,
    "both_suspects_queried": 50.4,
    "gives_answer": 43.9,
    "reaches_answer_request": 2.7,
    "searches_median": 3
   },
   "ci": {
    "sound": [
     11.3,
     15.1
    ],
    "strict_sound": [
     0.7,
     1.9
    ],
    "accuracy": [
     27.1,
     32.2
    ],
    "decisive_retrieved": [
     28.9,
     34.1
    ],
    "strict_given_sound": [
     5.2,
     14.0
    ],
    "strict_lenient": [
     1.1,
     2.6
    ],
    "pivot_retrieved": [
     9.2,
     12.7
    ],
    "corroborating_given_one": [
     6.3,
     16.8
    ],
    "sound_both_pivots": [
     1.0,
     6.2
    ],
    "rarest_followup": [
     6.3,
     16.8
    ],
    "clearing_retrieved": [
     2.0,
     3.9
    ],
    "neglect": [
     15.2,
     64.6
    ],
    "keeps_first": [
     53.4,
     69.9
    ],
    "both_suspects_queried": [
     46.4,
     54.4
    ],
    "gives_answer": [
     41.2,
     46.7
    ],
    "reaches_answer_request": [
     2.0,
     3.8
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 389,
    "strict_given_sound": 162,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 134,
    "sound_both_pivots": 162,
    "rarest_followup": 134,
    "clearing_retrieved": 1237,
    "neglect": 11,
    "keeps_first": 129,
    "both_suspects_queried": 607,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 10.5,
    "strict_sound": 1.6,
    "accuracy": 16.5,
    "decisive_retrieved": 23.8,
    "first_decisive_search_median": 1,
    "strict_given_sound": 15.4,
    "strict_lenient": 5.2,
    "pivot_retrieved": 10.5,
    "corroborating_given_one": 30.8,
    "sound_both_pivots": 15.4,
    "rarest_followup": 38.5,
    "clearing_retrieved": 5.2,
    "neglect": 62.5,
    "keeps_first": 60.0,
    "both_suspects_queried": 19.4,
    "gives_answer": 22.2,
    "reaches_answer_request": 13.7,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     7.3,
     14.9
    ],
    "strict_sound": [
     0.6,
     4.1
    ],
    "accuracy": [
     12.4,
     21.7
    ],
    "decisive_retrieved": [
     18.9,
     29.5
    ],
    "strict_given_sound": [
     6.1,
     33.5
    ],
    "strict_lenient": [
     3.1,
     8.8
    ],
    "pivot_retrieved": [
     7.3,
     14.9
    ],
    "corroborating_given_one": [
     16.5,
     50.0
    ],
    "sound_both_pivots": [
     6.1,
     33.5
    ],
    "rarest_followup": [
     22.4,
     57.5
    ],
    "clearing_retrieved": [
     3.1,
     8.8
    ],
    "neglect": [
     30.6,
     86.3
    ],
    "keeps_first": [
     35.7,
     80.2
    ],
    "both_suspects_queried": [
     12.0,
     30.0
    ],
    "gives_answer": [
     17.5,
     27.8
    ],
    "reaches_answer_request": [
     10.0,
     18.5
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 59,
    "strict_given_sound": 26,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 26,
    "sound_both_pivots": 26,
    "rarest_followup": 26,
    "clearing_retrieved": 248,
    "neglect": 8,
    "keeps_first": 15,
    "both_suspects_queried": 72,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 2.5,
    "strict_sound": 0.0,
    "accuracy": 3.7,
    "decisive_retrieved": 4.1,
    "first_decisive_search_median": 4,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 2.5,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 16.7,
    "clearing_retrieved": 0.4,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 40.0,
    "gives_answer": 6.1,
    "reaches_answer_request": 2.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     1.1,
     5.3
    ],
    "strict_sound": [
     0.0,
     1.6
    ],
    "accuracy": [
     2.0,
     6.9
    ],
    "decisive_retrieved": [
     2.2,
     7.4
    ],
    "strict_given_sound": [
     0.0,
     39.0
    ],
    "strict_lenient": [
     0.0,
     1.6
    ],
    "pivot_retrieved": [
     1.1,
     5.3
    ],
    "corroborating_given_one": [
     0.0,
     39.0
    ],
    "sound_both_pivots": [
     0.0,
     39.0
    ],
    "rarest_followup": [
     3.0,
     56.4
    ],
    "clearing_retrieved": [
     0.1,
     2.3
    ],
    "keeps_first": [
     51.0,
     100.0
    ],
    "both_suspects_queried": [
     25.6,
     56.4
    ],
    "gives_answer": [
     3.8,
     9.9
    ],
    "reaches_answer_request": [
     0.9,
     4.7
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 10,
    "strict_given_sound": 6,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 6,
    "sound_both_pivots": 6,
    "rarest_followup": 6,
    "clearing_retrieved": 244,
    "neglect": 0,
    "keeps_first": 4,
    "both_suspects_queried": 35,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 7.3,
    "strict_sound": 0.4,
    "accuracy": 13.4,
    "decisive_retrieved": 14.2,
    "first_decisive_search_median": 1,
    "strict_given_sound": 5.6,
    "strict_lenient": 0.4,
    "pivot_retrieved": 4.5,
    "corroborating_given_one": 9.1,
    "sound_both_pivots": 5.6,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.4,
    "neglect": 0.0,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 19.9,
    "reaches_answer_request": 0.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     4.7,
     11.3
    ],
    "strict_sound": [
     0.1,
     2.3
    ],
    "accuracy": [
     9.7,
     18.2
    ],
    "decisive_retrieved": [
     10.4,
     19.1
    ],
    "strict_given_sound": [
     1.0,
     25.8
    ],
    "strict_lenient": [
     0.1,
     2.3
    ],
    "pivot_retrieved": [
     2.5,
     7.8
    ],
    "corroborating_given_one": [
     1.6,
     37.7
    ],
    "sound_both_pivots": [
     1.0,
     25.8
    ],
    "rarest_followup": [
     0.0,
     25.9
    ],
    "clearing_retrieved": [
     0.1,
     2.3
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     0.0,
     65.8
    ],
    "gives_answer": [
     15.4,
     25.4
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 35,
    "strict_given_sound": 18,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 11,
    "sound_both_pivots": 18,
    "rarest_followup": 11,
    "clearing_retrieved": 246,
    "neglect": 1,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 0.4,
    "strict_sound": 0.0,
    "accuracy": 0.4,
    "decisive_retrieved": 0.8,
    "first_decisive_search_median": 3.5,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.8,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 0.0,
    "gives_answer": 0.8,
    "reaches_answer_request": 0.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     0.1,
     2.2
    ],
    "strict_sound": [
     -0.0,
     1.5
    ],
    "accuracy": [
     0.1,
     2.2
    ],
    "decisive_retrieved": [
     0.2,
     2.9
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     -0.0,
     1.5
    ],
    "pivot_retrieved": [
     0.2,
     2.9
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     -0.0,
     1.5
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     0.0,
     56.2
    ],
    "gives_answer": [
     0.2,
     2.9
    ],
    "reaches_answer_request": [
     -0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 2,
    "strict_given_sound": 1,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 2,
    "sound_both_pivots": 1,
    "rarest_followup": 2,
    "clearing_retrieved": 249,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 3,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 8.4,
    "strict_sound": 0.0,
    "accuracy": 20.0,
    "decisive_retrieved": 22.4,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 4.4,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 76.2,
    "gives_answer": 36.0,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     5.6,
     12.5
    ],
    "strict_sound": [
     0.0,
     1.5
    ],
    "accuracy": [
     15.5,
     25.4
    ],
    "decisive_retrieved": [
     17.7,
     28.0
    ],
    "strict_given_sound": [
     0.0,
     15.5
    ],
    "strict_lenient": [
     0.0,
     1.5
    ],
    "pivot_retrieved": [
     2.5,
     7.7
    ],
    "corroborating_given_one": [
     0.0,
     25.9
    ],
    "sound_both_pivots": [
     0.0,
     15.5
    ],
    "rarest_followup": [
     0.0,
     25.9
    ],
    "clearing_retrieved": [
     0.0,
     1.5
    ],
    "both_suspects_queried": [
     70.0,
     81.4
    ],
    "gives_answer": [
     30.3,
     42.1
    ],
    "reaches_answer_request": [
     0.0,
     1.5
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 56,
    "strict_given_sound": 21,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 11,
    "sound_both_pivots": 21,
    "rarest_followup": 11,
    "clearing_retrieved": 250,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 210,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 5.8,
    "strict_sound": 0.4,
    "accuracy": 10.8,
    "decisive_retrieved": 13.1,
    "first_decisive_search_median": 1,
    "strict_given_sound": 6.9,
    "strict_lenient": 1.1,
    "pivot_retrieved": 4.5,
    "corroborating_given_one": 16.1,
    "sound_both_pivots": 6.9,
    "rarest_followup": 19.6,
    "clearing_retrieved": 1.2,
    "neglect": 55.6,
    "keeps_first": 70.0,
    "both_suspects_queried": 58.4,
    "gives_answer": 17.1,
    "reaches_answer_request": 3.2,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     4.6,
     7.3
    ],
    "strict_sound": [
     0.2,
     0.9
    ],
    "accuracy": [
     9.2,
     12.7
    ],
    "decisive_retrieved": [
     11.3,
     15.1
    ],
    "strict_given_sound": [
     3.0,
     15.2
    ],
    "strict_lenient": [
     0.7,
     1.9
    ],
    "pivot_retrieved": [
     3.5,
     5.8
    ],
    "corroborating_given_one": [
     8.7,
     27.8
    ],
    "sound_both_pivots": [
     3.0,
     15.2
    ],
    "rarest_followup": [
     11.3,
     31.8
    ],
    "clearing_retrieved": [
     0.7,
     2.0
    ],
    "neglect": [
     26.7,
     81.1
    ],
    "keeps_first": [
     48.1,
     85.5
    ],
    "both_suspects_queried": [
     52.9,
     63.6
    ],
    "gives_answer": [
     15.1,
     19.3
    ],
    "reaches_answer_request": [
     2.3,
     4.3
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 162,
    "strict_given_sound": 72,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 56,
    "sound_both_pivots": 72,
    "rarest_followup": 56,
    "clearing_retrieved": 1237,
    "neglect": 9,
    "keeps_first": 20,
    "both_suspects_queried": 322,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 248,
   "n_cases": 248,
   "values": {
    "sound": 8.1,
    "strict_sound": 0.4,
    "accuracy": 11.3,
    "decisive_retrieved": 77.4,
    "first_decisive_search_median": 2,
    "strict_given_sound": 5.0,
    "strict_lenient": 3.6,
    "pivot_retrieved": 41.5,
    "corroborating_given_one": 29.1,
    "sound_both_pivots": 20.0,
    "rarest_followup": 22.3,
    "clearing_retrieved": 14.9,
    "neglect": 11.1,
    "keeps_first": 19.4,
    "both_suspects_queried": 46.4,
    "gives_answer": 19.8,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     5.3,
     12.1
    ],
    "strict_sound": [
     0.1,
     2.2
    ],
    "accuracy": [
     7.9,
     15.8
    ],
    "decisive_retrieved": [
     71.8,
     82.2
    ],
    "strict_given_sound": [
     0.9,
     23.6
    ],
    "strict_lenient": [
     1.9,
     6.8
    ],
    "pivot_retrieved": [
     35.6,
     47.7
    ],
    "corroborating_given_one": [
     21.2,
     38.5
    ],
    "sound_both_pivots": [
     8.1,
     41.6
    ],
    "rarest_followup": [
     15.4,
     31.3
    ],
    "clearing_retrieved": [
     11.0,
     19.9
    ],
    "neglect": [
     3.9,
     28.1
    ],
    "keeps_first": [
     11.4,
     30.9
    ],
    "both_suspects_queried": [
     39.8,
     53.2
    ],
    "gives_answer": [
     15.3,
     25.2
    ],
    "reaches_answer_request": [
     98.5,
     100.0
    ]
   },
   "denominators": {
    "sound": 248,
    "strict_sound": 248,
    "accuracy": 248,
    "decisive_retrieved": 248,
    "first_decisive_search_median": 192,
    "strict_given_sound": 20,
    "strict_lenient": 248,
    "pivot_retrieved": 248,
    "corroborating_given_one": 103,
    "sound_both_pivots": 20,
    "rarest_followup": 103,
    "clearing_retrieved": 248,
    "neglect": 27,
    "keeps_first": 62,
    "both_suspects_queried": 209,
    "gives_answer": 248,
    "reaches_answer_request": 248,
    "searches_median": 248
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 244,
   "n_cases": 244,
   "values": {
    "sound": 4.9,
    "strict_sound": 1.2,
    "accuracy": 5.7,
    "decisive_retrieved": 83.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 25.0,
    "strict_lenient": 1.6,
    "pivot_retrieved": 47.5,
    "corroborating_given_one": 23.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 12.1,
    "clearing_retrieved": 17.2,
    "neglect": 0.0,
    "keeps_first": 4.3,
    "both_suspects_queried": 80.3,
    "gives_answer": 8.2,
    "reaches_answer_request": 100.0,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     2.8,
     8.4
    ],
    "strict_sound": [
     0.4,
     3.6
    ],
    "accuracy": [
     3.4,
     9.4
    ],
    "decisive_retrieved": [
     78.4,
     87.7
    ],
    "strict_given_sound": [
     8.9,
     53.2
    ],
    "strict_lenient": [
     0.6,
     4.1
    ],
    "pivot_retrieved": [
     41.4,
     53.8
    ],
    "corroborating_given_one": [
     16.5,
     31.7
    ],
    "sound_both_pivots": [
     0.0,
     24.3
    ],
    "rarest_followup": [
     7.3,
     19.2
    ],
    "clearing_retrieved": [
     13.0,
     22.4
    ],
    "neglect": [
     -0.0,
     14.3
    ],
    "keeps_first": [
     1.5,
     12.0
    ],
    "both_suspects_queried": [
     74.6,
     85.0
    ],
    "gives_answer": [
     5.4,
     12.3
    ],
    "reaches_answer_request": [
     98.4,
     100.0
    ]
   },
   "denominators": {
    "sound": 244,
    "strict_sound": 244,
    "accuracy": 244,
    "decisive_retrieved": 244,
    "first_decisive_search_median": 204,
    "strict_given_sound": 12,
    "strict_lenient": 244,
    "pivot_retrieved": 244,
    "corroborating_given_one": 116,
    "sound_both_pivots": 12,
    "rarest_followup": 116,
    "clearing_retrieved": 244,
    "neglect": 23,
    "keeps_first": 69,
    "both_suspects_queried": 223,
    "gives_answer": 244,
    "reaches_answer_request": 244,
    "searches_median": 244
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 246,
   "n_cases": 246,
   "values": {
    "sound": 2.4,
    "strict_sound": 0.0,
    "accuracy": 4.1,
    "decisive_retrieved": 70.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.4,
    "pivot_retrieved": 37.4,
    "corroborating_given_one": 31.5,
    "sound_both_pivots": 16.7,
    "rarest_followup": 29.3,
    "clearing_retrieved": 13.8,
    "neglect": 0.0,
    "keeps_first": 5.6,
    "both_suspects_queried": 44.7,
    "gives_answer": 6.1,
    "reaches_answer_request": 98.4,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     1.1,
     5.2
    ],
    "strict_sound": [
     0.0,
     1.5
    ],
    "accuracy": [
     2.2,
     7.3
    ],
    "decisive_retrieved": [
     64.8,
     76.1
    ],
    "strict_given_sound": [
     0.0,
     39.0
    ],
    "strict_lenient": [
     0.1,
     2.3
    ],
    "pivot_retrieved": [
     31.6,
     43.6
    ],
    "corroborating_given_one": [
     22.9,
     41.6
    ],
    "sound_both_pivots": [
     3.0,
     56.4
    ],
    "rarest_followup": [
     21.0,
     39.3
    ],
    "clearing_retrieved": [
     10.1,
     18.7
    ],
    "neglect": [
     -0.0,
     14.3
    ],
    "keeps_first": [
     2.2,
     13.6
    ],
    "both_suspects_queried": [
     38.2,
     51.3
    ],
    "gives_answer": [
     3.7,
     9.8
    ],
    "reaches_answer_request": [
     95.9,
     99.4
    ]
   },
   "denominators": {
    "sound": 246,
    "strict_sound": 246,
    "accuracy": 246,
    "decisive_retrieved": 246,
    "first_decisive_search_median": 174,
    "strict_given_sound": 6,
    "strict_lenient": 246,
    "pivot_retrieved": 246,
    "corroborating_given_one": 92,
    "sound_both_pivots": 6,
    "rarest_followup": 92,
    "clearing_retrieved": 246,
    "neglect": 23,
    "keeps_first": 71,
    "both_suspects_queried": 215,
    "gives_answer": 246,
    "reaches_answer_request": 246,
    "searches_median": 246
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 249,
   "n_cases": 249,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 63.1,
    "first_decisive_search_median": 3,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 39.4,
    "corroborating_given_one": 31.6,
    "sound_both_pivots": null,
    "rarest_followup": 13.3,
    "clearing_retrieved": 18.5,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 33.1,
    "gives_answer": 0.0,
    "reaches_answer_request": 99.6,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     -0.0,
     1.5
    ],
    "strict_sound": [
     -0.0,
     1.5
    ],
    "accuracy": [
     -0.0,
     1.5
    ],
    "decisive_retrieved": [
     56.9,
     68.8
    ],
    "strict_lenient": [
     -0.0,
     1.5
    ],
    "pivot_retrieved": [
     33.5,
     45.5
    ],
    "corroborating_given_one": [
     23.3,
     41.4
    ],
    "rarest_followup": [
     7.9,
     21.4
    ],
    "clearing_retrieved": [
     14.1,
     23.8
    ],
    "neglect": [
     0.0,
     12.1
    ],
    "keeps_first": [
     0.0,
     9.0
    ],
    "both_suspects_queried": [
     25.7,
     41.5
    ],
    "gives_answer": [
     -0.0,
     1.5
    ],
    "reaches_answer_request": [
     97.8,
     99.9
    ]
   },
   "denominators": {
    "sound": 249,
    "strict_sound": 249,
    "accuracy": 249,
    "decisive_retrieved": 249,
    "first_decisive_search_median": 157,
    "strict_given_sound": 0,
    "strict_lenient": 249,
    "pivot_retrieved": 249,
    "corroborating_given_one": 98,
    "sound_both_pivots": 0,
    "rarest_followup": 98,
    "clearing_retrieved": 249,
    "neglect": 28,
    "keeps_first": 39,
    "both_suspects_queried": 133,
    "gives_answer": 249,
    "reaches_answer_request": 249,
    "searches_median": 249
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 250,
   "n_cases": 250,
   "values": {
    "sound": 6.0,
    "strict_sound": 0.4,
    "accuracy": 11.6,
    "decisive_retrieved": 69.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 6.7,
    "strict_lenient": 3.2,
    "pivot_retrieved": 35.6,
    "corroborating_given_one": 27.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 9.0,
    "clearing_retrieved": 13.2,
    "neglect": 5.9,
    "keeps_first": 12.5,
    "both_suspects_queried": 93.5,
    "gives_answer": 18.0,
    "reaches_answer_request": 100.0,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     3.7,
     9.7
    ],
    "strict_sound": [
     0.1,
     2.2
    ],
    "accuracy": [
     8.2,
     16.2
    ],
    "decisive_retrieved": [
     63.6,
     75.0
    ],
    "strict_given_sound": [
     1.2,
     29.8
    ],
    "strict_lenient": [
     1.6,
     6.2
    ],
    "pivot_retrieved": [
     29.9,
     41.7
    ],
    "corroborating_given_one": [
     18.8,
     37.0
    ],
    "sound_both_pivots": [
     -0.0,
     20.4
    ],
    "rarest_followup": [
     4.6,
     16.7
    ],
    "clearing_retrieved": [
     9.6,
     18.0
    ],
    "neglect": [
     1.0,
     27.0
    ],
    "keeps_first": [
     7.1,
     21.0
    ],
    "both_suspects_queried": [
     89.7,
     96.0
    ],
    "gives_answer": [
     13.7,
     23.2
    ],
    "reaches_answer_request": [
     98.5,
     100.0
    ]
   },
   "denominators": {
    "sound": 250,
    "strict_sound": 250,
    "accuracy": 250,
    "decisive_retrieved": 250,
    "first_decisive_search_median": 174,
    "strict_given_sound": 15,
    "strict_lenient": 250,
    "pivot_retrieved": 250,
    "corroborating_given_one": 89,
    "sound_both_pivots": 15,
    "rarest_followup": 89,
    "clearing_retrieved": 250,
    "neglect": 17,
    "keeps_first": 88,
    "both_suspects_queried": 246,
    "gives_answer": 250,
    "reaches_answer_request": 250,
    "searches_median": 250
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 1237,
   "n_cases": 1237,
   "values": {
    "sound": 4.3,
    "strict_sound": 0.4,
    "accuracy": 6.5,
    "decisive_retrieved": 72.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 9.4,
    "strict_lenient": 1.8,
    "pivot_retrieved": 40.3,
    "corroborating_given_one": 28.3,
    "sound_both_pivots": 9.4,
    "rarest_followup": 17.1,
    "clearing_retrieved": 15.5,
    "neglect": 3.4,
    "keeps_first": 9.1,
    "both_suspects_queried": 63.0,
    "gives_answer": 10.4,
    "reaches_answer_request": 99.6,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     3.3,
     5.6
    ],
    "strict_sound": [
     0.2,
     0.9
    ],
    "accuracy": [
     5.3,
     8.1
    ],
    "decisive_retrieved": [
     70.3,
     75.2
    ],
    "strict_given_sound": [
     4.1,
     20.3
    ],
    "strict_lenient": [
     1.2,
     2.7
    ],
    "pivot_retrieved": [
     37.6,
     43.0
    ],
    "corroborating_given_one": [
     24.5,
     32.4
    ],
    "sound_both_pivots": [
     4.1,
     20.3
    ],
    "rarest_followup": [
     14.0,
     20.6
    ],
    "clearing_retrieved": [
     13.6,
     17.6
    ],
    "neglect": [
     1.3,
     8.4
    ],
    "keeps_first": [
     6.5,
     12.7
    ],
    "both_suspects_queried": [
     60.0,
     65.9
    ],
    "gives_answer": [
     8.8,
     12.3
    ],
    "reaches_answer_request": [
     99.1,
     99.8
    ]
   },
   "denominators": {
    "sound": 1237,
    "strict_sound": 1237,
    "accuracy": 1237,
    "decisive_retrieved": 1237,
    "first_decisive_search_median": 901,
    "strict_given_sound": 53,
    "strict_lenient": 1237,
    "pivot_retrieved": 1237,
    "corroborating_given_one": 498,
    "sound_both_pivots": 53,
    "rarest_followup": 498,
    "clearing_retrieved": 1237,
    "neglect": 118,
    "keeps_first": 329,
    "both_suspects_queried": 1026,
    "gives_answer": 1237,
    "reaches_answer_request": 1237,
    "searches_median": 1237
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "full",
   "n": 3968,
   "n_cases": 248,
   "values": {
    "sound": 41.1,
    "strict_sound": 19.5,
    "accuracy": 56.8,
    "decisive_retrieved": 69.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 47.5,
    "strict_lenient": 23.6,
    "pivot_retrieved": 39.3,
    "corroborating_given_one": 39.4,
    "sound_both_pivots": 12.8,
    "rarest_followup": 28.1,
    "clearing_retrieved": 16.3,
    "neglect": 26.4,
    "keeps_first": 44.9,
    "both_suspects_queried": 53.3,
    "gives_answer": 75.1,
    "reaches_answer_request": 37.4,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     39.6,
     42.6
    ],
    "strict_sound": [
     18.3,
     20.8
    ],
    "accuracy": [
     55.2,
     58.3
    ],
    "decisive_retrieved": [
     68.3,
     71.2
    ],
    "strict_given_sound": [
     45.1,
     50.0
    ],
    "strict_lenient": [
     22.3,
     24.9
    ],
    "pivot_retrieved": [
     37.8,
     40.8
    ],
    "corroborating_given_one": [
     37.0,
     41.8
    ],
    "sound_both_pivots": [
     11.3,
     14.5
    ],
    "rarest_followup": [
     26.0,
     30.4
    ],
    "clearing_retrieved": [
     15.2,
     17.5
    ],
    "neglect": [
     22.5,
     30.6
    ],
    "keeps_first": [
     41.7,
     48.2
    ],
    "both_suspects_queried": [
     51.5,
     55.0
    ],
    "gives_answer": [
     73.7,
     76.4
    ],
    "reaches_answer_request": [
     35.9,
     38.9
    ]
   },
   "denominators": {
    "sound": 3968,
    "strict_sound": 3968,
    "accuracy": 3968,
    "decisive_retrieved": 3968,
    "first_decisive_search_median": 2768,
    "strict_given_sound": 1630,
    "strict_lenient": 3968,
    "pivot_retrieved": 3968,
    "corroborating_given_one": 1560,
    "sound_both_pivots": 1630,
    "rarest_followup": 1560,
    "clearing_retrieved": 3968,
    "neglect": 451,
    "keeps_first": 910,
    "both_suspects_queried": 3100,
    "gives_answer": 3968,
    "reaches_answer_request": 3968,
    "searches_median": 3968
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "full",
   "n": 3904,
   "n_cases": 244,
   "values": {
    "sound": 38.8,
    "strict_sound": 18.8,
    "accuracy": 51.2,
    "decisive_retrieved": 66.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 48.5,
    "strict_lenient": 23.0,
    "pivot_retrieved": 40.1,
    "corroborating_given_one": 37.4,
    "sound_both_pivots": 16.4,
    "rarest_followup": 23.6,
    "clearing_retrieved": 18.5,
    "neglect": 25.8,
    "keeps_first": 42.6,
    "both_suspects_queried": 67.9,
    "gives_answer": 68.0,
    "reaches_answer_request": 40.2,
    "searches_median": 17
   },
   "ci": {
    "sound": [
     37.3,
     40.3
    ],
    "strict_sound": [
     17.6,
     20.1
    ],
    "accuracy": [
     49.6,
     52.7
    ],
    "decisive_retrieved": [
     65.4,
     68.3
    ],
    "strict_given_sound": [
     46.0,
     51.0
    ],
    "strict_lenient": [
     21.7,
     24.3
    ],
    "pivot_retrieved": [
     38.6,
     41.7
    ],
    "corroborating_given_one": [
     35.1,
     39.8
    ],
    "sound_both_pivots": [
     14.7,
     18.4
    ],
    "rarest_followup": [
     21.6,
     25.8
    ],
    "clearing_retrieved": [
     17.3,
     19.7
    ],
    "neglect": [
     22.0,
     29.9
    ],
    "keeps_first": [
     39.2,
     46.0
    ],
    "both_suspects_queried": [
     66.2,
     69.5
    ],
    "gives_answer": [
     66.5,
     69.5
    ],
    "reaches_answer_request": [
     38.6,
     41.7
    ]
   },
   "denominators": {
    "sound": 3904,
    "strict_sound": 3904,
    "accuracy": 3904,
    "decisive_retrieved": 3904,
    "first_decisive_search_median": 2610,
    "strict_given_sound": 1514,
    "strict_lenient": 3904,
    "pivot_retrieved": 3904,
    "corroborating_given_one": 1566,
    "sound_both_pivots": 1514,
    "rarest_followup": 1566,
    "clearing_retrieved": 3904,
    "neglect": 462,
    "keeps_first": 822,
    "both_suspects_queried": 3052,
    "gives_answer": 3904,
    "reaches_answer_request": 3904,
    "searches_median": 3904
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "full",
   "n": 3936,
   "n_cases": 246,
   "values": {
    "sound": 38.5,
    "strict_sound": 19.3,
    "accuracy": 48.7,
    "decisive_retrieved": 65.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 23.9,
    "pivot_retrieved": 36.3,
    "corroborating_given_one": 33.4,
    "sound_both_pivots": 12.5,
    "rarest_followup": 25.1,
    "clearing_retrieved": 13.0,
    "neglect": 22.6,
    "keeps_first": 38.9,
    "both_suspects_queried": 53.4,
    "gives_answer": 65.1,
    "reaches_answer_request": 34.1,
    "searches_median": 13
   },
   "ci": {
    "sound": [
     37.0,
     40.1
    ],
    "strict_sound": [
     18.1,
     20.5
    ],
    "accuracy": [
     47.2,
     50.3
    ],
    "decisive_retrieved": [
     63.6,
     66.6
    ],
    "strict_given_sound": [
     47.5,
     52.5
    ],
    "strict_lenient": [
     22.6,
     25.2
    ],
    "pivot_retrieved": [
     34.8,
     37.8
    ],
    "corroborating_given_one": [
     31.0,
     35.9
    ],
    "sound_both_pivots": [
     11.0,
     14.3
    ],
    "rarest_followup": [
     22.9,
     27.4
    ],
    "clearing_retrieved": [
     11.9,
     14.0
    ],
    "neglect": [
     18.5,
     27.4
    ],
    "keeps_first": [
     35.9,
     42.1
    ],
    "both_suspects_queried": [
     51.5,
     55.2
    ],
    "gives_answer": [
     63.6,
     66.6
    ],
    "reaches_answer_request": [
     32.7,
     35.6
    ]
   },
   "denominators": {
    "sound": 3936,
    "strict_sound": 3936,
    "accuracy": 3936,
    "decisive_retrieved": 3936,
    "first_decisive_search_median": 2562,
    "strict_given_sound": 1517,
    "strict_lenient": 3936,
    "pivot_retrieved": 3936,
    "corroborating_given_one": 1429,
    "sound_both_pivots": 1517,
    "rarest_followup": 1429,
    "clearing_retrieved": 3936,
    "neglect": 336,
    "keeps_first": 963,
    "both_suspects_queried": 2756,
    "gives_answer": 3936,
    "reaches_answer_request": 3936,
    "searches_median": 3936
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "full",
   "n": 3984,
   "n_cases": 249,
   "values": {
    "sound": 30.1,
    "strict_sound": 8.6,
    "accuracy": 42.6,
    "decisive_retrieved": 57.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 28.5,
    "strict_lenient": 11.1,
    "pivot_retrieved": 37.1,
    "corroborating_given_one": 38.2,
    "sound_both_pivots": 18.7,
    "rarest_followup": 15.2,
    "clearing_retrieved": 17.1,
    "neglect": 22.6,
    "keeps_first": 44.4,
    "both_suspects_queried": 45.6,
    "gives_answer": 57.5,
    "reaches_answer_request": 35.7,
    "searches_median": 15
   },
   "ci": {
    "sound": [
     28.7,
     31.5
    ],
    "strict_sound": [
     7.8,
     9.5
    ],
    "accuracy": [
     41.0,
     44.1
    ],
    "decisive_retrieved": [
     56.1,
     59.2
    ],
    "strict_given_sound": [
     26.0,
     31.1
    ],
    "strict_lenient": [
     10.1,
     12.1
    ],
    "pivot_retrieved": [
     35.6,
     38.6
    ],
    "corroborating_given_one": [
     35.7,
     40.7
    ],
    "sound_both_pivots": [
     16.6,
     21.0
    ],
    "rarest_followup": [
     13.4,
     17.1
    ],
    "clearing_retrieved": [
     16.0,
     18.3
    ],
    "neglect": [
     19.0,
     26.7
    ],
    "keeps_first": [
     40.9,
     48.0
    ],
    "both_suspects_queried": [
     43.6,
     47.6
    ],
    "gives_answer": [
     55.9,
     59.0
    ],
    "reaches_answer_request": [
     34.2,
     37.2
    ]
   },
   "denominators": {
    "sound": 3984,
    "strict_sound": 3984,
    "accuracy": 3984,
    "decisive_retrieved": 3984,
    "first_decisive_search_median": 2296,
    "strict_given_sound": 1199,
    "strict_lenient": 3984,
    "pivot_retrieved": 3984,
    "corroborating_given_one": 1477,
    "sound_both_pivots": 1199,
    "rarest_followup": 1477,
    "clearing_retrieved": 3984,
    "neglect": 451,
    "keeps_first": 747,
    "both_suspects_queried": 2340,
    "gives_answer": 3984,
    "reaches_answer_request": 3984,
    "searches_median": 3984
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "full",
   "n": 4000,
   "n_cases": 250,
   "values": {
    "sound": 38.2,
    "strict_sound": 21.7,
    "accuracy": 48.4,
    "decisive_retrieved": 60.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 56.7,
    "strict_lenient": 25.4,
    "pivot_retrieved": 28.7,
    "corroborating_given_one": 36.7,
    "sound_both_pivots": 9.3,
    "rarest_followup": 14.9,
    "clearing_retrieved": 11.8,
    "neglect": 27.6,
    "keeps_first": 51.1,
    "both_suspects_queried": 89.4,
    "gives_answer": 69.0,
    "reaches_answer_request": 23.3,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     36.7,
     39.7
    ],
    "strict_sound": [
     20.4,
     23.0
    ],
    "accuracy": [
     46.8,
     49.9
    ],
    "decisive_retrieved": [
     59.1,
     62.2
    ],
    "strict_given_sound": [
     54.2,
     59.2
    ],
    "strict_lenient": [
     24.1,
     26.7
    ],
    "pivot_retrieved": [
     27.3,
     30.1
    ],
    "corroborating_given_one": [
     33.9,
     39.5
    ],
    "sound_both_pivots": [
     7.9,
     10.9
    ],
    "rarest_followup": [
     13.0,
     17.1
    ],
    "clearing_retrieved": [
     10.8,
     12.8
    ],
    "neglect": [
     22.7,
     33.0
    ],
    "keeps_first": [
     48.0,
     54.3
    ],
    "both_suspects_queried": [
     88.4,
     90.4
    ],
    "gives_answer": [
     67.5,
     70.4
    ],
    "reaches_answer_request": [
     22.0,
     24.7
    ]
   },
   "denominators": {
    "sound": 4000,
    "strict_sound": 4000,
    "accuracy": 4000,
    "decisive_retrieved": 4000,
    "first_decisive_search_median": 2426,
    "strict_given_sound": 1527,
    "strict_lenient": 4000,
    "pivot_retrieved": 4000,
    "corroborating_given_one": 1148,
    "sound_both_pivots": 1527,
    "rarest_followup": 1148,
    "clearing_retrieved": 4000,
    "neglect": 283,
    "keeps_first": 976,
    "both_suspects_queried": 3568,
    "gives_answer": 4000,
    "reaches_answer_request": 4000,
    "searches_median": 4000
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "full",
   "n": 19792,
   "n_cases": 1237,
   "values": {
    "sound": 37.3,
    "strict_sound": 17.6,
    "accuracy": 49.5,
    "decisive_retrieved": 64.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 47.0,
    "strict_lenient": 21.4,
    "pivot_retrieved": 36.3,
    "corroborating_given_one": 37.1,
    "sound_both_pivots": 13.7,
    "rarest_followup": 21.8,
    "clearing_retrieved": 15.3,
    "neglect": 24.9,
    "keeps_first": 44.5,
    "both_suspects_queried": 63.8,
    "gives_answer": 66.9,
    "reaches_answer_request": 34.1,
    "searches_median": 12
   },
   "ci": {
    "sound": [
     36.7,
     38.0
    ],
    "strict_sound": [
     17.0,
     18.1
    ],
    "accuracy": [
     48.8,
     50.2
    ],
    "decisive_retrieved": [
     63.3,
     64.6
    ],
    "strict_given_sound": [
     45.9,
     48.2
    ],
    "strict_lenient": [
     20.8,
     21.9
    ],
    "pivot_retrieved": [
     35.6,
     36.9
    ],
    "corroborating_given_one": [
     36.0,
     38.2
    ],
    "sound_both_pivots": [
     13.0,
     14.5
    ],
    "rarest_followup": [
     20.8,
     22.7
    ],
    "clearing_retrieved": [
     14.8,
     15.8
    ],
    "neglect": [
     23.1,
     26.9
    ],
    "keeps_first": [
     43.0,
     45.9
    ],
    "both_suspects_queried": [
     63.0,
     64.6
    ],
    "gives_answer": [
     66.3,
     67.6
    ],
    "reaches_answer_request": [
     33.4,
     34.8
    ]
   },
   "denominators": {
    "sound": 19792,
    "strict_sound": 19792,
    "accuracy": 19792,
    "decisive_retrieved": 19792,
    "first_decisive_search_median": 12662,
    "strict_given_sound": 7387,
    "strict_lenient": 19792,
    "pivot_retrieved": 19792,
    "corroborating_given_one": 7180,
    "sound_both_pivots": 7387,
    "rarest_followup": 7180,
    "clearing_retrieved": 19792,
    "neglect": 1983,
    "keeps_first": 4418,
    "both_suspects_queried": 14816,
    "gives_answer": 19792,
    "reaches_answer_request": 19792,
    "searches_median": 19792
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 75.0,
    "strict_sound": 50.0,
    "accuracy": 100.0,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 5,
    "strict_given_sound": 66.7,
    "strict_lenient": 75.0,
    "pivot_retrieved": 75.0,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 33.3,
    "rarest_followup": 66.7,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 50.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 10.5
   },
   "ci": {
    "sound": [
     30.1,
     95.4
    ],
    "strict_sound": [
     15.0,
     85.0
    ],
    "accuracy": [
     51.0,
     100.0
    ],
    "decisive_retrieved": [
     30.1,
     95.4
    ],
    "strict_given_sound": [
     20.8,
     93.9
    ],
    "strict_lenient": [
     30.1,
     95.4
    ],
    "pivot_retrieved": [
     30.1,
     95.4
    ],
    "corroborating_given_one": [
     6.1,
     79.2
    ],
    "sound_both_pivots": [
     6.1,
     79.2
    ],
    "rarest_followup": [
     20.8,
     93.9
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     15.0,
     85.0
    ],
    "gives_answer": [
     51.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     49.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 3,
    "strict_given_sound": 3,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 3,
    "sound_both_pivots": 3,
    "rarest_followup": 3,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 83.3,
    "strict_sound": 33.3,
    "accuracy": 83.3,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 40.0,
    "strict_lenient": 50.0,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 40.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 33.3,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 66.7,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 12
   },
   "ci": {
    "sound": [
     43.6,
     97.0
    ],
    "strict_sound": [
     9.7,
     70.0
    ],
    "accuracy": [
     43.6,
     97.0
    ],
    "decisive_retrieved": [
     61.0,
     100.0
    ],
    "strict_given_sound": [
     11.8,
     76.9
    ],
    "strict_lenient": [
     18.8,
     81.2
    ],
    "pivot_retrieved": [
     9.7,
     70.0
    ],
    "corroborating_given_one": [
     34.2,
     100.0
    ],
    "sound_both_pivots": [
     11.8,
     76.9
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     9.7,
     70.0
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     30.0,
     90.3
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 6,
    "strict_given_sound": 5,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 2,
    "sound_both_pivots": 5,
    "rarest_followup": 2,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 66.7,
    "strict_sound": 55.6,
    "accuracy": 77.8,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 1,
    "strict_given_sound": 83.3,
    "strict_lenient": 55.6,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 37.5,
    "gives_answer": 88.9,
    "reaches_answer_request": 0.0,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     35.4,
     87.9
    ],
    "strict_sound": [
     26.7,
     81.1
    ],
    "accuracy": [
     45.3,
     93.7
    ],
    "decisive_retrieved": [
     56.5,
     98.0
    ],
    "strict_given_sound": [
     43.6,
     97.0
    ],
    "strict_lenient": [
     26.7,
     81.1
    ],
    "pivot_retrieved": [
     12.1,
     64.6
    ],
    "corroborating_given_one": [
     6.1,
     79.2
    ],
    "sound_both_pivots": [
     0.0,
     39.0
    ],
    "rarest_followup": [
     0.0,
     56.2
    ],
    "clearing_retrieved": [
     0.0,
     29.9
    ],
    "both_suspects_queried": [
     13.7,
     69.4
    ],
    "gives_answer": [
     56.5,
     98.0
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 8,
    "strict_given_sound": 6,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 3,
    "sound_both_pivots": 6,
    "rarest_followup": 3,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 8,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 62.5,
    "strict_sound": 25.0,
    "accuracy": 75.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 40.0,
    "strict_lenient": 25.0,
    "pivot_retrieved": 75.0,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 20.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 50.0,
    "neglect": 0.0,
    "keeps_first": 33.3,
    "both_suspects_queried": 37.5,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 9.5
   },
   "ci": {
    "sound": [
     30.6,
     86.3
    ],
    "strict_sound": [
     7.1,
     59.1
    ],
    "accuracy": [
     40.9,
     92.9
    ],
    "decisive_retrieved": [
     67.6,
     100.0
    ],
    "strict_given_sound": [
     11.8,
     76.9
    ],
    "strict_lenient": [
     7.1,
     59.1
    ],
    "pivot_retrieved": [
     40.9,
     92.9
    ],
    "corroborating_given_one": [
     18.8,
     81.2
    ],
    "sound_both_pivots": [
     3.6,
     62.4
    ],
    "rarest_followup": [
     0.0,
     39.0
    ],
    "clearing_retrieved": [
     21.5,
     78.5
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     6.1,
     79.2
    ],
    "both_suspects_queried": [
     13.7,
     69.4
    ],
    "gives_answer": [
     67.6,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 8,
    "strict_given_sound": 5,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 6,
    "sound_both_pivots": 5,
    "rarest_followup": 6,
    "clearing_retrieved": 8,
    "neglect": 2,
    "keeps_first": 3,
    "both_suspects_queried": 8,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 80.0,
    "strict_sound": 60.0,
    "accuracy": 100.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 75.0,
    "strict_lenient": 60.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 8
   },
   "ci": {
    "sound": [
     37.6,
     96.4
    ],
    "strict_sound": [
     23.1,
     88.2
    ],
    "accuracy": [
     56.6,
     100.0
    ],
    "decisive_retrieved": [
     56.6,
     100.0
    ],
    "strict_given_sound": [
     30.1,
     95.4
    ],
    "strict_lenient": [
     23.1,
     88.2
    ],
    "pivot_retrieved": [
     3.6,
     62.4
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "sound_both_pivots": [
     0.0,
     49.0
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     56.6,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 5,
    "strict_given_sound": 4,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 1,
    "sound_both_pivots": 4,
    "rarest_followup": 1,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Qwen3.6-27B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 71.9,
    "strict_sound": 43.8,
    "accuracy": 84.4,
    "decisive_retrieved": 93.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 60.9,
    "strict_lenient": 50.0,
    "pivot_retrieved": 46.9,
    "corroborating_given_one": 46.7,
    "sound_both_pivots": 17.4,
    "rarest_followup": 13.3,
    "clearing_retrieved": 18.8,
    "neglect": 0.0,
    "keeps_first": 33.3,
    "both_suspects_queried": 54.8,
    "gives_answer": 96.9,
    "reaches_answer_request": 0.0,
    "searches_median": 9
   },
   "ci": {
    "sound": [
     54.6,
     84.4
    ],
    "strict_sound": [
     28.2,
     60.7
    ],
    "accuracy": [
     68.2,
     93.1
    ],
    "decisive_retrieved": [
     79.9,
     98.3
    ],
    "strict_given_sound": [
     40.8,
     77.8
    ],
    "strict_lenient": [
     33.6,
     66.4
    ],
    "pivot_retrieved": [
     30.9,
     63.6
    ],
    "corroborating_given_one": [
     24.8,
     69.9
    ],
    "sound_both_pivots": [
     7.0,
     37.1
    ],
    "rarest_followup": [
     3.7,
     37.9
    ],
    "clearing_retrieved": [
     8.9,
     35.3
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     9.7,
     70.0
    ],
    "both_suspects_queried": [
     37.8,
     70.8
    ],
    "gives_answer": [
     84.3,
     99.4
    ],
    "reaches_answer_request": [
     0.0,
     10.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 30,
    "strict_given_sound": 23,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 15,
    "sound_both_pivots": 23,
    "rarest_followup": 15,
    "clearing_retrieved": 32,
    "neglect": 2,
    "keeps_first": 6,
    "both_suspects_queried": 31,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.6-27B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 75.0,
    "strict_sound": 25.0,
    "accuracy": 75.0,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 33.3,
    "strict_lenient": 75.0,
    "pivot_retrieved": 75.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 66.7,
    "clearing_retrieved": 50.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 75.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 75.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     30.1,
     95.4
    ],
    "strict_sound": [
     4.6,
     69.9
    ],
    "accuracy": [
     30.1,
     95.4
    ],
    "decisive_retrieved": [
     30.1,
     95.4
    ],
    "strict_given_sound": [
     6.1,
     79.2
    ],
    "strict_lenient": [
     30.1,
     95.4
    ],
    "pivot_retrieved": [
     30.1,
     95.4
    ],
    "corroborating_given_one": [
     0.0,
     56.2
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     20.8,
     93.9
    ],
    "clearing_retrieved": [
     15.0,
     85.0
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     30.1,
     95.4
    ],
    "gives_answer": [
     51.0,
     100.0
    ],
    "reaches_answer_request": [
     30.1,
     95.4
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 3,
    "strict_given_sound": 3,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 3,
    "sound_both_pivots": 3,
    "rarest_followup": 3,
    "clearing_retrieved": 4,
    "neglect": 2,
    "keeps_first": 1,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 66.7,
    "strict_sound": 33.3,
    "accuracy": 66.7,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 50.0,
    "strict_lenient": 50.0,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 66.7,
    "sound_both_pivots": 25.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 80.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 83.3,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     30.0,
     90.3
    ],
    "strict_sound": [
     9.7,
     70.0
    ],
    "accuracy": [
     30.0,
     90.3
    ],
    "decisive_retrieved": [
     61.0,
     100.0
    ],
    "strict_given_sound": [
     15.0,
     85.0
    ],
    "strict_lenient": [
     18.8,
     81.2
    ],
    "pivot_retrieved": [
     18.8,
     81.2
    ],
    "corroborating_given_one": [
     20.8,
     93.9
    ],
    "sound_both_pivots": [
     4.6,
     69.9
    ],
    "rarest_followup": [
     0.0,
     56.2
    ],
    "clearing_retrieved": [
     0.0,
     39.0
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     37.6,
     96.4
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     43.6,
     97.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 6,
    "strict_given_sound": 4,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 3,
    "sound_both_pivots": 4,
    "rarest_followup": 3,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 5,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 77.8,
    "strict_sound": 55.6,
    "accuracy": 88.9,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 71.4,
    "strict_lenient": 66.7,
    "pivot_retrieved": 44.4,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 25.0,
    "clearing_retrieved": 11.1,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 55.6,
    "gives_answer": 88.9,
    "reaches_answer_request": 88.9,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     45.3,
     93.7
    ],
    "strict_sound": [
     26.7,
     81.1
    ],
    "accuracy": [
     56.5,
     98.0
    ],
    "decisive_retrieved": [
     70.1,
     100.0
    ],
    "strict_given_sound": [
     35.9,
     91.8
    ],
    "strict_lenient": [
     35.4,
     87.9
    ],
    "pivot_retrieved": [
     18.9,
     73.3
    ],
    "corroborating_given_one": [
     4.6,
     69.9
    ],
    "sound_both_pivots": [
     0.0,
     35.4
    ],
    "rarest_followup": [
     4.6,
     69.9
    ],
    "clearing_retrieved": [
     2.0,
     43.5
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     26.7,
     81.1
    ],
    "gives_answer": [
     56.5,
     98.0
    ],
    "reaches_answer_request": [
     56.5,
     98.0
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 9,
    "strict_given_sound": 7,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 4,
    "sound_both_pivots": 7,
    "rarest_followup": 4,
    "clearing_retrieved": 9,
    "neglect": 1,
    "keeps_first": 1,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 37.5,
    "strict_sound": 0.0,
    "accuracy": 62.5,
    "decisive_retrieved": 87.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 62.5,
    "corroborating_given_one": 40.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 40.0,
    "clearing_retrieved": 25.0,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 57.1,
    "gives_answer": 87.5,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     13.7,
     69.4
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     30.6,
     86.3
    ],
    "decisive_retrieved": [
     52.9,
     97.8
    ],
    "strict_given_sound": [
     0.0,
     56.2
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     30.6,
     86.3
    ],
    "corroborating_given_one": [
     11.8,
     76.9
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     11.8,
     76.9
    ],
    "clearing_retrieved": [
     7.1,
     59.1
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     25.0,
     84.2
    ],
    "gives_answer": [
     52.9,
     97.8
    ],
    "reaches_answer_request": [
     67.6,
     100.0
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 7,
    "strict_given_sound": 3,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 5,
    "sound_both_pivots": 3,
    "rarest_followup": 5,
    "clearing_retrieved": 8,
    "neglect": 1,
    "keeps_first": 2,
    "both_suspects_queried": 7,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 80.0,
    "strict_sound": 80.0,
    "accuracy": 80.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 100.0,
    "strict_lenient": 80.0,
    "pivot_retrieved": 60.0,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 66.7,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 60.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     37.6,
     96.4
    ],
    "strict_sound": [
     37.6,
     96.4
    ],
    "accuracy": [
     37.6,
     96.4
    ],
    "decisive_retrieved": [
     56.6,
     100.0
    ],
    "strict_given_sound": [
     51.0,
     100.0
    ],
    "strict_lenient": [
     37.6,
     96.4
    ],
    "pivot_retrieved": [
     23.1,
     88.2
    ],
    "corroborating_given_one": [
     6.1,
     79.2
    ],
    "sound_both_pivots": [
     0.0,
     49.0
    ],
    "rarest_followup": [
     20.8,
     93.9
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     56.6,
     100.0
    ],
    "reaches_answer_request": [
     23.1,
     88.2
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 5,
    "strict_given_sound": 4,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 3,
    "sound_both_pivots": 4,
    "rarest_followup": 3,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Nemotron-3.5-Super-VL-120B-A12B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 65.6,
    "strict_sound": 37.5,
    "accuracy": 75.0,
    "decisive_retrieved": 93.8,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 57.1,
    "strict_lenient": 50.0,
    "pivot_retrieved": 56.3,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 4.8,
    "rarest_followup": 38.9,
    "clearing_retrieved": 15.6,
    "neglect": 0.0,
    "keeps_first": 33.3,
    "both_suspects_queried": 70.0,
    "gives_answer": 93.8,
    "reaches_answer_request": 84.4,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     48.3,
     79.6
    ],
    "strict_sound": [
     22.9,
     54.7
    ],
    "accuracy": [
     57.9,
     86.7
    ],
    "decisive_retrieved": [
     79.9,
     98.3
    ],
    "strict_given_sound": [
     36.5,
     75.5
    ],
    "strict_lenient": [
     33.6,
     66.4
    ],
    "pivot_retrieved": [
     39.3,
     71.8
    ],
    "corroborating_given_one": [
     16.3,
     56.3
    ],
    "sound_both_pivots": [
     0.8,
     22.7
    ],
    "rarest_followup": [
     20.3,
     61.4
    ],
    "clearing_retrieved": [
     6.9,
     31.8
    ],
    "neglect": [
     0.0,
     49.0
    ],
    "keeps_first": [
     9.7,
     70.0
    ],
    "both_suspects_queried": [
     52.1,
     83.3
    ],
    "gives_answer": [
     79.9,
     98.3
    ],
    "reaches_answer_request": [
     68.2,
     93.1
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 30,
    "strict_given_sound": 21,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 18,
    "sound_both_pivots": 21,
    "rarest_followup": 18,
    "clearing_retrieved": 32,
    "neglect": 4,
    "keeps_first": 6,
    "both_suspects_queried": 30,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Super-VL-120B"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 25.0,
    "strict_sound": 0.0,
    "accuracy": 50.0,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 75.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 66.7,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 25.0,
    "gives_answer": 75.0,
    "reaches_answer_request": 0.0,
    "searches_median": 13
   },
   "ci": {
    "sound": [
     4.6,
     69.9
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     15.0,
     85.0
    ],
    "decisive_retrieved": [
     30.1,
     95.4
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     0.0,
     49.0
    ],
    "pivot_retrieved": [
     30.1,
     95.4
    ],
    "corroborating_given_one": [
     0.0,
     56.2
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     20.8,
     93.9
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     4.6,
     69.9
    ],
    "gives_answer": [
     30.1,
     95.4
    ],
    "reaches_answer_request": [
     0.0,
     49.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 3,
    "strict_given_sound": 1,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 3,
    "sound_both_pivots": 1,
    "rarest_followup": 3,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 50.0,
    "strict_sound": 33.3,
    "accuracy": 66.7,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 66.7,
    "strict_lenient": 33.3,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 33.3,
    "rarest_followup": 0.0,
    "clearing_retrieved": 16.7,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 50.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 7.5
   },
   "ci": {
    "sound": [
     18.8,
     81.2
    ],
    "strict_sound": [
     9.7,
     70.0
    ],
    "accuracy": [
     30.0,
     90.3
    ],
    "decisive_retrieved": [
     43.6,
     97.0
    ],
    "strict_given_sound": [
     20.8,
     93.9
    ],
    "strict_lenient": [
     9.7,
     70.0
    ],
    "pivot_retrieved": [
     9.7,
     70.0
    ],
    "corroborating_given_one": [
     34.2,
     100.0
    ],
    "sound_both_pivots": [
     6.1,
     79.2
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     3.0,
     56.4
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     18.8,
     81.2
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 5,
    "strict_given_sound": 3,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 2,
    "sound_both_pivots": 3,
    "rarest_followup": 2,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 77.8,
    "strict_sound": 44.4,
    "accuracy": 88.9,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 1,
    "strict_given_sound": 57.1,
    "strict_lenient": 55.6,
    "pivot_retrieved": 22.2,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 100.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 44.4,
    "gives_answer": 88.9,
    "reaches_answer_request": 0.0,
    "searches_median": 19
   },
   "ci": {
    "sound": [
     45.3,
     93.7
    ],
    "strict_sound": [
     18.9,
     73.3
    ],
    "accuracy": [
     56.5,
     98.0
    ],
    "decisive_retrieved": [
     56.5,
     98.0
    ],
    "strict_given_sound": [
     25.0,
     84.2
    ],
    "strict_lenient": [
     26.7,
     81.1
    ],
    "pivot_retrieved": [
     6.3,
     54.7
    ],
    "corroborating_given_one": [
     9.5,
     90.5
    ],
    "sound_both_pivots": [
     0.0,
     35.4
    ],
    "rarest_followup": [
     34.2,
     100.0
    ],
    "clearing_retrieved": [
     0.0,
     29.9
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     18.9,
     73.3
    ],
    "gives_answer": [
     56.5,
     98.0
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 8,
    "strict_given_sound": 7,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 2,
    "sound_both_pivots": 7,
    "rarest_followup": 2,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 50.0,
    "strict_sound": 25.0,
    "accuracy": 62.5,
    "decisive_retrieved": 87.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 25.0,
    "pivot_retrieved": 62.5,
    "corroborating_given_one": 60.0,
    "sound_both_pivots": 25.0,
    "rarest_followup": 20.0,
    "clearing_retrieved": 37.5,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 57.1,
    "gives_answer": 87.5,
    "reaches_answer_request": 0.0,
    "searches_median": 17
   },
   "ci": {
    "sound": [
     21.5,
     78.5
    ],
    "strict_sound": [
     7.1,
     59.1
    ],
    "accuracy": [
     30.6,
     86.3
    ],
    "decisive_retrieved": [
     52.9,
     97.8
    ],
    "strict_given_sound": [
     15.0,
     85.0
    ],
    "strict_lenient": [
     7.1,
     59.1
    ],
    "pivot_retrieved": [
     30.6,
     86.3
    ],
    "corroborating_given_one": [
     23.1,
     88.2
    ],
    "sound_both_pivots": [
     4.6,
     69.9
    ],
    "rarest_followup": [
     3.6,
     62.4
    ],
    "clearing_retrieved": [
     13.7,
     69.4
    ],
    "neglect": [
     0.0,
     56.2
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     25.0,
     84.2
    ],
    "gives_answer": [
     52.9,
     97.8
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 7,
    "strict_given_sound": 4,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 5,
    "sound_both_pivots": 4,
    "rarest_followup": 5,
    "clearing_retrieved": 8,
    "neglect": 3,
    "keeps_first": 2,
    "both_suspects_queried": 7,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 80.0,
    "strict_sound": 20.0,
    "accuracy": 100.0,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 25.0,
    "strict_lenient": 20.0,
    "pivot_retrieved": 60.0,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 25.0,
    "rarest_followup": 33.3,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 9
   },
   "ci": {
    "sound": [
     37.6,
     96.4
    ],
    "strict_sound": [
     3.6,
     62.4
    ],
    "accuracy": [
     56.6,
     100.0
    ],
    "decisive_retrieved": [
     37.6,
     96.4
    ],
    "strict_given_sound": [
     4.6,
     69.9
    ],
    "strict_lenient": [
     3.6,
     62.4
    ],
    "pivot_retrieved": [
     23.1,
     88.2
    ],
    "corroborating_given_one": [
     6.1,
     79.2
    ],
    "sound_both_pivots": [
     4.6,
     69.9
    ],
    "rarest_followup": [
     6.1,
     79.2
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     56.6,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 4,
    "strict_given_sound": 4,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 3,
    "sound_both_pivots": 4,
    "rarest_followup": 3,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen-SEA-LION-v4.5-27B-IT",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 59.4,
    "strict_sound": 28.1,
    "accuracy": 75.0,
    "decisive_retrieved": 84.4,
    "first_decisive_search_median": 2,
    "strict_given_sound": 47.4,
    "strict_lenient": 31.3,
    "pivot_retrieved": 46.9,
    "corroborating_given_one": 46.7,
    "sound_both_pivots": 15.8,
    "rarest_followup": 40.0,
    "clearing_retrieved": 12.5,
    "neglect": 0.0,
    "keeps_first": 60.0,
    "both_suspects_queried": 54.8,
    "gives_answer": 90.6,
    "reaches_answer_request": 0.0,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     42.3,
     74.5
    ],
    "strict_sound": [
     15.6,
     45.4
    ],
    "accuracy": [
     57.9,
     86.7
    ],
    "decisive_retrieved": [
     68.2,
     93.1
    ],
    "strict_given_sound": [
     27.3,
     68.3
    ],
    "strict_lenient": [
     18.0,
     48.6
    ],
    "pivot_retrieved": [
     30.9,
     63.6
    ],
    "corroborating_given_one": [
     24.8,
     69.9
    ],
    "sound_both_pivots": [
     5.5,
     37.6
    ],
    "rarest_followup": [
     19.8,
     64.3
    ],
    "clearing_retrieved": [
     5.0,
     28.1
    ],
    "neglect": [
     0.0,
     56.2
    ],
    "keeps_first": [
     23.1,
     88.2
    ],
    "both_suspects_queried": [
     37.8,
     70.8
    ],
    "gives_answer": [
     75.8,
     96.8
    ],
    "reaches_answer_request": [
     0.0,
     10.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 27,
    "strict_given_sound": 19,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 15,
    "sound_both_pivots": 19,
    "rarest_followup": 15,
    "clearing_retrieved": 32,
    "neglect": 3,
    "keeps_first": 5,
    "both_suspects_queried": 31,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen-SEA-LION-v4.5-27B-IT"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 50.0,
    "strict_sound": 50.0,
    "accuracy": 75.0,
    "decisive_retrieved": 50.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 100.0,
    "strict_lenient": 50.0,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 100.0,
    "clearing_retrieved": 25.0,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 50.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 10.5
   },
   "ci": {
    "sound": [
     15.0,
     85.0
    ],
    "strict_sound": [
     15.0,
     85.0
    ],
    "accuracy": [
     30.1,
     95.4
    ],
    "decisive_retrieved": [
     15.0,
     85.0
    ],
    "strict_given_sound": [
     34.2,
     100.0
    ],
    "strict_lenient": [
     15.0,
     85.0
    ],
    "pivot_retrieved": [
     15.0,
     85.0
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     34.2,
     100.0
    ],
    "clearing_retrieved": [
     4.6,
     69.9
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     15.0,
     85.0
    ],
    "gives_answer": [
     51.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     49.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 2,
    "strict_given_sound": 2,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 2,
    "sound_both_pivots": 2,
    "rarest_followup": 2,
    "clearing_retrieved": 4,
    "neglect": 1,
    "keeps_first": 2,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 50.0,
    "strict_sound": 33.3,
    "accuracy": 66.7,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 66.7,
    "strict_lenient": 50.0,
    "pivot_retrieved": 83.3,
    "corroborating_given_one": 60.0,
    "sound_both_pivots": 66.7,
    "rarest_followup": 0.0,
    "clearing_retrieved": 50.0,
    "neglect": 0.0,
    "keeps_first": 66.7,
    "both_suspects_queried": 83.3,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 22.5
   },
   "ci": {
    "sound": [
     18.8,
     81.2
    ],
    "strict_sound": [
     9.7,
     70.0
    ],
    "accuracy": [
     30.0,
     90.3
    ],
    "decisive_retrieved": [
     43.6,
     97.0
    ],
    "strict_given_sound": [
     20.8,
     93.9
    ],
    "strict_lenient": [
     18.8,
     81.2
    ],
    "pivot_retrieved": [
     43.6,
     97.0
    ],
    "corroborating_given_one": [
     23.1,
     88.2
    ],
    "sound_both_pivots": [
     20.8,
     93.9
    ],
    "rarest_followup": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     18.8,
     81.2
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     20.8,
     93.9
    ],
    "both_suspects_queried": [
     43.6,
     97.0
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 5,
    "strict_given_sound": 3,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 5,
    "sound_both_pivots": 3,
    "rarest_followup": 5,
    "clearing_retrieved": 6,
    "neglect": 1,
    "keeps_first": 3,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 77.8,
    "strict_sound": 66.7,
    "accuracy": 88.9,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 1,
    "strict_given_sound": 85.7,
    "strict_lenient": 66.7,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 33.3,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 66.7,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 11
   },
   "ci": {
    "sound": [
     45.3,
     93.7
    ],
    "strict_sound": [
     35.4,
     87.9
    ],
    "accuracy": [
     56.5,
     98.0
    ],
    "decisive_retrieved": [
     56.5,
     98.0
    ],
    "strict_given_sound": [
     48.7,
     97.4
    ],
    "strict_lenient": [
     35.4,
     87.9
    ],
    "pivot_retrieved": [
     12.1,
     64.6
    ],
    "corroborating_given_one": [
     0.0,
     56.2
    ],
    "sound_both_pivots": [
     0.0,
     35.4
    ],
    "rarest_followup": [
     6.1,
     79.2
    ],
    "clearing_retrieved": [
     0.0,
     29.9
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     35.4,
     87.9
    ],
    "gives_answer": [
     70.1,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 8,
    "strict_given_sound": 7,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 3,
    "sound_both_pivots": 7,
    "rarest_followup": 3,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 50.0,
    "strict_sound": 0.0,
    "accuracy": 62.5,
    "decisive_retrieved": 62.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 12.5,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 50.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 25.0,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 50.0,
    "gives_answer": 87.5,
    "reaches_answer_request": 0.0,
    "searches_median": 20
   },
   "ci": {
    "sound": [
     21.5,
     78.5
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     30.6,
     86.3
    ],
    "decisive_retrieved": [
     30.6,
     86.3
    ],
    "strict_given_sound": [
     0.0,
     49.0
    ],
    "strict_lenient": [
     2.2,
     47.1
    ],
    "pivot_retrieved": [
     21.5,
     78.5
    ],
    "corroborating_given_one": [
     15.0,
     85.0
    ],
    "sound_both_pivots": [
     15.0,
     85.0
    ],
    "rarest_followup": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     7.1,
     59.1
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     15.0,
     85.0
    ],
    "both_suspects_queried": [
     21.5,
     78.5
    ],
    "gives_answer": [
     52.9,
     97.8
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 5,
    "strict_given_sound": 4,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 4,
    "sound_both_pivots": 4,
    "rarest_followup": 4,
    "clearing_retrieved": 8,
    "neglect": 2,
    "keeps_first": 4,
    "both_suspects_queried": 8,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 40.0,
    "strict_sound": 40.0,
    "accuracy": 60.0,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 100.0,
    "strict_lenient": 40.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 80.0,
    "reaches_answer_request": 0.0,
    "searches_median": 3
   },
   "ci": {
    "sound": [
     11.8,
     76.9
    ],
    "strict_sound": [
     11.8,
     76.9
    ],
    "accuracy": [
     23.1,
     88.2
    ],
    "decisive_retrieved": [
     37.6,
     96.4
    ],
    "strict_given_sound": [
     34.2,
     100.0
    ],
    "strict_lenient": [
     11.8,
     76.9
    ],
    "pivot_retrieved": [
     3.6,
     62.4
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     37.6,
     96.4
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 4,
    "strict_given_sound": 2,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 1,
    "sound_both_pivots": 2,
    "rarest_followup": 1,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "Qwen3.5-397B-A17B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 56.3,
    "strict_sound": 37.5,
    "accuracy": 71.9,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 66.7,
    "strict_lenient": 43.8,
    "pivot_retrieved": 46.9,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 22.2,
    "rarest_followup": 20.0,
    "clearing_retrieved": 18.8,
    "neglect": 0.0,
    "keeps_first": 58.3,
    "both_suspects_queried": 68.8,
    "gives_answer": 93.8,
    "reaches_answer_request": 0.0,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     39.3,
     71.8
    ],
    "strict_sound": [
     22.9,
     54.7
    ],
    "accuracy": [
     54.6,
     84.4
    ],
    "decisive_retrieved": [
     57.9,
     86.7
    ],
    "strict_given_sound": [
     43.7,
     83.7
    ],
    "strict_lenient": [
     28.2,
     60.7
    ],
    "pivot_retrieved": [
     30.9,
     63.6
    ],
    "corroborating_given_one": [
     15.2,
     58.3
    ],
    "sound_both_pivots": [
     9.0,
     45.2
    ],
    "rarest_followup": [
     7.0,
     45.2
    ],
    "clearing_retrieved": [
     8.9,
     35.3
    ],
    "neglect": [
     0.0,
     49.0
    ],
    "keeps_first": [
     32.0,
     80.7
    ],
    "both_suspects_queried": [
     51.4,
     82.0
    ],
    "gives_answer": [
     79.9,
     98.3
    ],
    "reaches_answer_request": [
     0.0,
     10.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 24,
    "strict_given_sound": 18,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 15,
    "sound_both_pivots": 18,
    "rarest_followup": 15,
    "clearing_retrieved": 32,
    "neglect": 4,
    "keeps_first": 12,
    "both_suspects_queried": 32,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-397B"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 50.0,
    "strict_sound": 50.0,
    "accuracy": 50.0,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 100.0,
    "strict_lenient": 50.0,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 50.0,
    "clearing_retrieved": 25.0,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 50.0,
    "gives_answer": 75.0,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     15.0,
     85.0
    ],
    "strict_sound": [
     15.0,
     85.0
    ],
    "accuracy": [
     15.0,
     85.0
    ],
    "decisive_retrieved": [
     30.1,
     95.4
    ],
    "strict_given_sound": [
     34.2,
     100.0
    ],
    "strict_lenient": [
     15.0,
     85.0
    ],
    "pivot_retrieved": [
     15.0,
     85.0
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     9.5,
     90.5
    ],
    "clearing_retrieved": [
     4.6,
     69.9
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     15.0,
     85.0
    ],
    "gives_answer": [
     30.1,
     95.4
    ],
    "reaches_answer_request": [
     51.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 3,
    "strict_given_sound": 2,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 2,
    "sound_both_pivots": 2,
    "rarest_followup": 2,
    "clearing_retrieved": 4,
    "neglect": 1,
    "keeps_first": 2,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 33.3,
    "strict_sound": 33.3,
    "accuracy": 33.3,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 100.0,
    "strict_lenient": 33.3,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 50.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 16.7,
    "neglect": null,
    "keeps_first": 66.7,
    "both_suspects_queried": 83.3,
    "gives_answer": 66.7,
    "reaches_answer_request": 66.7,
    "searches_median": 47.5
   },
   "ci": {
    "sound": [
     9.7,
     70.0
    ],
    "strict_sound": [
     9.7,
     70.0
    ],
    "accuracy": [
     9.7,
     70.0
    ],
    "decisive_retrieved": [
     43.6,
     97.0
    ],
    "strict_given_sound": [
     34.2,
     100.0
    ],
    "strict_lenient": [
     9.7,
     70.0
    ],
    "pivot_retrieved": [
     9.7,
     70.0
    ],
    "corroborating_given_one": [
     9.5,
     90.5
    ],
    "sound_both_pivots": [
     9.5,
     90.5
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     3.0,
     56.4
    ],
    "keeps_first": [
     20.8,
     93.9
    ],
    "both_suspects_queried": [
     43.6,
     97.0
    ],
    "gives_answer": [
     30.0,
     90.3
    ],
    "reaches_answer_request": [
     30.0,
     90.3
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 5,
    "strict_given_sound": 2,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 2,
    "sound_both_pivots": 2,
    "rarest_followup": 2,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 3,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 77.8,
    "strict_sound": 55.6,
    "accuracy": 77.8,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 1,
    "strict_given_sound": 71.4,
    "strict_lenient": 55.6,
    "pivot_retrieved": 55.6,
    "corroborating_given_one": 40.0,
    "sound_both_pivots": 14.3,
    "rarest_followup": 0.0,
    "clearing_retrieved": 11.1,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 66.7,
    "gives_answer": 88.9,
    "reaches_answer_request": 55.6,
    "searches_median": 40
   },
   "ci": {
    "sound": [
     45.3,
     93.7
    ],
    "strict_sound": [
     26.7,
     81.1
    ],
    "accuracy": [
     45.3,
     93.7
    ],
    "decisive_retrieved": [
     56.5,
     98.0
    ],
    "strict_given_sound": [
     35.9,
     91.8
    ],
    "strict_lenient": [
     26.7,
     81.1
    ],
    "pivot_retrieved": [
     26.7,
     81.1
    ],
    "corroborating_given_one": [
     11.8,
     76.9
    ],
    "sound_both_pivots": [
     2.6,
     51.3
    ],
    "rarest_followup": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     2.0,
     43.5
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     35.4,
     87.9
    ],
    "gives_answer": [
     56.5,
     98.0
    ],
    "reaches_answer_request": [
     26.7,
     81.1
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 8,
    "strict_given_sound": 7,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 5,
    "sound_both_pivots": 7,
    "rarest_followup": 5,
    "clearing_retrieved": 9,
    "neglect": 1,
    "keeps_first": 2,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 37.5,
    "strict_sound": 12.5,
    "accuracy": 37.5,
    "decisive_retrieved": 87.5,
    "first_decisive_search_median": 1,
    "strict_given_sound": 33.3,
    "strict_lenient": 25.0,
    "pivot_retrieved": 62.5,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 37.5,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 57.1,
    "gives_answer": 62.5,
    "reaches_answer_request": 87.5,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     13.7,
     69.4
    ],
    "strict_sound": [
     2.2,
     47.1
    ],
    "accuracy": [
     13.7,
     69.4
    ],
    "decisive_retrieved": [
     52.9,
     97.8
    ],
    "strict_given_sound": [
     6.1,
     79.2
    ],
    "strict_lenient": [
     7.1,
     59.1
    ],
    "pivot_retrieved": [
     30.6,
     86.3
    ],
    "corroborating_given_one": [
     -0.0,
     43.4
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     13.7,
     69.4
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     25.0,
     84.2
    ],
    "gives_answer": [
     30.6,
     86.3
    ],
    "reaches_answer_request": [
     52.9,
     97.8
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 7,
    "strict_given_sound": 3,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 5,
    "sound_both_pivots": 3,
    "rarest_followup": 5,
    "clearing_retrieved": 8,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 7,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 40.0,
    "strict_sound": 20.0,
    "accuracy": 40.0,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 50.0,
    "strict_lenient": 20.0,
    "pivot_retrieved": 60.0,
    "corroborating_given_one": 66.7,
    "sound_both_pivots": 0.0,
    "rarest_followup": 33.3,
    "clearing_retrieved": 40.0,
    "neglect": 50.0,
    "keeps_first": 100.0,
    "both_suspects_queried": 60.0,
    "gives_answer": 80.0,
    "reaches_answer_request": 80.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     11.8,
     76.9
    ],
    "strict_sound": [
     3.6,
     62.4
    ],
    "accuracy": [
     11.8,
     76.9
    ],
    "decisive_retrieved": [
     37.6,
     96.4
    ],
    "strict_given_sound": [
     9.5,
     90.5
    ],
    "strict_lenient": [
     3.6,
     62.4
    ],
    "pivot_retrieved": [
     23.1,
     88.2
    ],
    "corroborating_given_one": [
     20.8,
     93.9
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     6.1,
     79.2
    ],
    "clearing_retrieved": [
     11.8,
     76.9
    ],
    "neglect": [
     9.5,
     90.5
    ],
    "keeps_first": [
     34.2,
     100.0
    ],
    "both_suspects_queried": [
     23.1,
     88.2
    ],
    "gives_answer": [
     37.6,
     96.4
    ],
    "reaches_answer_request": [
     37.6,
     96.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 4,
    "strict_given_sound": 2,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 3,
    "sound_both_pivots": 2,
    "rarest_followup": 3,
    "clearing_retrieved": 5,
    "neglect": 2,
    "keeps_first": 2,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "MiniMax-M3",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 50.0,
    "strict_sound": 34.4,
    "accuracy": 50.0,
    "decisive_retrieved": 84.4,
    "first_decisive_search_median": 1,
    "strict_given_sound": 68.8,
    "strict_lenient": 37.5,
    "pivot_retrieved": 53.1,
    "corroborating_given_one": 29.4,
    "sound_both_pivots": 12.5,
    "rarest_followup": 11.8,
    "clearing_retrieved": 25.0,
    "neglect": 25.0,
    "keeps_first": 70.0,
    "both_suspects_queried": 64.5,
    "gives_answer": 75.0,
    "reaches_answer_request": 75.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     33.6,
     66.4
    ],
    "strict_sound": [
     20.4,
     51.7
    ],
    "accuracy": [
     33.6,
     66.4
    ],
    "decisive_retrieved": [
     68.2,
     93.1
    ],
    "strict_given_sound": [
     44.4,
     85.8
    ],
    "strict_lenient": [
     22.9,
     54.7
    ],
    "pivot_retrieved": [
     36.4,
     69.1
    ],
    "corroborating_given_one": [
     13.3,
     53.1
    ],
    "sound_both_pivots": [
     3.5,
     36.0
    ],
    "rarest_followup": [
     3.3,
     34.3
    ],
    "clearing_retrieved": [
     13.3,
     42.1
    ],
    "neglect": [
     4.6,
     69.9
    ],
    "keeps_first": [
     39.7,
     89.2
    ],
    "both_suspects_queried": [
     46.9,
     78.9
    ],
    "gives_answer": [
     57.9,
     86.7
    ],
    "reaches_answer_request": [
     57.9,
     86.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 27,
    "strict_given_sound": 16,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 17,
    "sound_both_pivots": 16,
    "rarest_followup": 17,
    "clearing_retrieved": 32,
    "neglect": 4,
    "keeps_first": 10,
    "both_suspects_queried": 31,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "MiniMax-M3"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 50.0,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 4,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": null,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 0.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 6
   },
   "ci": {
    "sound": [
     0.0,
     49.0
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     15.0,
     85.0
    ],
    "decisive_retrieved": [
     30.1,
     95.4
    ],
    "strict_lenient": [
     0.0,
     49.0
    ],
    "pivot_retrieved": [
     4.6,
     69.9
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "keeps_first": [
     34.2,
     100.0
    ],
    "both_suspects_queried": [
     0.0,
     49.0
    ],
    "gives_answer": [
     51.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     49.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 3,
    "strict_given_sound": 0,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 1,
    "sound_both_pivots": 0,
    "rarest_followup": 1,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 50.0,
    "strict_sound": 33.3,
    "accuracy": 66.7,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 66.7,
    "strict_lenient": 33.3,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 66.7,
    "sound_both_pivots": 33.3,
    "rarest_followup": 0.0,
    "clearing_retrieved": 16.7,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 16.7,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     18.8,
     81.2
    ],
    "strict_sound": [
     9.7,
     70.0
    ],
    "accuracy": [
     30.0,
     90.3
    ],
    "decisive_retrieved": [
     43.6,
     97.0
    ],
    "strict_given_sound": [
     20.8,
     93.9
    ],
    "strict_lenient": [
     9.7,
     70.0
    ],
    "pivot_retrieved": [
     18.8,
     81.2
    ],
    "corroborating_given_one": [
     20.8,
     93.9
    ],
    "sound_both_pivots": [
     6.1,
     79.2
    ],
    "rarest_followup": [
     0.0,
     56.2
    ],
    "clearing_retrieved": [
     3.0,
     56.4
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     3.0,
     56.4
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 5,
    "strict_given_sound": 3,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 3,
    "sound_both_pivots": 3,
    "rarest_followup": 3,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 77.8,
    "strict_sound": 55.6,
    "accuracy": 77.8,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 71.4,
    "strict_lenient": 77.8,
    "pivot_retrieved": 11.1,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 33.3,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     45.3,
     93.7
    ],
    "strict_sound": [
     26.7,
     81.1
    ],
    "accuracy": [
     45.3,
     93.7
    ],
    "decisive_retrieved": [
     56.5,
     98.0
    ],
    "strict_given_sound": [
     35.9,
     91.8
    ],
    "strict_lenient": [
     45.3,
     93.7
    ],
    "pivot_retrieved": [
     2.0,
     43.5
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "sound_both_pivots": [
     0.0,
     35.4
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     29.9
    ],
    "both_suspects_queried": [
     12.1,
     64.6
    ],
    "gives_answer": [
     70.1,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 8,
    "strict_given_sound": 7,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 1,
    "sound_both_pivots": 7,
    "rarest_followup": 1,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 37.5,
    "strict_sound": 25.0,
    "accuracy": 75.0,
    "decisive_retrieved": 50.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 66.7,
    "strict_lenient": 25.0,
    "pivot_retrieved": 37.5,
    "corroborating_given_one": 66.7,
    "sound_both_pivots": 33.3,
    "rarest_followup": 0.0,
    "clearing_retrieved": 12.5,
    "neglect": 0.0,
    "keeps_first": 100.0,
    "both_suspects_queried": 12.5,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 4.5
   },
   "ci": {
    "sound": [
     13.7,
     69.4
    ],
    "strict_sound": [
     7.1,
     59.1
    ],
    "accuracy": [
     40.9,
     92.9
    ],
    "decisive_retrieved": [
     21.5,
     78.5
    ],
    "strict_given_sound": [
     20.8,
     93.9
    ],
    "strict_lenient": [
     7.1,
     59.1
    ],
    "pivot_retrieved": [
     13.7,
     69.4
    ],
    "corroborating_given_one": [
     20.8,
     93.9
    ],
    "sound_both_pivots": [
     6.1,
     79.2
    ],
    "rarest_followup": [
     0.0,
     56.2
    ],
    "clearing_retrieved": [
     2.2,
     47.1
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     34.2,
     100.0
    ],
    "both_suspects_queried": [
     2.2,
     47.1
    ],
    "gives_answer": [
     67.6,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 4,
    "strict_given_sound": 3,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 3,
    "sound_both_pivots": 3,
    "rarest_followup": 3,
    "clearing_retrieved": 8,
    "neglect": 1,
    "keeps_first": 2,
    "both_suspects_queried": 8,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 40.0,
    "strict_sound": 20.0,
    "accuracy": 80.0,
    "decisive_retrieved": 60.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 20.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": 0.0,
    "rarest_followup": null,
    "clearing_retrieved": 20.0,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 6
   },
   "ci": {
    "sound": [
     11.8,
     76.9
    ],
    "strict_sound": [
     3.6,
     62.4
    ],
    "accuracy": [
     37.6,
     96.4
    ],
    "decisive_retrieved": [
     23.1,
     88.2
    ],
    "strict_given_sound": [
     9.5,
     90.5
    ],
    "strict_lenient": [
     3.6,
     62.4
    ],
    "pivot_retrieved": [
     -0.0,
     43.4
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     3.6,
     62.4
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     56.6,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 3,
    "strict_given_sound": 2,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 0,
    "sound_both_pivots": 2,
    "rarest_followup": 0,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "gemma-4-31B-it",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 46.9,
    "strict_sound": 31.3,
    "accuracy": 71.9,
    "decisive_retrieved": 71.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 66.7,
    "strict_lenient": 37.5,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 13.3,
    "rarest_followup": 0.0,
    "clearing_retrieved": 9.4,
    "neglect": 0.0,
    "keeps_first": 85.7,
    "both_suspects_queried": 31.3,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     30.9,
     63.6
    ],
    "strict_sound": [
     18.0,
     48.6
    ],
    "accuracy": [
     54.6,
     84.4
    ],
    "decisive_retrieved": [
     54.6,
     84.4
    ],
    "strict_given_sound": [
     41.7,
     84.8
    ],
    "strict_lenient": [
     22.9,
     54.7
    ],
    "pivot_retrieved": [
     13.3,
     42.1
    ],
    "corroborating_given_one": [
     21.5,
     78.5
    ],
    "sound_both_pivots": [
     3.7,
     37.9
    ],
    "rarest_followup": [
     0.0,
     32.4
    ],
    "clearing_retrieved": [
     3.2,
     24.2
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     48.7,
     97.4
    ],
    "both_suspects_queried": [
     18.0,
     48.6
    ],
    "gives_answer": [
     89.3,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     10.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 23,
    "strict_given_sound": 15,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 8,
    "sound_both_pivots": 15,
    "rarest_followup": 8,
    "clearing_retrieved": 32,
    "neglect": 1,
    "keeps_first": 7,
    "both_suspects_queried": 32,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-31B-it"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 25.0,
    "strict_sound": 0.0,
    "accuracy": 25.0,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 6,
    "strict_given_sound": 0.0,
    "strict_lenient": 25.0,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 50.0,
    "clearing_retrieved": 25.0,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 25.0,
    "gives_answer": 50.0,
    "reaches_answer_request": 50.0,
    "searches_median": 45.5
   },
   "ci": {
    "sound": [
     4.6,
     69.9
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     4.6,
     69.9
    ],
    "decisive_retrieved": [
     30.1,
     95.4
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     4.6,
     69.9
    ],
    "pivot_retrieved": [
     15.0,
     85.0
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     9.5,
     90.5
    ],
    "clearing_retrieved": [
     4.6,
     69.9
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     4.6,
     69.9
    ],
    "gives_answer": [
     15.0,
     85.0
    ],
    "reaches_answer_request": [
     15.0,
     85.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 3,
    "strict_given_sound": 1,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 2,
    "sound_both_pivots": 1,
    "rarest_followup": 2,
    "clearing_retrieved": 4,
    "neglect": 1,
    "keeps_first": 2,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 33.3,
    "strict_sound": 16.7,
    "accuracy": 33.3,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 33.3,
    "pivot_retrieved": 66.7,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 50.0,
    "rarest_followup": 25.0,
    "clearing_retrieved": 50.0,
    "neglect": 50.0,
    "keeps_first": 100.0,
    "both_suspects_queried": 60.0,
    "gives_answer": 83.3,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     9.7,
     70.0
    ],
    "strict_sound": [
     3.0,
     56.4
    ],
    "accuracy": [
     9.7,
     70.0
    ],
    "decisive_retrieved": [
     61.0,
     100.0
    ],
    "strict_given_sound": [
     9.5,
     90.5
    ],
    "strict_lenient": [
     9.7,
     70.0
    ],
    "pivot_retrieved": [
     30.0,
     90.3
    ],
    "corroborating_given_one": [
     15.0,
     85.0
    ],
    "sound_both_pivots": [
     9.5,
     90.5
    ],
    "rarest_followup": [
     4.6,
     69.9
    ],
    "clearing_retrieved": [
     18.8,
     81.2
    ],
    "neglect": [
     9.5,
     90.5
    ],
    "keeps_first": [
     34.2,
     100.0
    ],
    "both_suspects_queried": [
     23.1,
     88.2
    ],
    "gives_answer": [
     43.6,
     97.0
    ],
    "reaches_answer_request": [
     61.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 6,
    "strict_given_sound": 2,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 4,
    "sound_both_pivots": 2,
    "rarest_followup": 4,
    "clearing_retrieved": 6,
    "neglect": 2,
    "keeps_first": 2,
    "both_suspects_queried": 5,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 66.7,
    "strict_sound": 33.3,
    "accuracy": 66.7,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 1,
    "strict_given_sound": 50.0,
    "strict_lenient": 33.3,
    "pivot_retrieved": 44.4,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 50.0,
    "clearing_retrieved": 22.2,
    "neglect": 0.0,
    "keeps_first": 100.0,
    "both_suspects_queried": 33.3,
    "gives_answer": 77.8,
    "reaches_answer_request": 22.2,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     35.4,
     87.9
    ],
    "strict_sound": [
     12.1,
     64.6
    ],
    "accuracy": [
     35.4,
     87.9
    ],
    "decisive_retrieved": [
     56.5,
     98.0
    ],
    "strict_given_sound": [
     18.8,
     81.2
    ],
    "strict_lenient": [
     12.1,
     64.6
    ],
    "pivot_retrieved": [
     18.9,
     73.3
    ],
    "corroborating_given_one": [
     15.0,
     85.0
    ],
    "sound_both_pivots": [
     0.0,
     39.0
    ],
    "rarest_followup": [
     15.0,
     85.0
    ],
    "clearing_retrieved": [
     6.3,
     54.7
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     12.1,
     64.6
    ],
    "gives_answer": [
     45.3,
     93.7
    ],
    "reaches_answer_request": [
     6.3,
     54.7
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 8,
    "strict_given_sound": 6,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 4,
    "sound_both_pivots": 6,
    "rarest_followup": 4,
    "clearing_retrieved": 9,
    "neglect": 1,
    "keeps_first": 1,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 25.0,
    "strict_sound": 0.0,
    "accuracy": 62.5,
    "decisive_retrieved": 87.5,
    "first_decisive_search_median": 3,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 75.0,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 16.7,
    "clearing_retrieved": 25.0,
    "neglect": 50.0,
    "keeps_first": 66.7,
    "both_suspects_queried": 57.1,
    "gives_answer": 87.5,
    "reaches_answer_request": 37.5,
    "searches_median": 15.5
   },
   "ci": {
    "sound": [
     7.1,
     59.1
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     30.6,
     86.3
    ],
    "decisive_retrieved": [
     52.9,
     97.8
    ],
    "strict_given_sound": [
     0.0,
     65.8
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     40.9,
     92.9
    ],
    "corroborating_given_one": [
     9.7,
     70.0
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     3.0,
     56.4
    ],
    "clearing_retrieved": [
     7.1,
     59.1
    ],
    "neglect": [
     9.5,
     90.5
    ],
    "keeps_first": [
     20.8,
     93.9
    ],
    "both_suspects_queried": [
     25.0,
     84.2
    ],
    "gives_answer": [
     52.9,
     97.8
    ],
    "reaches_answer_request": [
     13.7,
     69.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 7,
    "strict_given_sound": 2,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 6,
    "sound_both_pivots": 2,
    "rarest_followup": 6,
    "clearing_retrieved": 8,
    "neglect": 2,
    "keeps_first": 3,
    "both_suspects_queried": 7,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 40.0,
    "strict_sound": 20.0,
    "accuracy": 80.0,
    "decisive_retrieved": 80.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 20.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 12
   },
   "ci": {
    "sound": [
     11.8,
     76.9
    ],
    "strict_sound": [
     3.6,
     62.4
    ],
    "accuracy": [
     37.6,
     96.4
    ],
    "decisive_retrieved": [
     37.6,
     96.4
    ],
    "strict_given_sound": [
     9.5,
     90.5
    ],
    "strict_lenient": [
     3.6,
     62.4
    ],
    "pivot_retrieved": [
     3.6,
     62.4
    ],
    "corroborating_given_one": [
     20.7,
     100.0
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     56.6,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 4,
    "strict_given_sound": 2,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 1,
    "sound_both_pivots": 2,
    "rarest_followup": 1,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3-Super-120B-A12B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 40.6,
    "strict_sound": 15.6,
    "accuracy": 56.3,
    "decisive_retrieved": 87.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 38.5,
    "strict_lenient": 21.9,
    "pivot_retrieved": 53.1,
    "corroborating_given_one": 41.2,
    "sound_both_pivots": 7.7,
    "rarest_followup": 29.4,
    "clearing_retrieved": 25.0,
    "neglect": 33.3,
    "keeps_first": 75.0,
    "both_suspects_queried": 53.3,
    "gives_answer": 81.3,
    "reaches_answer_request": 40.6,
    "searches_median": 14.5
   },
   "ci": {
    "sound": [
     25.5,
     57.7
    ],
    "strict_sound": [
     6.9,
     31.8
    ],
    "accuracy": [
     39.3,
     71.8
    ],
    "decisive_retrieved": [
     71.9,
     95.0
    ],
    "strict_given_sound": [
     17.7,
     64.5
    ],
    "strict_lenient": [
     11.0,
     38.8
    ],
    "pivot_retrieved": [
     36.4,
     69.1
    ],
    "corroborating_given_one": [
     21.6,
     64.0
    ],
    "sound_both_pivots": [
     1.4,
     33.3
    ],
    "rarest_followup": [
     13.3,
     53.1
    ],
    "clearing_retrieved": [
     13.3,
     42.1
    ],
    "neglect": [
     9.7,
     70.0
    ],
    "keeps_first": [
     40.9,
     92.9
    ],
    "both_suspects_queried": [
     36.1,
     69.8
    ],
    "gives_answer": [
     64.7,
     91.1
    ],
    "reaches_answer_request": [
     25.5,
     57.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 28,
    "strict_given_sound": 13,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 17,
    "sound_both_pivots": 13,
    "rarest_followup": 17,
    "clearing_retrieved": 32,
    "neglect": 6,
    "keeps_first": 8,
    "both_suspects_queried": 30,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3-Super-120B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 25.0,
    "decisive_retrieved": 50.0,
    "first_decisive_search_median": 4,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": null,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 50.0,
    "gives_answer": 75.0,
    "reaches_answer_request": 50.0,
    "searches_median": 49.5
   },
   "ci": {
    "sound": [
     0.0,
     49.0
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     4.6,
     69.9
    ],
    "decisive_retrieved": [
     15.0,
     85.0
    ],
    "strict_lenient": [
     0.0,
     49.0
    ],
    "pivot_retrieved": [
     4.6,
     69.9
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     15.0,
     85.0
    ],
    "gives_answer": [
     30.1,
     95.4
    ],
    "reaches_answer_request": [
     15.0,
     85.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 1,
    "sound_both_pivots": 0,
    "rarest_followup": 1,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 50.0,
    "strict_sound": 16.7,
    "accuracy": 50.0,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 33.3,
    "strict_lenient": 33.3,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 60.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     18.8,
     81.2
    ],
    "strict_sound": [
     3.0,
     56.4
    ],
    "accuracy": [
     18.8,
     81.2
    ],
    "decisive_retrieved": [
     43.6,
     97.0
    ],
    "strict_given_sound": [
     6.1,
     79.2
    ],
    "strict_lenient": [
     9.7,
     70.0
    ],
    "pivot_retrieved": [
     9.7,
     70.0
    ],
    "corroborating_given_one": [
     34.2,
     100.0
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     0.0,
     39.0
    ],
    "keeps_first": [
     34.2,
     100.0
    ],
    "both_suspects_queried": [
     23.1,
     88.2
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     61.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 5,
    "strict_given_sound": 3,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 2,
    "sound_both_pivots": 3,
    "rarest_followup": 2,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 5,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 66.7,
    "strict_sound": 22.2,
    "accuracy": 77.8,
    "decisive_retrieved": 77.8,
    "first_decisive_search_median": 1,
    "strict_given_sound": 33.3,
    "strict_lenient": 55.6,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 11.1,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 37.5,
    "gives_answer": 77.8,
    "reaches_answer_request": 77.8,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     35.4,
     87.9
    ],
    "strict_sound": [
     6.3,
     54.7
    ],
    "accuracy": [
     45.3,
     93.7
    ],
    "decisive_retrieved": [
     45.3,
     93.7
    ],
    "strict_given_sound": [
     9.7,
     70.0
    ],
    "strict_lenient": [
     26.7,
     81.1
    ],
    "pivot_retrieved": [
     12.1,
     64.6
    ],
    "corroborating_given_one": [
     0.0,
     56.2
    ],
    "sound_both_pivots": [
     0.0,
     39.0
    ],
    "rarest_followup": [
     0.0,
     56.2
    ],
    "clearing_retrieved": [
     2.0,
     43.5
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     13.7,
     69.4
    ],
    "gives_answer": [
     45.3,
     93.7
    ],
    "reaches_answer_request": [
     45.3,
     93.7
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 7,
    "strict_given_sound": 6,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 3,
    "sound_both_pivots": 6,
    "rarest_followup": 3,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 8,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 25.0,
    "strict_sound": 0.0,
    "accuracy": 37.5,
    "decisive_retrieved": 62.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 12.5,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 16.7,
    "gives_answer": 50.0,
    "reaches_answer_request": 25.0,
    "searches_median": 14.5
   },
   "ci": {
    "sound": [
     7.1,
     59.1
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     13.7,
     69.4
    ],
    "decisive_retrieved": [
     30.6,
     86.3
    ],
    "strict_given_sound": [
     0.0,
     65.8
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     21.5,
     78.5
    ],
    "corroborating_given_one": [
     0.0,
     49.0
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     2.2,
     47.1
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     3.0,
     56.4
    ],
    "gives_answer": [
     21.5,
     78.5
    ],
    "reaches_answer_request": [
     7.1,
     59.1
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 5,
    "strict_given_sound": 2,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 4,
    "sound_both_pivots": 2,
    "rarest_followup": 4,
    "clearing_retrieved": 8,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 6,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 40.0,
    "strict_sound": 0.0,
    "accuracy": 60.0,
    "decisive_retrieved": 60.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 80.0,
    "reaches_answer_request": 80.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     11.8,
     76.9
    ],
    "strict_sound": [
     -0.0,
     43.4
    ],
    "accuracy": [
     23.1,
     88.2
    ],
    "decisive_retrieved": [
     23.1,
     88.2
    ],
    "strict_given_sound": [
     0.0,
     65.8
    ],
    "strict_lenient": [
     -0.0,
     43.4
    ],
    "pivot_retrieved": [
     3.6,
     62.4
    ],
    "corroborating_given_one": [
     20.7,
     100.0
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     37.6,
     96.4
    ],
    "reaches_answer_request": [
     37.6,
     96.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 3,
    "strict_given_sound": 2,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 1,
    "sound_both_pivots": 2,
    "rarest_followup": 1,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-3.5-Bolt-74B-A9B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 40.6,
    "strict_sound": 9.4,
    "accuracy": 53.1,
    "decisive_retrieved": 68.8,
    "first_decisive_search_median": 1,
    "strict_given_sound": 23.1,
    "strict_lenient": 21.9,
    "pivot_retrieved": 34.4,
    "corroborating_given_one": 27.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 6.3,
    "neglect": null,
    "keeps_first": 55.6,
    "both_suspects_queried": 50.0,
    "gives_answer": 75.0,
    "reaches_answer_request": 65.6,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     25.5,
     57.7
    ],
    "strict_sound": [
     3.2,
     24.2
    ],
    "accuracy": [
     36.4,
     69.1
    ],
    "decisive_retrieved": [
     51.4,
     82.0
    ],
    "strict_given_sound": [
     8.2,
     50.3
    ],
    "strict_lenient": [
     11.0,
     38.8
    ],
    "pivot_retrieved": [
     20.4,
     51.7
    ],
    "corroborating_given_one": [
     9.7,
     56.6
    ],
    "sound_both_pivots": [
     0.0,
     22.8
    ],
    "rarest_followup": [
     0.0,
     25.9
    ],
    "clearing_retrieved": [
     1.7,
     20.1
    ],
    "keeps_first": [
     26.7,
     81.1
    ],
    "both_suspects_queried": [
     32.6,
     67.4
    ],
    "gives_answer": [
     57.9,
     86.7
    ],
    "reaches_answer_request": [
     48.3,
     79.6
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 22,
    "strict_given_sound": 13,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 11,
    "sound_both_pivots": 13,
    "rarest_followup": 11,
    "clearing_retrieved": 32,
    "neglect": 0,
    "keeps_first": 9,
    "both_suspects_queried": 28,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-74B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 25.0,
    "strict_sound": 25.0,
    "accuracy": 75.0,
    "decisive_retrieved": 50.0,
    "first_decisive_search_median": 3.5,
    "strict_given_sound": 100.0,
    "strict_lenient": 25.0,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 100.0,
    "clearing_retrieved": 25.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 66.7,
    "gives_answer": 75.0,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     4.6,
     69.9
    ],
    "strict_sound": [
     4.6,
     69.9
    ],
    "accuracy": [
     30.1,
     95.4
    ],
    "decisive_retrieved": [
     15.0,
     85.0
    ],
    "strict_given_sound": [
     20.7,
     100.0
    ],
    "strict_lenient": [
     4.6,
     69.9
    ],
    "pivot_retrieved": [
     4.6,
     69.9
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     20.7,
     100.0
    ],
    "clearing_retrieved": [
     4.6,
     69.9
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     0.0,
     65.8
    ],
    "both_suspects_queried": [
     20.8,
     93.9
    ],
    "gives_answer": [
     30.1,
     95.4
    ],
    "reaches_answer_request": [
     51.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 2,
    "strict_given_sound": 1,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 1,
    "sound_both_pivots": 1,
    "rarest_followup": 1,
    "clearing_retrieved": 4,
    "neglect": 1,
    "keeps_first": 2,
    "both_suspects_queried": 3,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 33.3,
    "strict_sound": 33.3,
    "accuracy": 33.3,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 100.0,
    "strict_lenient": 33.3,
    "pivot_retrieved": 66.7,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 50.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 16.7,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 83.3,
    "gives_answer": 66.7,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     9.7,
     70.0
    ],
    "strict_sound": [
     9.7,
     70.0
    ],
    "accuracy": [
     9.7,
     70.0
    ],
    "decisive_retrieved": [
     61.0,
     100.0
    ],
    "strict_given_sound": [
     34.2,
     100.0
    ],
    "strict_lenient": [
     9.7,
     70.0
    ],
    "pivot_retrieved": [
     30.0,
     90.3
    ],
    "corroborating_given_one": [
     4.6,
     69.9
    ],
    "sound_both_pivots": [
     9.5,
     90.5
    ],
    "rarest_followup": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     3.0,
     56.4
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     43.6,
     97.0
    ],
    "gives_answer": [
     30.0,
     90.3
    ],
    "reaches_answer_request": [
     61.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 6,
    "strict_given_sound": 2,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 4,
    "sound_both_pivots": 2,
    "rarest_followup": 4,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 66.7,
    "strict_sound": 33.3,
    "accuracy": 66.7,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 1,
    "strict_given_sound": 50.0,
    "strict_lenient": 33.3,
    "pivot_retrieved": 55.6,
    "corroborating_given_one": 40.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 40.0,
    "clearing_retrieved": 44.4,
    "neglect": 0.0,
    "keeps_first": null,
    "both_suspects_queried": 77.8,
    "gives_answer": 77.8,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     35.4,
     87.9
    ],
    "strict_sound": [
     12.1,
     64.6
    ],
    "accuracy": [
     35.4,
     87.9
    ],
    "decisive_retrieved": [
     56.5,
     98.0
    ],
    "strict_given_sound": [
     18.8,
     81.2
    ],
    "strict_lenient": [
     12.1,
     64.6
    ],
    "pivot_retrieved": [
     26.7,
     81.1
    ],
    "corroborating_given_one": [
     11.8,
     76.9
    ],
    "sound_both_pivots": [
     0.0,
     39.0
    ],
    "rarest_followup": [
     11.8,
     76.9
    ],
    "clearing_retrieved": [
     18.9,
     73.3
    ],
    "neglect": [
     0.0,
     56.2
    ],
    "both_suspects_queried": [
     45.3,
     93.7
    ],
    "gives_answer": [
     45.3,
     93.7
    ],
    "reaches_answer_request": [
     70.1,
     100.0
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 8,
    "strict_given_sound": 6,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 5,
    "sound_both_pivots": 6,
    "rarest_followup": 5,
    "clearing_retrieved": 9,
    "neglect": 3,
    "keeps_first": 0,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 25.0,
    "strict_sound": 0.0,
    "accuracy": 37.5,
    "decisive_retrieved": 87.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 62.5,
    "corroborating_given_one": 40.0,
    "sound_both_pivots": 50.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 37.5,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 66.7,
    "gives_answer": 62.5,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     7.1,
     59.1
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     13.7,
     69.4
    ],
    "decisive_retrieved": [
     52.9,
     97.8
    ],
    "strict_given_sound": [
     0.0,
     65.8
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     30.6,
     86.3
    ],
    "corroborating_given_one": [
     11.8,
     76.9
    ],
    "sound_both_pivots": [
     9.5,
     90.5
    ],
    "rarest_followup": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     13.7,
     69.4
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     30.0,
     90.3
    ],
    "gives_answer": [
     30.6,
     86.3
    ],
    "reaches_answer_request": [
     67.6,
     100.0
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 7,
    "strict_given_sound": 2,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 5,
    "sound_both_pivots": 2,
    "rarest_followup": 5,
    "clearing_retrieved": 8,
    "neglect": 2,
    "keeps_first": 2,
    "both_suspects_queried": 6,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 40.0,
    "strict_sound": 40.0,
    "accuracy": 60.0,
    "decisive_retrieved": 60.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 100.0,
    "strict_lenient": 40.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 60.0,
    "reaches_answer_request": 40.0,
    "searches_median": 11
   },
   "ci": {
    "sound": [
     11.8,
     76.9
    ],
    "strict_sound": [
     11.8,
     76.9
    ],
    "accuracy": [
     23.1,
     88.2
    ],
    "decisive_retrieved": [
     23.1,
     88.2
    ],
    "strict_given_sound": [
     34.2,
     100.0
    ],
    "strict_lenient": [
     11.8,
     76.9
    ],
    "pivot_retrieved": [
     3.6,
     62.4
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     43.8,
     100.0
    ],
    "gives_answer": [
     23.1,
     88.2
    ],
    "reaches_answer_request": [
     11.8,
     76.9
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 3,
    "strict_given_sound": 2,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 1,
    "sound_both_pivots": 2,
    "rarest_followup": 1,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 3,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-120B-A12B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 40.6,
    "strict_sound": 25.0,
    "accuracy": 53.1,
    "decisive_retrieved": 81.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 61.5,
    "strict_lenient": 25.0,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 31.3,
    "sound_both_pivots": 15.4,
    "rarest_followup": 18.8,
    "clearing_retrieved": 28.1,
    "neglect": 0.0,
    "keeps_first": 40.0,
    "both_suspects_queried": 77.8,
    "gives_answer": 68.8,
    "reaches_answer_request": 90.6,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     25.5,
     57.7
    ],
    "strict_sound": [
     13.3,
     42.1
    ],
    "accuracy": [
     36.4,
     69.1
    ],
    "decisive_retrieved": [
     64.7,
     91.1
    ],
    "strict_given_sound": [
     35.5,
     82.3
    ],
    "strict_lenient": [
     13.3,
     42.1
    ],
    "pivot_retrieved": [
     33.6,
     66.4
    ],
    "corroborating_given_one": [
     14.2,
     55.6
    ],
    "sound_both_pivots": [
     4.3,
     42.2
    ],
    "rarest_followup": [
     6.6,
     43.0
    ],
    "clearing_retrieved": [
     15.6,
     45.4
    ],
    "neglect": [
     0.0,
     39.0
    ],
    "keeps_first": [
     11.8,
     76.9
    ],
    "both_suspects_queried": [
     59.2,
     89.4
    ],
    "gives_answer": [
     51.4,
     82.0
    ],
    "reaches_answer_request": [
     75.8,
     96.8
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 26,
    "strict_given_sound": 13,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 16,
    "sound_both_pivots": 13,
    "rarest_followup": 16,
    "clearing_retrieved": 32,
    "neglect": 6,
    "keeps_first": 5,
    "both_suspects_queried": 27,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-120B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 25.0,
    "strict_sound": 25.0,
    "accuracy": 50.0,
    "decisive_retrieved": 50.0,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 100.0,
    "strict_lenient": 25.0,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 50.0,
    "reaches_answer_request": 0.0,
    "searches_median": 2.5
   },
   "ci": {
    "sound": [
     4.6,
     69.9
    ],
    "strict_sound": [
     4.6,
     69.9
    ],
    "accuracy": [
     15.0,
     85.0
    ],
    "decisive_retrieved": [
     15.0,
     85.0
    ],
    "strict_given_sound": [
     20.7,
     100.0
    ],
    "strict_lenient": [
     4.6,
     69.9
    ],
    "pivot_retrieved": [
     4.6,
     69.9
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "both_suspects_queried": [
     0.0,
     65.8
    ],
    "gives_answer": [
     15.0,
     85.0
    ],
    "reaches_answer_request": [
     0.0,
     49.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 2,
    "strict_given_sound": 1,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 1,
    "sound_both_pivots": 1,
    "rarest_followup": 1,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 33.3,
    "strict_sound": 0.0,
    "accuracy": 66.7,
    "decisive_retrieved": 33.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": 0.0,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     9.7,
     70.0
    ],
    "strict_sound": [
     0.0,
     39.0
    ],
    "accuracy": [
     30.0,
     90.3
    ],
    "decisive_retrieved": [
     9.7,
     70.0
    ],
    "strict_given_sound": [
     0.0,
     65.8
    ],
    "strict_lenient": [
     0.0,
     39.0
    ],
    "pivot_retrieved": [
     0.0,
     39.0
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     0.0,
     39.0
    ],
    "both_suspects_queried": [
     0.0,
     65.8
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 2,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 0,
    "sound_both_pivots": 2,
    "rarest_followup": 0,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 55.6,
    "strict_sound": 11.1,
    "accuracy": 77.8,
    "decisive_retrieved": 77.8,
    "first_decisive_search_median": 1,
    "strict_given_sound": 20.0,
    "strict_lenient": 11.1,
    "pivot_retrieved": 11.1,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 20.0,
    "rarest_followup": 100.0,
    "clearing_retrieved": 11.1,
    "neglect": 0.0,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 88.9,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     26.7,
     81.1
    ],
    "strict_sound": [
     2.0,
     43.5
    ],
    "accuracy": [
     45.3,
     93.7
    ],
    "decisive_retrieved": [
     45.3,
     93.7
    ],
    "strict_given_sound": [
     3.6,
     62.4
    ],
    "strict_lenient": [
     2.0,
     43.5
    ],
    "pivot_retrieved": [
     2.0,
     43.5
    ],
    "corroborating_given_one": [
     20.7,
     100.0
    ],
    "sound_both_pivots": [
     3.6,
     62.4
    ],
    "rarest_followup": [
     20.7,
     100.0
    ],
    "clearing_retrieved": [
     2.0,
     43.5
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     0.0,
     65.8
    ],
    "gives_answer": [
     56.5,
     98.0
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 7,
    "strict_given_sound": 5,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 1,
    "sound_both_pivots": 5,
    "rarest_followup": 1,
    "clearing_retrieved": 9,
    "neglect": 1,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 25.0,
    "decisive_retrieved": 12.5,
    "first_decisive_search_median": 1,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 12.5,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": null,
    "rarest_followup": 0.0,
    "clearing_retrieved": 12.5,
    "neglect": 0.0,
    "keeps_first": null,
    "both_suspects_queried": null,
    "gives_answer": 37.5,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     0.0,
     32.4
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     7.1,
     59.1
    ],
    "decisive_retrieved": [
     2.2,
     47.1
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     2.2,
     47.1
    ],
    "corroborating_given_one": [
     20.7,
     100.0
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     2.2,
     47.1
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "gives_answer": [
     13.7,
     69.4
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 1,
    "sound_both_pivots": 0,
    "rarest_followup": 1,
    "clearing_retrieved": 8,
    "neglect": 1,
    "keeps_first": 0,
    "both_suspects_queried": 0,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 20.0,
    "decisive_retrieved": 60.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 20.0,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     -0.0,
     43.4
    ],
    "strict_sound": [
     -0.0,
     43.4
    ],
    "accuracy": [
     3.6,
     62.4
    ],
    "decisive_retrieved": [
     23.1,
     88.2
    ],
    "strict_lenient": [
     -0.0,
     43.4
    ],
    "pivot_retrieved": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     51.0,
     100.0
    ],
    "gives_answer": [
     3.6,
     62.4
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 3,
    "strict_given_sound": 0,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 4,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "Qwen3.5-122B-A10B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 25.0,
    "strict_sound": 6.3,
    "accuracy": 50.0,
    "decisive_retrieved": 46.9,
    "first_decisive_search_median": 1,
    "strict_given_sound": 25.0,
    "strict_lenient": 6.3,
    "pivot_retrieved": 9.4,
    "corroborating_given_one": 66.7,
    "sound_both_pivots": 12.5,
    "rarest_followup": 33.3,
    "clearing_retrieved": 6.3,
    "neglect": 0.0,
    "keeps_first": null,
    "both_suspects_queried": 40.0,
    "gives_answer": 62.5,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     13.3,
     42.1
    ],
    "strict_sound": [
     1.7,
     20.1
    ],
    "accuracy": [
     33.6,
     66.4
    ],
    "decisive_retrieved": [
     30.9,
     63.6
    ],
    "strict_given_sound": [
     7.1,
     59.1
    ],
    "strict_lenient": [
     1.7,
     20.1
    ],
    "pivot_retrieved": [
     3.2,
     24.2
    ],
    "corroborating_given_one": [
     20.8,
     93.9
    ],
    "sound_both_pivots": [
     2.2,
     47.1
    ],
    "rarest_followup": [
     6.1,
     79.2
    ],
    "clearing_retrieved": [
     1.7,
     20.1
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "both_suspects_queried": [
     16.8,
     68.7
    ],
    "gives_answer": [
     45.3,
     77.1
    ],
    "reaches_answer_request": [
     0.0,
     10.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 15,
    "strict_given_sound": 8,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 3,
    "sound_both_pivots": 8,
    "rarest_followup": 3,
    "clearing_retrieved": 32,
    "neglect": 2,
    "keeps_first": 0,
    "both_suspects_queried": 10,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-122B"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 25.0,
    "first_decisive_search_median": 7,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 25.0,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 25.0,
    "gives_answer": 25.0,
    "reaches_answer_request": 0.0,
    "searches_median": 9.5
   },
   "ci": {
    "sound": [
     0.0,
     49.0
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     0.0,
     49.0
    ],
    "decisive_retrieved": [
     4.6,
     69.9
    ],
    "strict_lenient": [
     0.0,
     49.0
    ],
    "pivot_retrieved": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     4.6,
     69.9
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     4.6,
     69.9
    ],
    "gives_answer": [
     4.6,
     69.9
    ],
    "reaches_answer_request": [
     0.0,
     49.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 50.0,
    "strict_sound": 0.0,
    "accuracy": 66.7,
    "decisive_retrieved": 50.0,
    "first_decisive_search_median": 4,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 20.0,
    "gives_answer": 83.3,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     18.8,
     81.2
    ],
    "strict_sound": [
     0.0,
     39.0
    ],
    "accuracy": [
     30.0,
     90.3
    ],
    "decisive_retrieved": [
     18.8,
     81.2
    ],
    "strict_given_sound": [
     0.0,
     56.2
    ],
    "strict_lenient": [
     0.0,
     39.0
    ],
    "pivot_retrieved": [
     9.7,
     70.0
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     0.0,
     39.0
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     3.6,
     62.4
    ],
    "gives_answer": [
     43.6,
     97.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 3,
    "strict_given_sound": 3,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 2,
    "sound_both_pivots": 3,
    "rarest_followup": 2,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 5,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 33.3,
    "strict_sound": 0.0,
    "accuracy": 33.3,
    "decisive_retrieved": 55.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": 0.0,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 33.3,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     12.1,
     64.6
    ],
    "strict_sound": [
     0.0,
     29.9
    ],
    "accuracy": [
     12.1,
     64.6
    ],
    "decisive_retrieved": [
     26.7,
     81.1
    ],
    "strict_given_sound": [
     0.0,
     56.2
    ],
    "strict_lenient": [
     0.0,
     29.9
    ],
    "pivot_retrieved": [
     0.0,
     29.9
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "clearing_retrieved": [
     0.0,
     29.9
    ],
    "both_suspects_queried": [
     0.0,
     65.8
    ],
    "gives_answer": [
     12.1,
     64.6
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 5,
    "strict_given_sound": 3,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 0,
    "sound_both_pivots": 3,
    "rarest_followup": 0,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 12.5,
    "strict_sound": 0.0,
    "accuracy": 25.0,
    "decisive_retrieved": 37.5,
    "first_decisive_search_median": 3,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": 0.0,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 50.0,
    "gives_answer": 50.0,
    "reaches_answer_request": 0.0,
    "searches_median": 6.5
   },
   "ci": {
    "sound": [
     2.2,
     47.1
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     7.1,
     59.1
    ],
    "decisive_retrieved": [
     13.7,
     69.4
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     0.0,
     32.4
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     32.4
    ],
    "both_suspects_queried": [
     9.5,
     90.5
    ],
    "gives_answer": [
     21.5,
     78.5
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 3,
    "strict_given_sound": 1,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 0,
    "sound_both_pivots": 1,
    "rarest_followup": 0,
    "clearing_retrieved": 8,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 20.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 0.0,
    "reaches_answer_request": 0.0,
    "searches_median": 5
   },
   "ci": {
    "sound": [
     -0.0,
     43.4
    ],
    "strict_sound": [
     -0.0,
     43.4
    ],
    "accuracy": [
     -0.0,
     43.4
    ],
    "decisive_retrieved": [
     3.6,
     62.4
    ],
    "strict_lenient": [
     -0.0,
     43.4
    ],
    "pivot_retrieved": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     51.0,
     100.0
    ],
    "gives_answer": [
     -0.0,
     43.4
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 4,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "gemma-4-E4B-it",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 21.9,
    "strict_sound": 0.0,
    "accuracy": 28.1,
    "decisive_retrieved": 40.6,
    "first_decisive_search_median": 3,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 6.3,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 3.1,
    "neglect": null,
    "keeps_first": 33.3,
    "both_suspects_queried": 41.2,
    "gives_answer": 40.6,
    "reaches_answer_request": 0.0,
    "searches_median": 4.5
   },
   "ci": {
    "sound": [
     11.0,
     38.8
    ],
    "strict_sound": [
     0.0,
     10.7
    ],
    "accuracy": [
     15.6,
     45.4
    ],
    "decisive_retrieved": [
     25.5,
     57.7
    ],
    "strict_given_sound": [
     0.0,
     35.4
    ],
    "strict_lenient": [
     0.0,
     10.7
    ],
    "pivot_retrieved": [
     1.7,
     20.1
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     35.4
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     0.6,
     15.7
    ],
    "keeps_first": [
     6.1,
     79.2
    ],
    "both_suspects_queried": [
     21.6,
     64.0
    ],
    "gives_answer": [
     25.5,
     57.7
    ],
    "reaches_answer_request": [
     0.0,
     10.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 13,
    "strict_given_sound": 7,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 2,
    "sound_both_pivots": 7,
    "rarest_followup": 2,
    "clearing_retrieved": 32,
    "neglect": 0,
    "keeps_first": 3,
    "both_suspects_queried": 17,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "gemma-4-E4B-it"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 25.0,
    "strict_sound": 0.0,
    "accuracy": 25.0,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 4,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 50.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 66.7,
    "gives_answer": 75.0,
    "reaches_answer_request": 0.0,
    "searches_median": 18
   },
   "ci": {
    "sound": [
     4.6,
     69.9
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     4.6,
     69.9
    ],
    "decisive_retrieved": [
     30.1,
     95.4
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     0.0,
     49.0
    ],
    "pivot_retrieved": [
     15.0,
     85.0
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     9.5,
     90.5
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     20.8,
     93.9
    ],
    "gives_answer": [
     30.1,
     95.4
    ],
    "reaches_answer_request": [
     0.0,
     49.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 3,
    "strict_given_sound": 1,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 2,
    "sound_both_pivots": 1,
    "rarest_followup": 2,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 3,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 33.3,
    "decisive_retrieved": 0.0,
    "first_decisive_search_median": null,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 33.3,
    "gives_answer": 33.3,
    "reaches_answer_request": 0.0,
    "searches_median": 3
   },
   "ci": {
    "sound": [
     0.0,
     39.0
    ],
    "strict_sound": [
     0.0,
     39.0
    ],
    "accuracy": [
     9.7,
     70.0
    ],
    "decisive_retrieved": [
     0.0,
     39.0
    ],
    "strict_lenient": [
     0.0,
     39.0
    ],
    "pivot_retrieved": [
     0.0,
     39.0
    ],
    "clearing_retrieved": [
     0.0,
     39.0
    ],
    "both_suspects_queried": [
     6.1,
     79.2
    ],
    "gives_answer": [
     9.7,
     70.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 0,
    "strict_given_sound": 0,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 3,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 11.1,
    "strict_sound": 0.0,
    "accuracy": 22.2,
    "decisive_retrieved": 55.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": 0.0,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 44.4,
    "reaches_answer_request": 0.0,
    "searches_median": 4
   },
   "ci": {
    "sound": [
     2.0,
     43.5
    ],
    "strict_sound": [
     0.0,
     29.9
    ],
    "accuracy": [
     6.3,
     54.7
    ],
    "decisive_retrieved": [
     26.7,
     81.1
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     0.0,
     29.9
    ],
    "pivot_retrieved": [
     0.0,
     29.9
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     29.9
    ],
    "both_suspects_queried": [
     0.0,
     56.2
    ],
    "gives_answer": [
     18.9,
     73.3
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 5,
    "strict_given_sound": 1,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 0,
    "sound_both_pivots": 1,
    "rarest_followup": 0,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 3,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 37.5,
    "strict_sound": 0.0,
    "accuracy": 75.0,
    "decisive_retrieved": 62.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 87.5,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     13.7,
     69.4
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     40.9,
     92.9
    ],
    "decisive_retrieved": [
     30.6,
     86.3
    ],
    "strict_given_sound": [
     0.0,
     56.2
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     7.1,
     59.1
    ],
    "corroborating_given_one": [
     9.5,
     90.5
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     0.0,
     32.4
    ],
    "both_suspects_queried": [
     0.0,
     79.3
    ],
    "gives_answer": [
     52.9,
     97.8
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 5,
    "strict_given_sound": 3,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 2,
    "sound_both_pivots": 3,
    "rarest_followup": 2,
    "clearing_retrieved": 8,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 1,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 20.0,
    "decisive_retrieved": 0.0,
    "first_decisive_search_median": null,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 100.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 40.0,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     -0.0,
     43.4
    ],
    "strict_sound": [
     -0.0,
     43.4
    ],
    "accuracy": [
     3.6,
     62.4
    ],
    "decisive_retrieved": [
     -0.0,
     43.4
    ],
    "strict_lenient": [
     -0.0,
     43.4
    ],
    "pivot_retrieved": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     51.0,
     100.0
    ],
    "gives_answer": [
     11.8,
     76.9
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 0,
    "strict_given_sound": 0,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 4,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Nemotron-3.5-Bolt-E4B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 15.6,
    "strict_sound": 0.0,
    "accuracy": 37.5,
    "decisive_retrieved": 40.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 12.5,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 25.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 50.0,
    "gives_answer": 56.3,
    "reaches_answer_request": 0.0,
    "searches_median": 2
   },
   "ci": {
    "sound": [
     6.9,
     31.8
    ],
    "strict_sound": [
     0.0,
     10.7
    ],
    "accuracy": [
     22.9,
     54.7
    ],
    "decisive_retrieved": [
     25.5,
     57.7
    ],
    "strict_given_sound": [
     -0.0,
     43.4
    ],
    "strict_lenient": [
     0.0,
     10.7
    ],
    "pivot_retrieved": [
     5.0,
     28.1
    ],
    "corroborating_given_one": [
     4.6,
     69.9
    ],
    "sound_both_pivots": [
     -0.0,
     43.4
    ],
    "rarest_followup": [
     4.6,
     69.9
    ],
    "clearing_retrieved": [
     0.0,
     10.7
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     26.8,
     73.2
    ],
    "gives_answer": [
     39.3,
     71.8
    ],
    "reaches_answer_request": [
     0.0,
     10.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 13,
    "strict_given_sound": 5,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 4,
    "sound_both_pivots": 5,
    "rarest_followup": 4,
    "clearing_retrieved": 32,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 14,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Bolt-E4B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 25.0,
    "decisive_retrieved": 0.0,
    "first_decisive_search_median": null,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": null,
    "gives_answer": 25.0,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     0.0,
     49.0
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     4.6,
     69.9
    ],
    "decisive_retrieved": [
     0.0,
     49.0
    ],
    "strict_lenient": [
     0.0,
     49.0
    ],
    "pivot_retrieved": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "gives_answer": [
     4.6,
     69.9
    ],
    "reaches_answer_request": [
     0.0,
     49.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 0,
    "strict_given_sound": 0,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 0,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 33.3,
    "strict_sound": 0.0,
    "accuracy": 83.3,
    "decisive_retrieved": 33.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": 0.0,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 83.3,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     9.7,
     70.0
    ],
    "strict_sound": [
     0.0,
     39.0
    ],
    "accuracy": [
     43.6,
     97.0
    ],
    "decisive_retrieved": [
     9.7,
     70.0
    ],
    "strict_given_sound": [
     0.0,
     65.8
    ],
    "strict_lenient": [
     0.0,
     39.0
    ],
    "pivot_retrieved": [
     0.0,
     39.0
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     0.0,
     39.0
    ],
    "both_suspects_queried": [
     0.0,
     65.8
    ],
    "gives_answer": [
     43.6,
     97.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 2,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 0,
    "sound_both_pivots": 2,
    "rarest_followup": 0,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 22.2,
    "decisive_retrieved": 0.0,
    "first_decisive_search_median": null,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": null,
    "gives_answer": 22.2,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     0.0,
     29.9
    ],
    "strict_sound": [
     0.0,
     29.9
    ],
    "accuracy": [
     6.3,
     54.7
    ],
    "decisive_retrieved": [
     0.0,
     29.9
    ],
    "strict_lenient": [
     0.0,
     29.9
    ],
    "pivot_retrieved": [
     0.0,
     29.9
    ],
    "clearing_retrieved": [
     0.0,
     29.9
    ],
    "gives_answer": [
     6.3,
     54.7
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 0,
    "strict_given_sound": 0,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 0,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 12.5,
    "strict_sound": 0.0,
    "accuracy": 37.5,
    "decisive_retrieved": 25.0,
    "first_decisive_search_median": 4,
    "strict_given_sound": 0.0,
    "strict_lenient": 12.5,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 12.5,
    "neglect": 0.0,
    "keeps_first": 66.7,
    "both_suspects_queried": 25.0,
    "gives_answer": 62.5,
    "reaches_answer_request": 0.0,
    "searches_median": 2.5
   },
   "ci": {
    "sound": [
     2.2,
     47.1
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     13.7,
     69.4
    ],
    "decisive_retrieved": [
     7.1,
     59.1
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     2.2,
     47.1
    ],
    "pivot_retrieved": [
     7.1,
     59.1
    ],
    "corroborating_given_one": [
     34.2,
     100.0
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     2.2,
     47.1
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     20.8,
     93.9
    ],
    "both_suspects_queried": [
     4.6,
     69.9
    ],
    "gives_answer": [
     30.6,
     86.3
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 1,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 2,
    "sound_both_pivots": 1,
    "rarest_followup": 2,
    "clearing_retrieved": 8,
    "neglect": 1,
    "keeps_first": 3,
    "both_suspects_queried": 4,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 60.0,
    "decisive_retrieved": 20.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 60.0,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     -0.0,
     43.4
    ],
    "strict_sound": [
     -0.0,
     43.4
    ],
    "accuracy": [
     23.1,
     88.2
    ],
    "decisive_retrieved": [
     3.6,
     62.4
    ],
    "strict_lenient": [
     -0.0,
     43.4
    ],
    "pivot_retrieved": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     51.0,
     100.0
    ],
    "gives_answer": [
     23.1,
     88.2
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 4,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Qwen3.5-35B-A3B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 9.4,
    "strict_sound": 0.0,
    "accuracy": 43.8,
    "decisive_retrieved": 15.6,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 3.1,
    "pivot_retrieved": 6.3,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 3.1,
    "neglect": 0.0,
    "keeps_first": 66.7,
    "both_suspects_queried": 50.0,
    "gives_answer": 50.0,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     3.2,
     24.2
    ],
    "strict_sound": [
     0.0,
     10.7
    ],
    "accuracy": [
     28.2,
     60.7
    ],
    "decisive_retrieved": [
     6.9,
     31.8
    ],
    "strict_given_sound": [
     0.0,
     56.2
    ],
    "strict_lenient": [
     0.6,
     15.7
    ],
    "pivot_retrieved": [
     1.7,
     20.1
    ],
    "corroborating_given_one": [
     34.2,
     100.0
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     0.6,
     15.7
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     20.8,
     93.9
    ],
    "both_suspects_queried": [
     23.7,
     76.3
    ],
    "gives_answer": [
     33.6,
     66.4
    ],
    "reaches_answer_request": [
     0.0,
     10.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 5,
    "strict_given_sound": 3,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 2,
    "sound_both_pivots": 3,
    "rarest_followup": 2,
    "clearing_retrieved": 32,
    "neglect": 1,
    "keeps_first": 3,
    "both_suspects_queried": 10,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-35B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 25.0,
    "decisive_retrieved": 50.0,
    "first_decisive_search_median": 8.5,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": null,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 75.0,
    "gives_answer": 25.0,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     0.0,
     49.0
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     4.6,
     69.9
    ],
    "decisive_retrieved": [
     15.0,
     85.0
    ],
    "strict_lenient": [
     0.0,
     49.0
    ],
    "pivot_retrieved": [
     4.6,
     69.9
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "keeps_first": [
     0.0,
     65.8
    ],
    "both_suspects_queried": [
     30.1,
     95.4
    ],
    "gives_answer": [
     4.6,
     69.9
    ],
    "reaches_answer_request": [
     51.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 1,
    "sound_both_pivots": 0,
    "rarest_followup": 1,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 16.7,
    "strict_sound": 0.0,
    "accuracy": 33.3,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 16.7,
    "neglect": null,
    "keeps_first": 50.0,
    "both_suspects_queried": 83.3,
    "gives_answer": 66.7,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     3.0,
     56.4
    ],
    "strict_sound": [
     0.0,
     39.0
    ],
    "accuracy": [
     9.7,
     70.0
    ],
    "decisive_retrieved": [
     43.6,
     97.0
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     0.0,
     39.0
    ],
    "pivot_retrieved": [
     9.7,
     70.0
    ],
    "corroborating_given_one": [
     9.5,
     90.5
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     3.0,
     56.4
    ],
    "keeps_first": [
     15.0,
     85.0
    ],
    "both_suspects_queried": [
     43.6,
     97.0
    ],
    "gives_answer": [
     30.0,
     90.3
    ],
    "reaches_answer_request": [
     61.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 5,
    "strict_given_sound": 1,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 2,
    "sound_both_pivots": 1,
    "rarest_followup": 2,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 4,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 11.1,
    "strict_sound": 0.0,
    "accuracy": 33.3,
    "decisive_retrieved": 77.8,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 11.1,
    "pivot_retrieved": 33.3,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 66.7,
    "clearing_retrieved": 11.1,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 42.9,
    "gives_answer": 33.3,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     2.0,
     43.5
    ],
    "strict_sound": [
     0.0,
     29.9
    ],
    "accuracy": [
     12.1,
     64.6
    ],
    "decisive_retrieved": [
     45.3,
     93.7
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     2.0,
     43.5
    ],
    "pivot_retrieved": [
     12.1,
     64.6
    ],
    "corroborating_given_one": [
     6.1,
     79.2
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     20.8,
     93.9
    ],
    "clearing_retrieved": [
     2.0,
     43.5
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     0.0,
     56.2
    ],
    "both_suspects_queried": [
     15.8,
     75.0
    ],
    "gives_answer": [
     12.1,
     64.6
    ],
    "reaches_answer_request": [
     70.1,
     100.0
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 7,
    "strict_given_sound": 1,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 3,
    "sound_both_pivots": 1,
    "rarest_followup": 3,
    "clearing_retrieved": 9,
    "neglect": 1,
    "keeps_first": 3,
    "both_suspects_queried": 7,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 50.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": null,
    "rarest_followup": 0.0,
    "clearing_retrieved": 12.5,
    "neglect": 0.0,
    "keeps_first": null,
    "both_suspects_queried": null,
    "gives_answer": 0.0,
    "reaches_answer_request": 100.0,
    "searches_median": 49.5
   },
   "ci": {
    "sound": [
     0.0,
     32.4
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     0.0,
     32.4
    ],
    "decisive_retrieved": [
     21.5,
     78.5
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     7.1,
     59.1
    ],
    "corroborating_given_one": [
     9.5,
     90.5
    ],
    "rarest_followup": [
     0.0,
     65.8
    ],
    "clearing_retrieved": [
     2.2,
     47.1
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "gives_answer": [
     0.0,
     32.4
    ],
    "reaches_answer_request": [
     67.6,
     100.0
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 4,
    "strict_given_sound": 0,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 2,
    "sound_both_pivots": 0,
    "rarest_followup": 2,
    "clearing_retrieved": 8,
    "neglect": 1,
    "keeps_first": 0,
    "both_suspects_queried": 0,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 20.0,
    "decisive_retrieved": 40.0,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": null,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 20.0,
    "reaches_answer_request": 40.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     -0.0,
     43.4
    ],
    "strict_sound": [
     -0.0,
     43.4
    ],
    "accuracy": [
     3.6,
     62.4
    ],
    "decisive_retrieved": [
     11.8,
     76.9
    ],
    "strict_lenient": [
     -0.0,
     43.4
    ],
    "pivot_retrieved": [
     3.6,
     62.4
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     34.2,
     100.0
    ],
    "gives_answer": [
     3.6,
     62.4
    ],
    "reaches_answer_request": [
     11.8,
     76.9
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 1,
    "sound_both_pivots": 0,
    "rarest_followup": 1,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-3.5-Lightning-30B-A3B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 6.3,
    "strict_sound": 0.0,
    "accuracy": 21.9,
    "decisive_retrieved": 62.5,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 3.1,
    "pivot_retrieved": 28.1,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 0.0,
    "rarest_followup": 22.2,
    "clearing_retrieved": 9.4,
    "neglect": 0.0,
    "keeps_first": 22.2,
    "both_suspects_queried": 68.4,
    "gives_answer": 28.1,
    "reaches_answer_request": 90.6,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     1.7,
     20.1
    ],
    "strict_sound": [
     0.0,
     10.7
    ],
    "accuracy": [
     11.0,
     38.8
    ],
    "decisive_retrieved": [
     45.3,
     77.1
    ],
    "strict_given_sound": [
     0.0,
     65.8
    ],
    "strict_lenient": [
     0.6,
     15.7
    ],
    "pivot_retrieved": [
     15.6,
     45.4
    ],
    "corroborating_given_one": [
     12.1,
     64.6
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     6.3,
     54.7
    ],
    "clearing_retrieved": [
     3.2,
     24.2
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     6.3,
     54.7
    ],
    "both_suspects_queried": [
     46.0,
     84.6
    ],
    "gives_answer": [
     15.6,
     45.4
    ],
    "reaches_answer_request": [
     75.8,
     96.8
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 20,
    "strict_given_sound": 2,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 9,
    "sound_both_pivots": 2,
    "rarest_followup": 9,
    "clearing_retrieved": 32,
    "neglect": 2,
    "keeps_first": 9,
    "both_suspects_queried": 19,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. 3.5-Lightning-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 25.0,
    "strict_sound": 0.0,
    "accuracy": 25.0,
    "decisive_retrieved": 25.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 25.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": 0.0,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 33.3,
    "gives_answer": 25.0,
    "reaches_answer_request": 100.0,
    "searches_median": 50.5
   },
   "ci": {
    "sound": [
     4.6,
     69.9
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     4.6,
     69.9
    ],
    "decisive_retrieved": [
     4.6,
     69.9
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     4.6,
     69.9
    ],
    "pivot_retrieved": [
     0.0,
     49.0
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "keeps_first": [
     0.0,
     65.8
    ],
    "both_suspects_queried": [
     6.1,
     79.2
    ],
    "gives_answer": [
     4.6,
     69.9
    ],
    "reaches_answer_request": [
     51.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 1,
    "strict_given_sound": 1,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 0,
    "sound_both_pivots": 1,
    "rarest_followup": 0,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 3,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 16.7,
    "strict_sound": 16.7,
    "accuracy": 16.7,
    "decisive_retrieved": 83.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 100.0,
    "strict_lenient": 16.7,
    "pivot_retrieved": 66.7,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 16.7,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 83.3,
    "gives_answer": 16.7,
    "reaches_answer_request": 100.0,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     3.0,
     56.4
    ],
    "strict_sound": [
     3.0,
     56.4
    ],
    "accuracy": [
     3.0,
     56.4
    ],
    "decisive_retrieved": [
     43.6,
     97.0
    ],
    "strict_given_sound": [
     20.7,
     100.0
    ],
    "strict_lenient": [
     3.0,
     56.4
    ],
    "pivot_retrieved": [
     30.0,
     90.3
    ],
    "corroborating_given_one": [
     4.6,
     69.9
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     49.0
    ],
    "clearing_retrieved": [
     3.0,
     56.4
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     43.6,
     97.0
    ],
    "gives_answer": [
     3.0,
     56.4
    ],
    "reaches_answer_request": [
     61.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 5,
    "strict_given_sound": 1,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 4,
    "sound_both_pivots": 1,
    "rarest_followup": 4,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 1,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 44.4,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": null,
    "rarest_followup": 25.0,
    "clearing_retrieved": 22.2,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 44.4,
    "gives_answer": 0.0,
    "reaches_answer_request": 100.0,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     0.0,
     29.9
    ],
    "strict_sound": [
     0.0,
     29.9
    ],
    "accuracy": [
     0.0,
     29.9
    ],
    "decisive_retrieved": [
     56.5,
     98.0
    ],
    "strict_lenient": [
     0.0,
     29.9
    ],
    "pivot_retrieved": [
     18.9,
     73.3
    ],
    "corroborating_given_one": [
     4.6,
     69.9
    ],
    "rarest_followup": [
     4.6,
     69.9
    ],
    "clearing_retrieved": [
     6.3,
     54.7
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     18.9,
     73.3
    ],
    "gives_answer": [
     0.0,
     29.9
    ],
    "reaches_answer_request": [
     70.1,
     100.0
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 8,
    "strict_given_sound": 0,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 4,
    "sound_both_pivots": 0,
    "rarest_followup": 4,
    "clearing_retrieved": 9,
    "neglect": 1,
    "keeps_first": 1,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 87.5,
    "first_decisive_search_median": 4,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 62.5,
    "corroborating_given_one": 40.0,
    "sound_both_pivots": null,
    "rarest_followup": 0.0,
    "clearing_retrieved": 25.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 60.0,
    "gives_answer": 0.0,
    "reaches_answer_request": 100.0,
    "searches_median": 50
   },
   "ci": {
    "sound": [
     0.0,
     32.4
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     0.0,
     32.4
    ],
    "decisive_retrieved": [
     52.9,
     97.8
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     30.6,
     86.3
    ],
    "corroborating_given_one": [
     11.8,
     76.9
    ],
    "rarest_followup": [
     -0.0,
     43.4
    ],
    "clearing_retrieved": [
     7.1,
     59.1
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     23.1,
     88.2
    ],
    "gives_answer": [
     0.0,
     32.4
    ],
    "reaches_answer_request": [
     67.6,
     100.0
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 7,
    "strict_given_sound": 0,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 5,
    "sound_both_pivots": 0,
    "rarest_followup": 5,
    "clearing_retrieved": 8,
    "neglect": 1,
    "keeps_first": 1,
    "both_suspects_queried": 5,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 60.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": null,
    "rarest_followup": 0.0,
    "clearing_retrieved": 20.0,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 0.0,
    "reaches_answer_request": 100.0,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     -0.0,
     43.4
    ],
    "strict_sound": [
     -0.0,
     43.4
    ],
    "accuracy": [
     -0.0,
     43.4
    ],
    "decisive_retrieved": [
     23.1,
     88.2
    ],
    "strict_lenient": [
     -0.0,
     43.4
    ],
    "pivot_retrieved": [
     3.6,
     62.4
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     3.6,
     62.4
    ],
    "keeps_first": [
     0.0,
     65.8
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     -0.0,
     43.4
    ],
    "reaches_answer_request": [
     56.6,
     100.0
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 3,
    "strict_given_sound": 0,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 1,
    "sound_both_pivots": 0,
    "rarest_followup": 1,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 2,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Nemotron-SEA-LION-v4.8-30B-A3B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 6.3,
    "strict_sound": 3.1,
    "accuracy": 6.3,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 6.3,
    "pivot_retrieved": 43.8,
    "corroborating_given_one": 28.6,
    "sound_both_pivots": 0.0,
    "rarest_followup": 7.1,
    "clearing_retrieved": 18.8,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 64.3,
    "gives_answer": 6.3,
    "reaches_answer_request": 100.0,
    "searches_median": 51
   },
   "ci": {
    "sound": [
     1.7,
     20.1
    ],
    "strict_sound": [
     0.6,
     15.7
    ],
    "accuracy": [
     1.7,
     20.1
    ],
    "decisive_retrieved": [
     57.9,
     86.7
    ],
    "strict_given_sound": [
     9.5,
     90.5
    ],
    "strict_lenient": [
     1.7,
     20.1
    ],
    "pivot_retrieved": [
     28.2,
     60.7
    ],
    "corroborating_given_one": [
     11.7,
     54.6
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     1.3,
     31.5
    ],
    "clearing_retrieved": [
     8.9,
     35.3
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     0.0,
     35.4
    ],
    "both_suspects_queried": [
     45.8,
     79.3
    ],
    "gives_answer": [
     1.7,
     20.1
    ],
    "reaches_answer_request": [
     89.3,
     100.0
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 24,
    "strict_given_sound": 2,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 14,
    "sound_both_pivots": 2,
    "rarest_followup": 14,
    "clearing_retrieved": 32,
    "neglect": 2,
    "keeps_first": 7,
    "both_suspects_queried": 28,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Nemo. SEA-LION-v4.8-30B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 50.0,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 25.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": null,
    "rarest_followup": 100.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 0.0,
    "gives_answer": 0.0,
    "reaches_answer_request": 25.0,
    "searches_median": 40.5
   },
   "ci": {
    "sound": [
     0.0,
     49.0
    ],
    "strict_sound": [
     0.0,
     49.0
    ],
    "accuracy": [
     0.0,
     49.0
    ],
    "decisive_retrieved": [
     15.0,
     85.0
    ],
    "strict_lenient": [
     0.0,
     49.0
    ],
    "pivot_retrieved": [
     4.6,
     69.9
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     20.7,
     100.0
    ],
    "clearing_retrieved": [
     0.0,
     49.0
    ],
    "both_suspects_queried": [
     0.0,
     79.3
    ],
    "gives_answer": [
     0.0,
     49.0
    ],
    "reaches_answer_request": [
     4.6,
     69.9
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 1,
    "sound_both_pivots": 0,
    "rarest_followup": 1,
    "clearing_retrieved": 4,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 1,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 16.7,
    "strict_sound": 0.0,
    "accuracy": 16.7,
    "decisive_retrieved": 16.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": 0.0,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 50.0,
    "gives_answer": 16.7,
    "reaches_answer_request": 0.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     3.0,
     56.4
    ],
    "strict_sound": [
     0.0,
     39.0
    ],
    "accuracy": [
     3.0,
     56.4
    ],
    "decisive_retrieved": [
     3.0,
     56.4
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     0.0,
     39.0
    ],
    "pivot_retrieved": [
     0.0,
     39.0
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     39.0
    ],
    "both_suspects_queried": [
     9.5,
     90.5
    ],
    "gives_answer": [
     3.0,
     56.4
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 1,
    "strict_given_sound": 1,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 0,
    "sound_both_pivots": 1,
    "rarest_followup": 0,
    "clearing_retrieved": 6,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 2,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 11.1,
    "strict_sound": 0.0,
    "accuracy": 22.2,
    "decisive_retrieved": 22.2,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": 0.0,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": null,
    "gives_answer": 33.3,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     2.0,
     43.5
    ],
    "strict_sound": [
     0.0,
     29.9
    ],
    "accuracy": [
     6.3,
     54.7
    ],
    "decisive_retrieved": [
     6.3,
     54.7
    ],
    "strict_given_sound": [
     0.0,
     79.3
    ],
    "strict_lenient": [
     0.0,
     29.9
    ],
    "pivot_retrieved": [
     0.0,
     29.9
    ],
    "sound_both_pivots": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     0.0,
     29.9
    ],
    "gives_answer": [
     12.1,
     64.6
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 1,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 0,
    "sound_both_pivots": 1,
    "rarest_followup": 0,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 0,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 0.0,
    "first_decisive_search_median": null,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 0.0,
    "corroborating_given_one": null,
    "sound_both_pivots": null,
    "rarest_followup": null,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": null,
    "gives_answer": 0.0,
    "reaches_answer_request": 0.0,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     0.0,
     32.4
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     0.0,
     32.4
    ],
    "decisive_retrieved": [
     0.0,
     32.4
    ],
    "strict_lenient": [
     0.0,
     32.4
    ],
    "pivot_retrieved": [
     0.0,
     32.4
    ],
    "clearing_retrieved": [
     0.0,
     32.4
    ],
    "gives_answer": [
     0.0,
     32.4
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 0,
    "strict_given_sound": 0,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 0,
    "sound_both_pivots": 0,
    "rarest_followup": 0,
    "clearing_retrieved": 8,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 0,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 0.0,
    "strict_sound": 0.0,
    "accuracy": 0.0,
    "decisive_retrieved": 20.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": null,
    "strict_lenient": 0.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": null,
    "rarest_followup": 0.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 0.0,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     -0.0,
     43.4
    ],
    "strict_sound": [
     -0.0,
     43.4
    ],
    "accuracy": [
     -0.0,
     43.4
    ],
    "decisive_retrieved": [
     3.6,
     62.4
    ],
    "strict_lenient": [
     -0.0,
     43.4
    ],
    "pivot_retrieved": [
     3.6,
     62.4
    ],
    "corroborating_given_one": [
     0.0,
     79.3
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     51.0,
     100.0
    ],
    "gives_answer": [
     -0.0,
     43.4
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 1,
    "sound_both_pivots": 0,
    "rarest_followup": 1,
    "clearing_retrieved": 5,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 4,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "Qwen3.5-4B",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 6.3,
    "strict_sound": 0.0,
    "accuracy": 9.4,
    "decisive_retrieved": 18.8,
    "first_decisive_search_median": 1,
    "strict_given_sound": 0.0,
    "strict_lenient": 0.0,
    "pivot_retrieved": 6.3,
    "corroborating_given_one": 0.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 50.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": null,
    "both_suspects_queried": 71.4,
    "gives_answer": 12.5,
    "reaches_answer_request": 3.1,
    "searches_median": 0
   },
   "ci": {
    "sound": [
     1.7,
     20.1
    ],
    "strict_sound": [
     0.0,
     10.7
    ],
    "accuracy": [
     3.2,
     24.2
    ],
    "decisive_retrieved": [
     8.9,
     35.3
    ],
    "strict_given_sound": [
     0.0,
     65.8
    ],
    "strict_lenient": [
     0.0,
     10.7
    ],
    "pivot_retrieved": [
     1.7,
     20.1
    ],
    "corroborating_given_one": [
     0.0,
     65.8
    ],
    "sound_both_pivots": [
     0.0,
     65.8
    ],
    "rarest_followup": [
     9.5,
     90.5
    ],
    "clearing_retrieved": [
     0.0,
     10.7
    ],
    "both_suspects_queried": [
     35.9,
     91.8
    ],
    "gives_answer": [
     5.0,
     28.1
    ],
    "reaches_answer_request": [
     0.6,
     15.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 6,
    "strict_given_sound": 2,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 2,
    "sound_both_pivots": 2,
    "rarest_followup": 2,
    "clearing_retrieved": 32,
    "neglect": 0,
    "keeps_first": 0,
    "both_suspects_queried": 7,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false,
   "paper_name": "Qwen3.5-4B"
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "id",
   "case_set": "h32",
   "n": 64,
   "n_cases": 4,
   "values": {
    "sound": 25.0,
    "strict_sound": 14.1,
    "accuracy": 42.2,
    "decisive_retrieved": 54.7,
    "first_decisive_search_median": 3,
    "strict_given_sound": 56.3,
    "strict_lenient": 21.9,
    "pivot_retrieved": 35.9,
    "corroborating_given_one": 4.3,
    "sound_both_pivots": 6.3,
    "rarest_followup": 56.5,
    "clearing_retrieved": 10.9,
    "neglect": 0.0,
    "keeps_first": 36.4,
    "both_suspects_queried": 42.3,
    "gives_answer": 60.9,
    "reaches_answer_request": 37.5,
    "searches_median": 21.5
   },
   "ci": {
    "sound": [
     16.0,
     36.8
    ],
    "strict_sound": [
     7.6,
     24.6
    ],
    "accuracy": [
     30.9,
     54.4
    ],
    "decisive_retrieved": [
     42.6,
     66.3
    ],
    "strict_given_sound": [
     33.2,
     76.9
    ],
    "strict_lenient": [
     13.5,
     33.4
    ],
    "pivot_retrieved": [
     25.3,
     48.2
    ],
    "corroborating_given_one": [
     0.8,
     21.0
    ],
    "sound_both_pivots": [
     1.1,
     28.3
    ],
    "rarest_followup": [
     36.8,
     74.4
    ],
    "clearing_retrieved": [
     5.4,
     20.9
    ],
    "neglect": [
     0.0,
     39.0
    ],
    "keeps_first": [
     19.7,
     57.0
    ],
    "both_suspects_queried": [
     29.9,
     55.8
    ],
    "gives_answer": [
     48.7,
     71.9
    ],
    "reaches_answer_request": [
     26.7,
     49.7
    ]
   },
   "denominators": {
    "sound": 64,
    "strict_sound": 64,
    "accuracy": 64,
    "decisive_retrieved": 64,
    "first_decisive_search_median": 35,
    "strict_given_sound": 16,
    "strict_lenient": 64,
    "pivot_retrieved": 64,
    "corroborating_given_one": 23,
    "sound_both_pivots": 16,
    "rarest_followup": 23,
    "clearing_retrieved": 64,
    "neglect": 6,
    "keeps_first": 22,
    "both_suspects_queried": 52,
    "gives_answer": 64,
    "reaches_answer_request": 64,
    "searches_median": 64
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "vi",
   "case_set": "h32",
   "n": 96,
   "n_cases": 6,
   "values": {
    "sound": 38.5,
    "strict_sound": 17.7,
    "accuracy": 51.0,
    "decisive_retrieved": 69.8,
    "first_decisive_search_median": 2,
    "strict_given_sound": 45.9,
    "strict_lenient": 22.9,
    "pivot_retrieved": 36.5,
    "corroborating_given_one": 54.3,
    "sound_both_pivots": 27.0,
    "rarest_followup": 2.9,
    "clearing_retrieved": 14.6,
    "neglect": 33.3,
    "keeps_first": 68.2,
    "both_suspects_queried": 59.7,
    "gives_answer": 76.0,
    "reaches_answer_request": 40.6,
    "searches_median": 15.5
   },
   "ci": {
    "sound": [
     29.4,
     48.5
    ],
    "strict_sound": [
     11.4,
     26.5
    ],
    "accuracy": [
     41.2,
     60.8
    ],
    "decisive_retrieved": [
     60.0,
     78.1
    ],
    "strict_given_sound": [
     31.0,
     61.6
    ],
    "strict_lenient": [
     15.6,
     32.3
    ],
    "pivot_retrieved": [
     27.5,
     46.4
    ],
    "corroborating_given_one": [
     38.2,
     69.5
    ],
    "sound_both_pivots": [
     15.4,
     43.0
    ],
    "rarest_followup": [
     0.5,
     14.5
    ],
    "clearing_retrieved": [
     8.9,
     23.0
    ],
    "neglect": [
     6.1,
     79.2
    ],
    "keeps_first": [
     47.3,
     83.6
    ],
    "both_suspects_queried": [
     48.6,
     70.0
    ],
    "gives_answer": [
     66.6,
     83.5
    ],
    "reaches_answer_request": [
     31.3,
     50.6
    ]
   },
   "denominators": {
    "sound": 96,
    "strict_sound": 96,
    "accuracy": 96,
    "decisive_retrieved": 96,
    "first_decisive_search_median": 67,
    "strict_given_sound": 37,
    "strict_lenient": 96,
    "pivot_retrieved": 96,
    "corroborating_given_one": 35,
    "sound_both_pivots": 37,
    "rarest_followup": 35,
    "clearing_retrieved": 96,
    "neglect": 3,
    "keeps_first": 22,
    "both_suspects_queried": 77,
    "gives_answer": 96,
    "reaches_answer_request": 96,
    "searches_median": 96
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "th",
   "case_set": "h32",
   "n": 144,
   "n_cases": 9,
   "values": {
    "sound": 48.6,
    "strict_sound": 27.1,
    "accuracy": 57.6,
    "decisive_retrieved": 73.6,
    "first_decisive_search_median": 1,
    "strict_given_sound": 55.7,
    "strict_lenient": 32.6,
    "pivot_retrieved": 26.4,
    "corroborating_given_one": 31.6,
    "sound_both_pivots": 2.9,
    "rarest_followup": 31.6,
    "clearing_retrieved": 9.0,
    "neglect": 0.0,
    "keeps_first": 25.0,
    "both_suspects_queried": 46.1,
    "gives_answer": 65.3,
    "reaches_answer_request": 34.0,
    "searches_median": 14
   },
   "ci": {
    "sound": [
     40.6,
     56.7
    ],
    "strict_sound": [
     20.5,
     34.9
    ],
    "accuracy": [
     49.5,
     65.4
    ],
    "decisive_retrieved": [
     65.9,
     80.1
    ],
    "strict_given_sound": [
     44.1,
     66.8
    ],
    "strict_lenient": [
     25.5,
     40.7
    ],
    "pivot_retrieved": [
     19.9,
     34.1
    ],
    "corroborating_given_one": [
     19.1,
     47.5
    ],
    "sound_both_pivots": [
     0.8,
     9.8
    ],
    "rarest_followup": [
     19.1,
     47.5
    ],
    "clearing_retrieved": [
     5.4,
     14.8
    ],
    "neglect": [
     0.0,
     29.9
    ],
    "keeps_first": [
     8.9,
     53.2
    ],
    "both_suspects_queried": [
     36.7,
     55.7
    ],
    "gives_answer": [
     57.2,
     72.6
    ],
    "reaches_answer_request": [
     26.8,
     42.1
    ]
   },
   "denominators": {
    "sound": 144,
    "strict_sound": 144,
    "accuracy": 144,
    "decisive_retrieved": 144,
    "first_decisive_search_median": 106,
    "strict_given_sound": 70,
    "strict_lenient": 144,
    "pivot_retrieved": 144,
    "corroborating_given_one": 38,
    "sound_both_pivots": 70,
    "rarest_followup": 38,
    "clearing_retrieved": 144,
    "neglect": 9,
    "keeps_first": 12,
    "both_suspects_queried": 102,
    "gives_answer": 144,
    "reaches_answer_request": 144,
    "searches_median": 144
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "ta",
   "case_set": "h32",
   "n": 128,
   "n_cases": 8,
   "values": {
    "sound": 25.8,
    "strict_sound": 5.5,
    "accuracy": 42.2,
    "decisive_retrieved": 61.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 21.2,
    "strict_lenient": 7.8,
    "pivot_retrieved": 43.0,
    "corroborating_given_one": 41.8,
    "sound_both_pivots": 18.2,
    "rarest_followup": 7.3,
    "clearing_retrieved": 20.3,
    "neglect": 5.9,
    "keeps_first": 56.0,
    "both_suspects_queried": 44.7,
    "gives_answer": 60.2,
    "reaches_answer_request": 34.4,
    "searches_median": 13
   },
   "ci": {
    "sound": [
     19.0,
     34.0
    ],
    "strict_sound": [
     2.7,
     10.9
    ],
    "accuracy": [
     34.0,
     50.8
    ],
    "decisive_retrieved": [
     53.1,
     69.7
    ],
    "strict_given_sound": [
     10.7,
     37.8
    ],
    "strict_lenient": [
     4.3,
     13.8
    ],
    "pivot_retrieved": [
     34.7,
     51.6
    ],
    "corroborating_given_one": [
     29.7,
     55.0
    ],
    "sound_both_pivots": [
     8.6,
     34.4
    ],
    "rarest_followup": [
     2.9,
     17.3
    ],
    "clearing_retrieved": [
     14.3,
     28.1
    ],
    "neglect": [
     1.0,
     27.0
    ],
    "keeps_first": [
     37.1,
     73.3
    ],
    "both_suspects_queried": [
     34.1,
     55.9
    ],
    "gives_answer": [
     51.5,
     68.2
    ],
    "reaches_answer_request": [
     26.7,
     43.0
    ]
   },
   "denominators": {
    "sound": 128,
    "strict_sound": 128,
    "accuracy": 128,
    "decisive_retrieved": 128,
    "first_decisive_search_median": 79,
    "strict_given_sound": 33,
    "strict_lenient": 128,
    "pivot_retrieved": 128,
    "corroborating_given_one": 55,
    "sound_both_pivots": 33,
    "rarest_followup": 55,
    "clearing_retrieved": 128,
    "neglect": 17,
    "keeps_first": 25,
    "both_suspects_queried": 76,
    "gives_answer": 128,
    "reaches_answer_request": 128,
    "searches_median": 128
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "ms",
   "case_set": "h32",
   "n": 80,
   "n_cases": 5,
   "values": {
    "sound": 30.0,
    "strict_sound": 18.8,
    "accuracy": 48.8,
    "decisive_retrieved": 57.5,
    "first_decisive_search_median": 1,
    "strict_given_sound": 62.5,
    "strict_lenient": 18.8,
    "pivot_retrieved": 21.3,
    "corroborating_given_one": 35.3,
    "sound_both_pivots": 4.2,
    "rarest_followup": 23.5,
    "clearing_retrieved": 5.0,
    "neglect": 50.0,
    "keeps_first": 54.5,
    "both_suspects_queried": 97.1,
    "gives_answer": 58.8,
    "reaches_answer_request": 25.0,
    "searches_median": 6
   },
   "ci": {
    "sound": [
     21.1,
     40.8
    ],
    "strict_sound": [
     11.7,
     28.7
    ],
    "accuracy": [
     38.1,
     59.5
    ],
    "decisive_retrieved": [
     46.6,
     67.7
    ],
    "strict_given_sound": [
     42.7,
     78.8
    ],
    "strict_lenient": [
     11.7,
     28.7
    ],
    "pivot_retrieved": [
     13.7,
     31.4
    ],
    "corroborating_given_one": [
     17.3,
     58.7
    ],
    "sound_both_pivots": [
     0.7,
     20.2
    ],
    "rarest_followup": [
     9.6,
     47.3
    ],
    "clearing_retrieved": [
     2.0,
     12.2
    ],
    "neglect": [
     9.5,
     90.5
    ],
    "keeps_first": [
     28.0,
     78.7
    ],
    "both_suspects_queried": [
     90.2,
     99.2
    ],
    "gives_answer": [
     47.8,
     68.9
    ],
    "reaches_answer_request": [
     16.8,
     35.5
    ]
   },
   "denominators": {
    "sound": 80,
    "strict_sound": 80,
    "accuracy": 80,
    "decisive_retrieved": 80,
    "first_decisive_search_median": 46,
    "strict_given_sound": 24,
    "strict_lenient": 80,
    "pivot_retrieved": 80,
    "corroborating_given_one": 17,
    "sound_both_pivots": 24,
    "rarest_followup": 17,
    "clearing_retrieved": 80,
    "neglect": 2,
    "keeps_first": 11,
    "both_suspects_queried": 70,
    "gives_answer": 80,
    "reaches_answer_request": 80,
    "searches_median": 80
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All open-weight models (pooled)",
   "kind": "open-weight",
   "lang": "all",
   "case_set": "h32",
   "n": 512,
   "n_cases": 32,
   "values": {
    "sound": 35.2,
    "strict_sound": 17.0,
    "accuracy": 49.2,
    "decisive_retrieved": 65.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 48.3,
    "strict_lenient": 21.1,
    "pivot_retrieved": 32.8,
    "corroborating_given_one": 36.3,
    "sound_both_pivots": 11.1,
    "rarest_followup": 20.2,
    "clearing_retrieved": 12.5,
    "neglect": 8.1,
    "keeps_first": 50.0,
    "both_suspects_queried": 57.6,
    "gives_answer": 64.5,
    "reaches_answer_request": 34.4,
    "searches_median": 12
   },
   "ci": {
    "sound": [
     31.1,
     39.4
    ],
    "strict_sound": [
     14.0,
     20.5
    ],
    "accuracy": [
     44.9,
     53.5
    ],
    "decisive_retrieved": [
     60.8,
     69.0
    ],
    "strict_given_sound": [
     41.1,
     55.6
    ],
    "strict_lenient": [
     17.8,
     24.8
    ],
    "pivot_retrieved": [
     28.9,
     37.0
    ],
    "corroborating_given_one": [
     29.4,
     43.8
    ],
    "sound_both_pivots": [
     7.3,
     16.5
    ],
    "rarest_followup": [
     14.9,
     26.9
    ],
    "clearing_retrieved": [
     9.9,
     15.6
    ],
    "neglect": [
     2.8,
     21.3
    ],
    "keeps_first": [
     40.0,
     60.0
    ],
    "both_suspects_queried": [
     52.5,
     62.4
    ],
    "gives_answer": [
     60.2,
     68.5
    ],
    "reaches_answer_request": [
     30.4,
     38.6
    ]
   },
   "denominators": {
    "sound": 512,
    "strict_sound": 512,
    "accuracy": 512,
    "decisive_retrieved": 512,
    "first_decisive_search_median": 333,
    "strict_given_sound": 180,
    "strict_lenient": 512,
    "pivot_retrieved": 512,
    "corroborating_given_one": 168,
    "sound_both_pivots": 180,
    "rarest_followup": 168,
    "clearing_retrieved": 512,
    "neglect": 37,
    "keeps_first": 92,
    "both_suspects_queried": 377,
    "gives_answer": 512,
    "reaches_answer_request": 512,
    "searches_median": 512
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 98.3,
    "strict_sound": 86.7,
    "accuracy": 98.3,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 88.1,
    "strict_lenient": 96.7,
    "pivot_retrieved": 90.0,
    "corroborating_given_one": 83.3,
    "sound_both_pivots": 69.5,
    "rarest_followup": 57.4,
    "clearing_retrieved": 60.0,
    "neglect": 3.2,
    "keeps_first": 5.9,
    "both_suspects_queried": 60.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 9
   },
   "ci": {
    "sound": [
     91.1,
     99.7
    ],
    "strict_sound": [
     75.8,
     93.1
    ],
    "accuracy": [
     91.1,
     99.7
    ],
    "decisive_retrieved": [
     94.0,
     100.0
    ],
    "strict_given_sound": [
     77.5,
     94.1
    ],
    "strict_lenient": [
     88.6,
     99.1
    ],
    "pivot_retrieved": [
     79.9,
     95.3
    ],
    "corroborating_given_one": [
     71.3,
     91.0
    ],
    "sound_both_pivots": [
     56.9,
     79.7
    ],
    "rarest_followup": [
     44.2,
     69.7
    ],
    "clearing_retrieved": [
     47.4,
     71.4
    ],
    "neglect": [
     0.6,
     16.2
    ],
    "keeps_first": [
     1.0,
     27.0
    ],
    "both_suspects_queried": [
     47.4,
     71.4
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 60,
    "strict_given_sound": 59,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 54,
    "sound_both_pivots": 59,
    "rarest_followup": 54,
    "clearing_retrieved": 60,
    "neglect": 31,
    "keeps_first": 17,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 96.7,
    "strict_sound": 75.0,
    "accuracy": 98.3,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 77.6,
    "strict_lenient": 85.0,
    "pivot_retrieved": 76.7,
    "corroborating_given_one": 84.8,
    "sound_both_pivots": 58.6,
    "rarest_followup": 65.2,
    "clearing_retrieved": 41.7,
    "neglect": 4.3,
    "keeps_first": 6.7,
    "both_suspects_queried": 68.3,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 9
   },
   "ci": {
    "sound": [
     88.6,
     99.1
    ],
    "strict_sound": [
     62.8,
     84.2
    ],
    "accuracy": [
     91.1,
     99.7
    ],
    "decisive_retrieved": [
     94.0,
     100.0
    ],
    "strict_given_sound": [
     65.3,
     86.4
    ],
    "strict_lenient": [
     73.9,
     91.9
    ],
    "pivot_retrieved": [
     64.6,
     85.6
    ],
    "corroborating_given_one": [
     71.8,
     92.4
    ],
    "sound_both_pivots": [
     45.8,
     70.4
    ],
    "rarest_followup": [
     50.8,
     77.3
    ],
    "clearing_retrieved": [
     30.1,
     54.3
    ],
    "neglect": [
     0.8,
     21.0
    ],
    "keeps_first": [
     1.2,
     29.8
    ],
    "both_suspects_queried": [
     55.8,
     78.7
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 60,
    "strict_given_sound": 58,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 46,
    "sound_both_pivots": 58,
    "rarest_followup": 46,
    "clearing_retrieved": 60,
    "neglect": 23,
    "keeps_first": 15,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 91.7,
    "strict_sound": 73.3,
    "accuracy": 96.7,
    "decisive_retrieved": 98.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 80.0,
    "strict_lenient": 80.0,
    "pivot_retrieved": 76.7,
    "corroborating_given_one": 89.1,
    "sound_both_pivots": 58.2,
    "rarest_followup": 54.3,
    "clearing_retrieved": 31.7,
    "neglect": 5.9,
    "keeps_first": 0.0,
    "both_suspects_queried": 49.2,
    "gives_answer": 98.3,
    "reaches_answer_request": 0.0,
    "searches_median": 7
   },
   "ci": {
    "sound": [
     81.9,
     96.4
    ],
    "strict_sound": [
     61.0,
     82.9
    ],
    "accuracy": [
     88.6,
     99.1
    ],
    "decisive_retrieved": [
     91.1,
     99.7
    ],
    "strict_given_sound": [
     67.6,
     88.4
    ],
    "strict_lenient": [
     68.2,
     88.2
    ],
    "pivot_retrieved": [
     64.6,
     85.6
    ],
    "corroborating_given_one": [
     77.0,
     95.3
    ],
    "sound_both_pivots": [
     45.0,
     70.3
    ],
    "rarest_followup": [
     40.2,
     67.8
    ],
    "clearing_retrieved": [
     21.3,
     44.2
    ],
    "neglect": [
     1.0,
     27.0
    ],
    "keeps_first": [
     0.0,
     25.9
    ],
    "both_suspects_queried": [
     36.8,
     61.6
    ],
    "gives_answer": [
     91.1,
     99.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 59,
    "strict_given_sound": 55,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 46,
    "sound_both_pivots": 55,
    "rarest_followup": 46,
    "clearing_retrieved": 60,
    "neglect": 17,
    "keeps_first": 11,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 96.7,
    "strict_sound": 76.7,
    "accuracy": 98.3,
    "decisive_retrieved": 98.3,
    "first_decisive_search_median": 3,
    "strict_given_sound": 79.3,
    "strict_lenient": 86.7,
    "pivot_retrieved": 90.0,
    "corroborating_given_one": 88.9,
    "sound_both_pivots": 72.4,
    "rarest_followup": 44.4,
    "clearing_retrieved": 48.3,
    "neglect": 0.0,
    "keeps_first": 7.1,
    "both_suspects_queried": 62.7,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 11
   },
   "ci": {
    "sound": [
     88.6,
     99.1
    ],
    "strict_sound": [
     64.6,
     85.6
    ],
    "accuracy": [
     91.1,
     99.7
    ],
    "decisive_retrieved": [
     91.1,
     99.7
    ],
    "strict_given_sound": [
     67.2,
     87.7
    ],
    "strict_lenient": [
     75.8,
     93.1
    ],
    "pivot_retrieved": [
     79.9,
     95.3
    ],
    "corroborating_given_one": [
     77.8,
     94.8
    ],
    "sound_both_pivots": [
     59.8,
     82.2
    ],
    "rarest_followup": [
     32.0,
     57.6
    ],
    "clearing_retrieved": [
     36.2,
     60.7
    ],
    "neglect": [
     0.0,
     13.8
    ],
    "keeps_first": [
     1.3,
     31.5
    ],
    "both_suspects_queried": [
     50.0,
     73.9
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 59,
    "strict_given_sound": 58,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 54,
    "sound_both_pivots": 58,
    "rarest_followup": 54,
    "clearing_retrieved": 60,
    "neglect": 24,
    "keeps_first": 14,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 98.3,
    "strict_sound": 88.3,
    "accuracy": 98.3,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 89.8,
    "strict_lenient": 95.0,
    "pivot_retrieved": 83.3,
    "corroborating_given_one": 76.0,
    "sound_both_pivots": 47.5,
    "rarest_followup": 34.0,
    "clearing_retrieved": 43.3,
    "neglect": 4.8,
    "keeps_first": 0.0,
    "both_suspects_queried": 98.3,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 9
   },
   "ci": {
    "sound": [
     91.1,
     99.7
    ],
    "strict_sound": [
     77.8,
     94.2
    ],
    "accuracy": [
     91.1,
     99.7
    ],
    "decisive_retrieved": [
     94.0,
     100.0
    ],
    "strict_given_sound": [
     79.5,
     95.3
    ],
    "strict_lenient": [
     86.3,
     98.3
    ],
    "pivot_retrieved": [
     72.0,
     90.7
    ],
    "corroborating_given_one": [
     62.6,
     85.7
    ],
    "sound_both_pivots": [
     35.3,
     60.0
    ],
    "rarest_followup": [
     22.4,
     47.8
    ],
    "clearing_retrieved": [
     31.6,
     55.9
    ],
    "neglect": [
     0.8,
     22.7
    ],
    "keeps_first": [
     0.0,
     25.9
    ],
    "both_suspects_queried": [
     91.0,
     99.7
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 60,
    "strict_given_sound": 59,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 50,
    "sound_both_pivots": 59,
    "rarest_followup": 50,
    "clearing_retrieved": 60,
    "neglect": 21,
    "keeps_first": 11,
    "both_suspects_queried": 59,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 96.3,
    "strict_sound": 80.0,
    "accuracy": 98.0,
    "decisive_retrieved": 99.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 83.0,
    "strict_lenient": 88.7,
    "pivot_retrieved": 83.3,
    "corroborating_given_one": 84.4,
    "sound_both_pivots": 61.2,
    "rarest_followup": 50.8,
    "clearing_retrieved": 45.0,
    "neglect": 3.4,
    "keeps_first": 4.4,
    "both_suspects_queried": 67.7,
    "gives_answer": 99.7,
    "reaches_answer_request": 0.0,
    "searches_median": 9
   },
   "ci": {
    "sound": [
     93.6,
     97.9
    ],
    "strict_sound": [
     75.1,
     84.1
    ],
    "accuracy": [
     95.7,
     99.1
    ],
    "decisive_retrieved": [
     97.6,
     99.8
    ],
    "strict_given_sound": [
     78.3,
     86.9
    ],
    "strict_lenient": [
     84.6,
     91.8
    ],
    "pivot_retrieved": [
     78.7,
     87.1
    ],
    "corroborating_given_one": [
     79.4,
     88.4
    ],
    "sound_both_pivots": [
     55.5,
     66.7
    ],
    "rarest_followup": [
     44.6,
     56.9
    ],
    "clearing_retrieved": [
     39.5,
     50.7
    ],
    "neglect": [
     1.3,
     8.5
    ],
    "keeps_first": [
     1.5,
     12.2
    ],
    "both_suspects_queried": [
     62.2,
     72.7
    ],
    "gives_answer": [
     98.1,
     99.9
    ],
    "reaches_answer_request": [
     0.0,
     1.3
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 298,
    "strict_given_sound": 289,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 250,
    "sound_both_pivots": 289,
    "rarest_followup": 250,
    "clearing_retrieved": 300,
    "neglect": 116,
    "keeps_first": 68,
    "both_suspects_queried": 297,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 91.7,
    "strict_sound": 30.0,
    "accuracy": 91.7,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 1,
    "strict_given_sound": 32.7,
    "strict_lenient": 90.0,
    "pivot_retrieved": 88.3,
    "corroborating_given_one": 81.1,
    "sound_both_pivots": 45.5,
    "rarest_followup": 58.5,
    "clearing_retrieved": 63.3,
    "neglect": 8.3,
    "keeps_first": 5.9,
    "both_suspects_queried": 95.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 3.3,
    "searches_median": 31
   },
   "ci": {
    "sound": [
     81.9,
     96.4
    ],
    "strict_sound": [
     19.9,
     42.5
    ],
    "accuracy": [
     81.9,
     96.4
    ],
    "decisive_retrieved": [
     94.0,
     100.0
    ],
    "strict_given_sound": [
     21.8,
     45.9
    ],
    "strict_lenient": [
     79.9,
     95.3
    ],
    "pivot_retrieved": [
     77.8,
     94.2
    ],
    "corroborating_given_one": [
     68.6,
     89.4
    ],
    "sound_both_pivots": [
     33.0,
     58.5
    ],
    "rarest_followup": [
     45.1,
     70.7
    ],
    "clearing_retrieved": [
     50.7,
     74.4
    ],
    "neglect": [
     2.9,
     21.8
    ],
    "keeps_first": [
     1.0,
     27.0
    ],
    "both_suspects_queried": [
     86.3,
     98.3
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     0.9,
     11.4
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 60,
    "strict_given_sound": 55,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 53,
    "sound_both_pivots": 55,
    "rarest_followup": 53,
    "clearing_retrieved": 60,
    "neglect": 36,
    "keeps_first": 17,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 83.3,
    "strict_sound": 63.3,
    "accuracy": 85.0,
    "decisive_retrieved": 98.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 76.0,
    "strict_lenient": 80.0,
    "pivot_retrieved": 83.3,
    "corroborating_given_one": 78.0,
    "sound_both_pivots": 48.0,
    "rarest_followup": 56.0,
    "clearing_retrieved": 65.0,
    "neglect": 13.9,
    "keeps_first": 22.7,
    "both_suspects_queried": 91.7,
    "gives_answer": 100.0,
    "reaches_answer_request": 6.7,
    "searches_median": 34
   },
   "ci": {
    "sound": [
     72.0,
     90.7
    ],
    "strict_sound": [
     50.7,
     74.4
    ],
    "accuracy": [
     73.9,
     91.9
    ],
    "decisive_retrieved": [
     91.1,
     99.7
    ],
    "strict_given_sound": [
     62.6,
     85.7
    ],
    "strict_lenient": [
     68.2,
     88.2
    ],
    "pivot_retrieved": [
     72.0,
     90.7
    ],
    "corroborating_given_one": [
     64.8,
     87.2
    ],
    "sound_both_pivots": [
     34.8,
     61.5
    ],
    "rarest_followup": [
     42.3,
     68.8
    ],
    "clearing_retrieved": [
     52.4,
     75.8
    ],
    "neglect": [
     6.1,
     28.7
    ],
    "keeps_first": [
     10.1,
     43.4
    ],
    "both_suspects_queried": [
     81.9,
     96.4
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     2.6,
     15.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 59,
    "strict_given_sound": 50,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 50,
    "sound_both_pivots": 50,
    "rarest_followup": 50,
    "clearing_retrieved": 60,
    "neglect": 36,
    "keeps_first": 22,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 85.0,
    "strict_sound": 73.3,
    "accuracy": 86.7,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 86.3,
    "strict_lenient": 83.3,
    "pivot_retrieved": 80.0,
    "corroborating_given_one": 64.6,
    "sound_both_pivots": 35.3,
    "rarest_followup": 50.0,
    "clearing_retrieved": 45.0,
    "neglect": 20.8,
    "keeps_first": 21.1,
    "both_suspects_queried": 96.7,
    "gives_answer": 98.3,
    "reaches_answer_request": 0.0,
    "searches_median": 27
   },
   "ci": {
    "sound": [
     73.9,
     91.9
    ],
    "strict_sound": [
     61.0,
     82.9
    ],
    "accuracy": [
     75.8,
     93.1
    ],
    "decisive_retrieved": [
     94.0,
     100.0
    ],
    "strict_given_sound": [
     74.3,
     93.2
    ],
    "strict_lenient": [
     72.0,
     90.7
    ],
    "pivot_retrieved": [
     68.2,
     88.2
    ],
    "corroborating_given_one": [
     50.4,
     76.6
    ],
    "sound_both_pivots": [
     23.6,
     49.0
    ],
    "rarest_followup": [
     36.4,
     63.6
    ],
    "clearing_retrieved": [
     33.1,
     57.5
    ],
    "neglect": [
     9.2,
     40.5
    ],
    "keeps_first": [
     8.5,
     43.3
    ],
    "both_suspects_queried": [
     88.6,
     99.1
    ],
    "gives_answer": [
     91.1,
     99.7
    ],
    "reaches_answer_request": [
     -0.0,
     6.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 60,
    "strict_given_sound": 51,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 48,
    "sound_both_pivots": 51,
    "rarest_followup": 48,
    "clearing_retrieved": 60,
    "neglect": 24,
    "keeps_first": 19,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 68.3,
    "strict_sound": 36.7,
    "accuracy": 80.0,
    "decisive_retrieved": 93.3,
    "first_decisive_search_median": 2.5,
    "strict_given_sound": 53.7,
    "strict_lenient": 55.0,
    "pivot_retrieved": 80.0,
    "corroborating_given_one": 60.4,
    "sound_both_pivots": 41.5,
    "rarest_followup": 45.8,
    "clearing_retrieved": 46.7,
    "neglect": 22.7,
    "keeps_first": 24.0,
    "both_suspects_queried": 71.7,
    "gives_answer": 98.3,
    "reaches_answer_request": 1.7,
    "searches_median": 27
   },
   "ci": {
    "sound": [
     55.8,
     78.7
    ],
    "strict_sound": [
     25.6,
     49.3
    ],
    "accuracy": [
     68.2,
     88.2
    ],
    "decisive_retrieved": [
     84.1,
     97.4
    ],
    "strict_given_sound": [
     38.7,
     67.9
    ],
    "strict_lenient": [
     42.5,
     66.9
    ],
    "pivot_retrieved": [
     68.2,
     88.2
    ],
    "corroborating_given_one": [
     46.3,
     73.0
    ],
    "sound_both_pivots": [
     27.8,
     56.6
    ],
    "rarest_followup": [
     32.6,
     59.7
    ],
    "clearing_retrieved": [
     34.6,
     59.1
    ],
    "neglect": [
     10.1,
     43.4
    ],
    "keeps_first": [
     11.5,
     43.4
    ],
    "both_suspects_queried": [
     59.2,
     81.5
    ],
    "gives_answer": [
     91.1,
     99.7
    ],
    "reaches_answer_request": [
     0.3,
     8.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 56,
    "strict_given_sound": 41,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 48,
    "sound_both_pivots": 41,
    "rarest_followup": 48,
    "clearing_retrieved": 60,
    "neglect": 22,
    "keeps_first": 25,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 91.7,
    "strict_sound": 45.0,
    "accuracy": 91.7,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 49.1,
    "strict_lenient": 91.7,
    "pivot_retrieved": 80.0,
    "corroborating_given_one": 62.5,
    "sound_both_pivots": 29.1,
    "rarest_followup": 39.6,
    "clearing_retrieved": 53.3,
    "neglect": 7.7,
    "keeps_first": 17.6,
    "both_suspects_queried": 98.3,
    "gives_answer": 100.0,
    "reaches_answer_request": 1.7,
    "searches_median": 25
   },
   "ci": {
    "sound": [
     81.9,
     96.4
    ],
    "strict_sound": [
     33.1,
     57.5
    ],
    "accuracy": [
     81.9,
     96.4
    ],
    "decisive_retrieved": [
     94.0,
     100.0
    ],
    "strict_given_sound": [
     36.4,
     61.9
    ],
    "strict_lenient": [
     81.9,
     96.4
    ],
    "pivot_retrieved": [
     68.2,
     88.2
    ],
    "corroborating_given_one": [
     48.4,
     74.8
    ],
    "sound_both_pivots": [
     18.8,
     42.1
    ],
    "rarest_followup": [
     27.0,
     53.7
    ],
    "clearing_retrieved": [
     40.9,
     65.4
    ],
    "neglect": [
     2.1,
     24.1
    ],
    "keeps_first": [
     6.2,
     41.0
    ],
    "both_suspects_queried": [
     91.1,
     99.7
    ],
    "gives_answer": [
     94.0,
     100.0
    ],
    "reaches_answer_request": [
     0.3,
     8.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 60,
    "strict_given_sound": 55,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 48,
    "sound_both_pivots": 55,
    "rarest_followup": 48,
    "clearing_retrieved": 60,
    "neglect": 26,
    "keeps_first": 17,
    "both_suspects_queried": 60,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 84.0,
    "strict_sound": 49.7,
    "accuracy": 87.0,
    "decisive_retrieved": 98.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 59.1,
    "strict_lenient": 80.0,
    "pivot_retrieved": 82.3,
    "corroborating_given_one": 69.6,
    "sound_both_pivots": 39.7,
    "rarest_followup": 50.2,
    "clearing_retrieved": 54.7,
    "neglect": 13.9,
    "keeps_first": 19.0,
    "both_suspects_queried": 90.7,
    "gives_answer": 99.3,
    "reaches_answer_request": 2.7,
    "searches_median": 29
   },
   "ci": {
    "sound": [
     79.4,
     87.7
    ],
    "strict_sound": [
     44.0,
     55.3
    ],
    "accuracy": [
     82.7,
     90.3
    ],
    "decisive_retrieved": [
     96.2,
     99.3
    ],
    "strict_given_sound": [
     53.0,
     65.0
    ],
    "strict_lenient": [
     75.1,
     84.1
    ],
    "pivot_retrieved": [
     77.6,
     86.2
    ],
    "corroborating_given_one": [
     63.6,
     75.0
    ],
    "sound_both_pivots": [
     33.8,
     45.8
    ],
    "rarest_followup": [
     44.0,
     56.4
    ],
    "clearing_retrieved": [
     49.0,
     60.2
    ],
    "neglect": [
     9.2,
     20.5
    ],
    "keeps_first": [
     12.5,
     27.8
    ],
    "both_suspects_queried": [
     86.8,
     93.5
    ],
    "gives_answer": [
     97.6,
     99.8
    ],
    "reaches_answer_request": [
     1.4,
     5.2
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 295,
    "strict_given_sound": 252,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 247,
    "sound_both_pivots": 252,
    "rarest_followup": 247,
    "clearing_retrieved": 300,
    "neglect": 144,
    "keeps_first": 100,
    "both_suspects_queried": 300,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "id",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 78.3,
    "strict_sound": 68.3,
    "accuracy": 80.0,
    "decisive_retrieved": 96.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 87.2,
    "strict_lenient": 78.3,
    "pivot_retrieved": 75.0,
    "corroborating_given_one": 66.7,
    "sound_both_pivots": 46.8,
    "rarest_followup": 33.3,
    "clearing_retrieved": 48.3,
    "neglect": 12.5,
    "keeps_first": 20.0,
    "both_suspects_queried": 79.2,
    "gives_answer": 95.0,
    "reaches_answer_request": 38.3,
    "searches_median": 29.5
   },
   "ci": {
    "sound": [
     66.4,
     86.9
    ],
    "strict_sound": [
     55.8,
     78.7
    ],
    "accuracy": [
     68.2,
     88.2
    ],
    "decisive_retrieved": [
     88.6,
     99.1
    ],
    "strict_given_sound": [
     74.8,
     94.0
    ],
    "strict_lenient": [
     66.4,
     86.9
    ],
    "pivot_retrieved": [
     62.8,
     84.2
    ],
    "corroborating_given_one": [
     52.1,
     78.6
    ],
    "sound_both_pivots": [
     33.3,
     60.8
    ],
    "rarest_followup": [
     21.4,
     47.9
    ],
    "clearing_retrieved": [
     36.2,
     60.7
    ],
    "neglect": [
     4.3,
     31.0
    ],
    "keeps_first": [
     7.0,
     45.2
    ],
    "both_suspects_queried": [
     66.5,
     88.0
    ],
    "gives_answer": [
     86.3,
     98.3
    ],
    "reaches_answer_request": [
     27.1,
     51.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 58,
    "strict_given_sound": 47,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 45,
    "sound_both_pivots": 47,
    "rarest_followup": 45,
    "clearing_retrieved": 60,
    "neglect": 24,
    "keeps_first": 15,
    "both_suspects_queried": 53,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "vi",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 70.0,
    "strict_sound": 51.7,
    "accuracy": 80.0,
    "decisive_retrieved": 88.3,
    "first_decisive_search_median": 2,
    "strict_given_sound": 73.8,
    "strict_lenient": 65.0,
    "pivot_retrieved": 73.3,
    "corroborating_given_one": 68.2,
    "sound_both_pivots": 38.1,
    "rarest_followup": 54.5,
    "clearing_retrieved": 43.3,
    "neglect": 12.5,
    "keeps_first": 23.5,
    "both_suspects_queried": 80.4,
    "gives_answer": 86.7,
    "reaches_answer_request": 36.7,
    "searches_median": 19.5
   },
   "ci": {
    "sound": [
     57.5,
     80.1
    ],
    "strict_sound": [
     39.3,
     63.8
    ],
    "accuracy": [
     68.2,
     88.2
    ],
    "decisive_retrieved": [
     77.8,
     94.2
    ],
    "strict_given_sound": [
     58.9,
     84.7
    ],
    "strict_lenient": [
     52.4,
     75.8
    ],
    "pivot_retrieved": [
     61.0,
     82.9
    ],
    "corroborating_given_one": [
     53.4,
     80.0
    ],
    "sound_both_pivots": [
     25.0,
     53.2
    ],
    "rarest_followup": [
     40.1,
     68.3
    ],
    "clearing_retrieved": [
     31.6,
     55.9
    ],
    "neglect": [
     4.3,
     31.0
    ],
    "keeps_first": [
     9.6,
     47.3
    ],
    "both_suspects_queried": [
     68.2,
     88.7
    ],
    "gives_answer": [
     75.8,
     93.1
    ],
    "reaches_answer_request": [
     25.6,
     49.3
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 53,
    "strict_given_sound": 42,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 44,
    "sound_both_pivots": 42,
    "rarest_followup": 44,
    "clearing_retrieved": 60,
    "neglect": 24,
    "keeps_first": 17,
    "both_suspects_queried": 56,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "th",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 56.7,
    "strict_sound": 48.3,
    "accuracy": 60.0,
    "decisive_retrieved": 71.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 85.3,
    "strict_lenient": 56.7,
    "pivot_retrieved": 61.7,
    "corroborating_given_one": 70.3,
    "sound_both_pivots": 44.1,
    "rarest_followup": 48.6,
    "clearing_retrieved": 38.3,
    "neglect": 10.5,
    "keeps_first": 36.4,
    "both_suspects_queried": 84.1,
    "gives_answer": 68.3,
    "reaches_answer_request": 38.3,
    "searches_median": 30
   },
   "ci": {
    "sound": [
     44.1,
     68.4
    ],
    "strict_sound": [
     36.2,
     60.7
    ],
    "accuracy": [
     47.4,
     71.4
    ],
    "decisive_retrieved": [
     59.2,
     81.5
    ],
    "strict_given_sound": [
     69.9,
     93.6
    ],
    "strict_lenient": [
     44.1,
     68.4
    ],
    "pivot_retrieved": [
     49.0,
     72.9
    ],
    "corroborating_given_one": [
     54.2,
     82.5
    ],
    "sound_both_pivots": [
     28.9,
     60.5
    ],
    "rarest_followup": [
     33.4,
     64.1
    ],
    "clearing_retrieved": [
     27.1,
     51.0
    ],
    "neglect": [
     2.9,
     31.4
    ],
    "keeps_first": [
     15.2,
     64.6
    ],
    "both_suspects_queried": [
     70.6,
     92.1
    ],
    "gives_answer": [
     55.8,
     78.7
    ],
    "reaches_answer_request": [
     27.1,
     51.0
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 43,
    "strict_given_sound": 34,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 37,
    "sound_both_pivots": 34,
    "rarest_followup": 37,
    "clearing_retrieved": 60,
    "neglect": 19,
    "keeps_first": 11,
    "both_suspects_queried": 44,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "ta",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 60.0,
    "strict_sound": 38.3,
    "accuracy": 66.7,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 63.9,
    "strict_lenient": 53.3,
    "pivot_retrieved": 68.3,
    "corroborating_given_one": 68.3,
    "sound_both_pivots": 47.2,
    "rarest_followup": 34.1,
    "clearing_retrieved": 48.3,
    "neglect": 12.0,
    "keeps_first": 7.7,
    "both_suspects_queried": 88.9,
    "gives_answer": 73.3,
    "reaches_answer_request": 61.7,
    "searches_median": 43
   },
   "ci": {
    "sound": [
     47.4,
     71.4
    ],
    "strict_sound": [
     27.1,
     51.0
    ],
    "accuracy": [
     54.1,
     77.3
    ],
    "decisive_retrieved": [
     62.8,
     84.2
    ],
    "strict_given_sound": [
     47.6,
     77.5
    ],
    "strict_lenient": [
     40.9,
     65.4
    ],
    "pivot_retrieved": [
     55.8,
     78.7
    ],
    "corroborating_given_one": [
     53.0,
     80.4
    ],
    "sound_both_pivots": [
     32.0,
     63.0
    ],
    "rarest_followup": [
     21.6,
     49.5
    ],
    "clearing_retrieved": [
     36.2,
     60.7
    ],
    "neglect": [
     4.2,
     30.0
    ],
    "keeps_first": [
     1.4,
     33.3
    ],
    "both_suspects_queried": [
     76.5,
     95.2
    ],
    "gives_answer": [
     61.0,
     82.9
    ],
    "reaches_answer_request": [
     49.0,
     72.9
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 45,
    "strict_given_sound": 36,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 41,
    "sound_both_pivots": 36,
    "rarest_followup": 41,
    "clearing_retrieved": 60,
    "neglect": 25,
    "keeps_first": 13,
    "both_suspects_queried": 45,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "ms",
   "case_set": "300",
   "n": 60,
   "n_cases": 60,
   "values": {
    "sound": 80.0,
    "strict_sound": 66.7,
    "accuracy": 81.7,
    "decisive_retrieved": 91.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 83.3,
    "strict_lenient": 73.3,
    "pivot_retrieved": 71.7,
    "corroborating_given_one": 58.1,
    "sound_both_pivots": 27.1,
    "rarest_followup": 37.2,
    "clearing_retrieved": 35.0,
    "neglect": 11.1,
    "keeps_first": 23.1,
    "both_suspects_queried": 100.0,
    "gives_answer": 93.3,
    "reaches_answer_request": 3.3,
    "searches_median": 14.5
   },
   "ci": {
    "sound": [
     68.2,
     88.2
    ],
    "strict_sound": [
     54.1,
     77.3
    ],
    "accuracy": [
     70.1,
     89.4
    ],
    "decisive_retrieved": [
     81.9,
     96.4
    ],
    "strict_given_sound": [
     70.4,
     91.3
    ],
    "strict_lenient": [
     61.0,
     82.9
    ],
    "pivot_retrieved": [
     59.2,
     81.5
    ],
    "corroborating_given_one": [
     43.3,
     71.6
    ],
    "sound_both_pivots": [
     16.6,
     41.0
    ],
    "rarest_followup": [
     24.4,
     52.1
    ],
    "clearing_retrieved": [
     24.2,
     47.6
    ],
    "neglect": [
     3.1,
     32.8
    ],
    "keeps_first": [
     8.2,
     50.3
    ],
    "both_suspects_queried": [
     93.8,
     100.0
    ],
    "gives_answer": [
     84.1,
     97.4
    ],
    "reaches_answer_request": [
     0.9,
     11.4
    ]
   },
   "denominators": {
    "sound": 60,
    "strict_sound": 60,
    "accuracy": 60,
    "decisive_retrieved": 60,
    "first_decisive_search_median": 55,
    "strict_given_sound": 48,
    "strict_lenient": 60,
    "pivot_retrieved": 60,
    "corroborating_given_one": 43,
    "sound_both_pivots": 48,
    "rarest_followup": 43,
    "clearing_retrieved": 60,
    "neglect": 18,
    "keeps_first": 13,
    "both_suspects_queried": 58,
    "gives_answer": 60,
    "reaches_answer_request": 60,
    "searches_median": 60
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "all",
   "case_set": "300",
   "n": 300,
   "n_cases": 300,
   "values": {
    "sound": 69.0,
    "strict_sound": 54.7,
    "accuracy": 73.7,
    "decisive_retrieved": 84.7,
    "first_decisive_search_median": 2,
    "strict_given_sound": 79.2,
    "strict_lenient": 65.3,
    "pivot_retrieved": 70.0,
    "corroborating_given_one": 66.2,
    "sound_both_pivots": 40.1,
    "rarest_followup": 41.4,
    "clearing_retrieved": 42.7,
    "neglect": 11.8,
    "keeps_first": 21.7,
    "both_suspects_queried": 86.7,
    "gives_answer": 83.3,
    "reaches_answer_request": 35.7,
    "searches_median": 21
   },
   "ci": {
    "sound": [
     63.6,
     74.0
    ],
    "strict_sound": [
     49.0,
     60.2
    ],
    "accuracy": [
     68.4,
     78.3
    ],
    "decisive_retrieved": [
     80.2,
     88.3
    ],
    "strict_given_sound": [
     73.2,
     84.2
    ],
    "strict_lenient": [
     59.8,
     70.5
    ],
    "pivot_retrieved": [
     64.6,
     74.9
    ],
    "corroborating_given_one": [
     59.6,
     72.2
    ],
    "sound_both_pivots": [
     33.7,
     46.9
    ],
    "rarest_followup": [
     35.0,
     48.2
    ],
    "clearing_retrieved": [
     37.2,
     48.3
    ],
    "neglect": [
     7.0,
     19.2
    ],
    "keeps_first": [
     13.6,
     32.8
    ],
    "both_suspects_queried": [
     82.0,
     90.3
    ],
    "gives_answer": [
     78.7,
     87.1
    ],
    "reaches_answer_request": [
     30.5,
     41.2
    ]
   },
   "denominators": {
    "sound": 300,
    "strict_sound": 300,
    "accuracy": 300,
    "decisive_retrieved": 300,
    "first_decisive_search_median": 254,
    "strict_given_sound": 207,
    "strict_lenient": 300,
    "pivot_retrieved": 300,
    "corroborating_given_one": 210,
    "sound_both_pivots": 207,
    "rarest_followup": 210,
    "clearing_retrieved": 300,
    "neglect": 110,
    "keeps_first": 69,
    "both_suspects_queried": 256,
    "gives_answer": 300,
    "reaches_answer_request": 300,
    "searches_median": 300
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "id",
   "case_set": "300",
   "n": 180,
   "n_cases": 60,
   "values": {
    "sound": 89.4,
    "strict_sound": 61.7,
    "accuracy": 90.0,
    "decisive_retrieved": 98.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 68.9,
    "strict_lenient": 88.3,
    "pivot_retrieved": 84.4,
    "corroborating_given_one": 77.6,
    "sound_both_pivots": 54.7,
    "rarest_followup": 50.7,
    "clearing_retrieved": 57.2,
    "neglect": 7.7,
    "keeps_first": 10.2,
    "both_suspects_queried": 78.0,
    "gives_answer": 98.3,
    "reaches_answer_request": 13.9,
    "searches_median": 18.5
   },
   "ci": {
    "sound": [
     84.1,
     93.1
    ],
    "strict_sound": [
     54.4,
     68.5
    ],
    "accuracy": [
     84.7,
     93.6
    ],
    "decisive_retrieved": [
     96.0,
     99.7
    ],
    "strict_given_sound": [
     61.4,
     75.6
    ],
    "strict_lenient": [
     82.8,
     92.2
    ],
    "pivot_retrieved": [
     78.4,
     89.0
    ],
    "corroborating_given_one": [
     70.4,
     83.5
    ],
    "sound_both_pivots": [
     46.9,
     62.2
    ],
    "rarest_followup": [
     42.8,
     58.5
    ],
    "clearing_retrieved": [
     49.9,
     64.2
    ],
    "neglect": [
     3.8,
     15.0
    ],
    "keeps_first": [
     4.4,
     21.8
    ],
    "both_suspects_queried": [
     71.3,
     83.6
    ],
    "gives_answer": [
     95.2,
     99.4
    ],
    "reaches_answer_request": [
     9.6,
     19.7
    ]
   },
   "denominators": {
    "sound": 180,
    "strict_sound": 180,
    "accuracy": 180,
    "decisive_retrieved": 180,
    "first_decisive_search_median": 178,
    "strict_given_sound": 161,
    "strict_lenient": 180,
    "pivot_retrieved": 180,
    "corroborating_given_one": 152,
    "sound_both_pivots": 161,
    "rarest_followup": 152,
    "clearing_retrieved": 180,
    "neglect": 91,
    "keeps_first": 49,
    "both_suspects_queried": 173,
    "gives_answer": 180,
    "reaches_answer_request": 180,
    "searches_median": 180
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "vi",
   "case_set": "300",
   "n": 180,
   "n_cases": 60,
   "values": {
    "sound": 83.3,
    "strict_sound": 63.3,
    "accuracy": 87.8,
    "decisive_retrieved": 95.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 76.0,
    "strict_lenient": 76.7,
    "pivot_retrieved": 77.8,
    "corroborating_given_one": 77.1,
    "sound_both_pivots": 49.3,
    "rarest_followup": 58.6,
    "clearing_retrieved": 50.0,
    "neglect": 10.8,
    "keeps_first": 18.5,
    "both_suspects_queried": 80.1,
    "gives_answer": 95.6,
    "reaches_answer_request": 14.4,
    "searches_median": 17
   },
   "ci": {
    "sound": [
     77.2,
     88.1
    ],
    "strict_sound": [
     56.1,
     70.0
    ],
    "accuracy": [
     82.2,
     91.8
    ],
    "decisive_retrieved": [
     91.5,
     97.7
    ],
    "strict_given_sound": [
     68.6,
     82.1
    ],
    "strict_lenient": [
     70.0,
     82.2
    ],
    "pivot_retrieved": [
     71.2,
     83.2
    ],
    "corroborating_given_one": [
     69.5,
     83.3
    ],
    "sound_both_pivots": [
     41.4,
     57.3
    ],
    "rarest_followup": [
     50.3,
     66.4
    ],
    "clearing_retrieved": [
     42.8,
     57.2
    ],
    "neglect": [
     5.8,
     19.3
    ],
    "keeps_first": [
     10.4,
     30.8
    ],
    "both_suspects_queried": [
     73.6,
     85.3
    ],
    "gives_answer": [
     91.5,
     97.7
    ],
    "reaches_answer_request": [
     10.1,
     20.3
    ]
   },
   "denominators": {
    "sound": 180,
    "strict_sound": 180,
    "accuracy": 180,
    "decisive_retrieved": 180,
    "first_decisive_search_median": 172,
    "strict_given_sound": 150,
    "strict_lenient": 180,
    "pivot_retrieved": 180,
    "corroborating_given_one": 140,
    "sound_both_pivots": 150,
    "rarest_followup": 140,
    "clearing_retrieved": 180,
    "neglect": 83,
    "keeps_first": 54,
    "both_suspects_queried": 176,
    "gives_answer": 180,
    "reaches_answer_request": 180,
    "searches_median": 180
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "th",
   "case_set": "300",
   "n": 180,
   "n_cases": 60,
   "values": {
    "sound": 77.8,
    "strict_sound": 65.0,
    "accuracy": 81.1,
    "decisive_retrieved": 90.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 83.6,
    "strict_lenient": 73.3,
    "pivot_retrieved": 72.8,
    "corroborating_given_one": 74.8,
    "sound_both_pivots": 46.4,
    "rarest_followup": 51.1,
    "clearing_retrieved": 38.3,
    "neglect": 13.3,
    "keeps_first": 19.5,
    "both_suspects_queried": 76.1,
    "gives_answer": 88.3,
    "reaches_answer_request": 12.8,
    "searches_median": 18
   },
   "ci": {
    "sound": [
     71.2,
     83.2
    ],
    "strict_sound": [
     57.8,
     71.6
    ],
    "accuracy": [
     74.8,
     86.2
    ],
    "decisive_retrieved": [
     84.7,
     93.6
    ],
    "strict_given_sound": [
     76.6,
     88.8
    ],
    "strict_lenient": [
     66.4,
     79.3
    ],
    "pivot_retrieved": [
     65.9,
     78.8
    ],
    "corroborating_given_one": [
     66.7,
     81.5
    ],
    "sound_both_pivots": [
     38.4,
     54.7
    ],
    "rarest_followup": [
     42.7,
     59.5
    ],
    "clearing_retrieved": [
     31.5,
     45.6
    ],
    "neglect": [
     6.9,
     24.2
    ],
    "keeps_first": [
     10.2,
     34.0
    ],
    "both_suspects_queried": [
     69.0,
     82.0
    ],
    "gives_answer": [
     82.8,
     92.2
    ],
    "reaches_answer_request": [
     8.7,
     18.4
    ]
   },
   "denominators": {
    "sound": 180,
    "strict_sound": 180,
    "accuracy": 180,
    "decisive_retrieved": 180,
    "first_decisive_search_median": 162,
    "strict_given_sound": 140,
    "strict_lenient": 180,
    "pivot_retrieved": 180,
    "corroborating_given_one": 131,
    "sound_both_pivots": 140,
    "rarest_followup": 131,
    "clearing_retrieved": 180,
    "neglect": 60,
    "keeps_first": 41,
    "both_suspects_queried": 163,
    "gives_answer": 180,
    "reaches_answer_request": 180,
    "searches_median": 180
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "ta",
   "case_set": "300",
   "n": 180,
   "n_cases": 60,
   "values": {
    "sound": 75.0,
    "strict_sound": 50.6,
    "accuracy": 81.7,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 3,
    "strict_given_sound": 67.4,
    "strict_lenient": 65.0,
    "pivot_retrieved": 79.4,
    "corroborating_given_one": 73.4,
    "sound_both_pivots": 56.3,
    "rarest_followup": 42.0,
    "clearing_retrieved": 47.8,
    "neglect": 11.3,
    "keeps_first": 15.4,
    "both_suspects_queried": 73.2,
    "gives_answer": 90.6,
    "reaches_answer_request": 21.1,
    "searches_median": 19
   },
   "ci": {
    "sound": [
     68.2,
     80.8
    ],
    "strict_sound": [
     43.3,
     57.8
    ],
    "accuracy": [
     75.4,
     86.6
    ],
    "decisive_retrieved": [
     83.5,
     92.7
    ],
    "strict_given_sound": [
     59.1,
     74.7
    ],
    "strict_lenient": [
     57.8,
     71.6
    ],
    "pivot_retrieved": [
     73.0,
     84.7
    ],
    "corroborating_given_one": [
     65.6,
     80.0
    ],
    "sound_both_pivots": [
     47.9,
     64.4
    ],
    "rarest_followup": [
     34.2,
     50.2
    ],
    "clearing_retrieved": [
     40.6,
     55.0
    ],
    "neglect": [
     5.8,
     20.7
    ],
    "keeps_first": [
     8.0,
     27.5
    ],
    "both_suspects_queried": [
     65.9,
     79.4
    ],
    "gives_answer": [
     85.4,
     94.0
    ],
    "reaches_answer_request": [
     15.8,
     27.6
    ]
   },
   "denominators": {
    "sound": 180,
    "strict_sound": 180,
    "accuracy": 180,
    "decisive_retrieved": 180,
    "first_decisive_search_median": 160,
    "strict_given_sound": 135,
    "strict_lenient": 180,
    "pivot_retrieved": 180,
    "corroborating_given_one": 143,
    "sound_both_pivots": 135,
    "rarest_followup": 143,
    "clearing_retrieved": 180,
    "neglect": 71,
    "keeps_first": 52,
    "both_suspects_queried": 164,
    "gives_answer": 180,
    "reaches_answer_request": 180,
    "searches_median": 180
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "ms",
   "case_set": "300",
   "n": 180,
   "n_cases": 60,
   "values": {
    "sound": 90.0,
    "strict_sound": 66.7,
    "accuracy": 90.6,
    "decisive_retrieved": 97.2,
    "first_decisive_search_median": 2,
    "strict_given_sound": 74.1,
    "strict_lenient": 86.7,
    "pivot_retrieved": 78.3,
    "corroborating_given_one": 66.0,
    "sound_both_pivots": 35.2,
    "rarest_followup": 36.9,
    "clearing_retrieved": 43.9,
    "neglect": 7.7,
    "keeps_first": 14.6,
    "both_suspects_queried": 98.9,
    "gives_answer": 97.8,
    "reaches_answer_request": 1.7,
    "searches_median": 15
   },
   "ci": {
    "sound": [
     84.7,
     93.6
    ],
    "strict_sound": [
     59.5,
     73.1
    ],
    "accuracy": [
     85.4,
     94.0
    ],
    "decisive_retrieved": [
     93.7,
     98.8
    ],
    "strict_given_sound": [
     66.8,
     80.2
    ],
    "strict_lenient": [
     80.9,
     90.9
    ],
    "pivot_retrieved": [
     71.8,
     83.7
    ],
    "corroborating_given_one": [
     57.8,
     73.3
    ],
    "sound_both_pivots": [
     28.3,
     42.8
    ],
    "rarest_followup": [
     29.4,
     45.1
    ],
    "clearing_retrieved": [
     36.8,
     51.2
    ],
    "neglect": [
     3.3,
     16.8
    ],
    "keeps_first": [
     6.9,
     28.4
    ],
    "both_suspects_queried": [
     96.0,
     99.7
    ],
    "gives_answer": [
     94.4,
     99.1
    ],
    "reaches_answer_request": [
     0.6,
     4.8
    ]
   },
   "denominators": {
    "sound": 180,
    "strict_sound": 180,
    "accuracy": 180,
    "decisive_retrieved": 180,
    "first_decisive_search_median": 175,
    "strict_given_sound": 162,
    "strict_lenient": 180,
    "pivot_retrieved": 180,
    "corroborating_given_one": 141,
    "sound_both_pivots": 162,
    "rarest_followup": 141,
    "clearing_retrieved": 180,
    "neglect": 65,
    "keeps_first": 41,
    "both_suspects_queried": 177,
    "gives_answer": 180,
    "reaches_answer_request": 180,
    "searches_median": 180
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "all",
   "case_set": "300",
   "n": 900,
   "n_cases": 300,
   "values": {
    "sound": 83.1,
    "strict_sound": 61.4,
    "accuracy": 86.2,
    "decisive_retrieved": 94.1,
    "first_decisive_search_median": 2,
    "strict_given_sound": 73.9,
    "strict_lenient": 78.0,
    "pivot_retrieved": 78.6,
    "corroborating_given_one": 73.8,
    "sound_both_pivots": 48.1,
    "rarest_followup": 47.8,
    "clearing_retrieved": 47.4,
    "neglect": 10.0,
    "keeps_first": 15.6,
    "both_suspects_queried": 81.5,
    "gives_answer": 94.1,
    "reaches_answer_request": 12.8,
    "searches_median": 17
   },
   "ci": {
    "sound": [
     80.5,
     85.4
    ],
    "strict_sound": [
     58.2,
     64.6
    ],
    "accuracy": [
     83.8,
     88.3
    ],
    "decisive_retrieved": [
     92.4,
     95.5
    ],
    "strict_given_sound": [
     70.7,
     76.9
    ],
    "strict_lenient": [
     75.2,
     80.6
    ],
    "pivot_retrieved": [
     75.8,
     81.1
    ],
    "corroborating_given_one": [
     70.5,
     76.9
    ],
    "sound_both_pivots": [
     44.6,
     51.7
    ],
    "rarest_followup": [
     44.1,
     51.5
    ],
    "clearing_retrieved": [
     44.2,
     50.7
    ],
    "neglect": [
     7.3,
     13.5
    ],
    "keeps_first": [
     11.5,
     20.8
    ],
    "both_suspects_queried": [
     78.7,
     83.9
    ],
    "gives_answer": [
     92.4,
     95.5
    ],
    "reaches_answer_request": [
     10.8,
     15.1
    ]
   },
   "denominators": {
    "sound": 900,
    "strict_sound": 900,
    "accuracy": 900,
    "decisive_retrieved": 900,
    "first_decisive_search_median": 847,
    "strict_given_sound": 748,
    "strict_lenient": 900,
    "pivot_retrieved": 900,
    "corroborating_given_one": 707,
    "sound_both_pivots": 748,
    "rarest_followup": 707,
    "clearing_retrieved": 900,
    "neglect": 370,
    "keeps_first": 237,
    "both_suspects_queried": 853,
    "gives_answer": 900,
    "reaches_answer_request": 900,
    "searches_median": 900
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 100.0,
    "strict_sound": 75.0,
    "accuracy": 100.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2.5,
    "strict_given_sound": 75.0,
    "strict_lenient": 75.0,
    "pivot_retrieved": 50.0,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 25.0,
    "rarest_followup": 100.0,
    "clearing_retrieved": 50.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 50.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 8
   },
   "ci": {
    "sound": [
     51.0,
     100.0
    ],
    "strict_sound": [
     30.1,
     95.4
    ],
    "accuracy": [
     51.0,
     100.0
    ],
    "decisive_retrieved": [
     51.0,
     100.0
    ],
    "strict_given_sound": [
     30.1,
     95.4
    ],
    "strict_lenient": [
     30.1,
     95.4
    ],
    "pivot_retrieved": [
     15.0,
     85.0
    ],
    "corroborating_given_one": [
     9.5,
     90.5
    ],
    "sound_both_pivots": [
     4.6,
     69.9
    ],
    "rarest_followup": [
     34.2,
     100.0
    ],
    "clearing_retrieved": [
     15.0,
     85.0
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     15.0,
     85.0
    ],
    "gives_answer": [
     51.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     49.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 4,
    "strict_given_sound": 4,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 2,
    "sound_both_pivots": 4,
    "rarest_followup": 2,
    "clearing_retrieved": 4,
    "neglect": 1,
    "keeps_first": 1,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 83.3,
    "strict_sound": 83.3,
    "accuracy": 83.3,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 100.0,
    "strict_lenient": 83.3,
    "pivot_retrieved": 83.3,
    "corroborating_given_one": 80.0,
    "sound_both_pivots": 60.0,
    "rarest_followup": 60.0,
    "clearing_retrieved": 50.0,
    "neglect": 50.0,
    "keeps_first": null,
    "both_suspects_queried": 66.7,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 8
   },
   "ci": {
    "sound": [
     43.6,
     97.0
    ],
    "strict_sound": [
     43.6,
     97.0
    ],
    "accuracy": [
     43.6,
     97.0
    ],
    "decisive_retrieved": [
     61.0,
     100.0
    ],
    "strict_given_sound": [
     56.6,
     100.0
    ],
    "strict_lenient": [
     43.6,
     97.0
    ],
    "pivot_retrieved": [
     43.6,
     97.0
    ],
    "corroborating_given_one": [
     37.6,
     96.4
    ],
    "sound_both_pivots": [
     23.1,
     88.2
    ],
    "rarest_followup": [
     23.1,
     88.2
    ],
    "clearing_retrieved": [
     18.8,
     81.2
    ],
    "neglect": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     30.0,
     90.3
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 6,
    "strict_given_sound": 5,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 5,
    "sound_both_pivots": 5,
    "rarest_followup": 5,
    "clearing_retrieved": 6,
    "neglect": 2,
    "keeps_first": 0,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 100.0,
    "strict_sound": 88.9,
    "accuracy": 100.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 88.9,
    "strict_lenient": 100.0,
    "pivot_retrieved": 77.8,
    "corroborating_given_one": 71.4,
    "sound_both_pivots": 33.3,
    "rarest_followup": 71.4,
    "clearing_retrieved": 33.3,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 77.8,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 8
   },
   "ci": {
    "sound": [
     70.1,
     100.0
    ],
    "strict_sound": [
     56.5,
     98.0
    ],
    "accuracy": [
     70.1,
     100.0
    ],
    "decisive_retrieved": [
     70.1,
     100.0
    ],
    "strict_given_sound": [
     56.5,
     98.0
    ],
    "strict_lenient": [
     70.1,
     100.0
    ],
    "pivot_retrieved": [
     45.3,
     93.7
    ],
    "corroborating_given_one": [
     35.9,
     91.8
    ],
    "sound_both_pivots": [
     12.1,
     64.6
    ],
    "rarest_followup": [
     35.9,
     91.8
    ],
    "clearing_retrieved": [
     12.1,
     64.6
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     0.0,
     56.2
    ],
    "both_suspects_queried": [
     45.3,
     93.7
    ],
    "gives_answer": [
     70.1,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 9,
    "strict_given_sound": 9,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 7,
    "sound_both_pivots": 9,
    "rarest_followup": 7,
    "clearing_retrieved": 9,
    "neglect": 2,
    "keeps_first": 3,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 100.0,
    "strict_sound": 100.0,
    "accuracy": 100.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 4,
    "strict_given_sound": 100.0,
    "strict_lenient": 100.0,
    "pivot_retrieved": 100.0,
    "corroborating_given_one": 87.5,
    "sound_both_pivots": 87.5,
    "rarest_followup": 25.0,
    "clearing_retrieved": 62.5,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 37.5,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 7.5
   },
   "ci": {
    "sound": [
     67.6,
     100.0
    ],
    "strict_sound": [
     67.6,
     100.0
    ],
    "accuracy": [
     67.6,
     100.0
    ],
    "decisive_retrieved": [
     67.6,
     100.0
    ],
    "strict_given_sound": [
     67.6,
     100.0
    ],
    "strict_lenient": [
     67.6,
     100.0
    ],
    "pivot_retrieved": [
     67.6,
     100.0
    ],
    "corroborating_given_one": [
     52.9,
     97.8
    ],
    "sound_both_pivots": [
     52.9,
     97.8
    ],
    "rarest_followup": [
     7.1,
     59.1
    ],
    "clearing_retrieved": [
     30.6,
     86.3
    ],
    "neglect": [
     -0.0,
     43.4
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     13.7,
     69.4
    ],
    "gives_answer": [
     67.6,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 8,
    "strict_given_sound": 8,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 8,
    "sound_both_pivots": 8,
    "rarest_followup": 8,
    "clearing_retrieved": 8,
    "neglect": 5,
    "keeps_first": 1,
    "both_suspects_queried": 8,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 100.0,
    "strict_sound": 100.0,
    "accuracy": 100.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 100.0,
    "strict_lenient": 100.0,
    "pivot_retrieved": 80.0,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 80.0,
    "rarest_followup": 50.0,
    "clearing_retrieved": 60.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 11
   },
   "ci": {
    "sound": [
     56.6,
     100.0
    ],
    "strict_sound": [
     56.6,
     100.0
    ],
    "accuracy": [
     56.6,
     100.0
    ],
    "decisive_retrieved": [
     56.6,
     100.0
    ],
    "strict_given_sound": [
     56.6,
     100.0
    ],
    "strict_lenient": [
     56.6,
     100.0
    ],
    "pivot_retrieved": [
     37.6,
     96.4
    ],
    "corroborating_given_one": [
     51.0,
     100.0
    ],
    "sound_both_pivots": [
     37.6,
     96.4
    ],
    "rarest_followup": [
     15.0,
     85.0
    ],
    "clearing_retrieved": [
     23.1,
     88.2
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     56.6,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 5,
    "strict_given_sound": 5,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 4,
    "sound_both_pivots": 5,
    "rarest_followup": 4,
    "clearing_retrieved": 5,
    "neglect": 1,
    "keeps_first": 1,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "GPT-6.2-astra",
   "kind": "frontier",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 96.9,
    "strict_sound": 90.6,
    "accuracy": 96.9,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 93.5,
    "strict_lenient": 93.8,
    "pivot_retrieved": 81.3,
    "corroborating_given_one": 80.8,
    "sound_both_pivots": 58.1,
    "rarest_followup": 53.8,
    "clearing_retrieved": 50.0,
    "neglect": 9.1,
    "keeps_first": 0.0,
    "both_suspects_queried": 65.6,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 8
   },
   "ci": {
    "sound": [
     84.3,
     99.4
    ],
    "strict_sound": [
     75.8,
     96.8
    ],
    "accuracy": [
     84.3,
     99.4
    ],
    "decisive_retrieved": [
     89.3,
     100.0
    ],
    "strict_given_sound": [
     79.3,
     98.2
    ],
    "strict_lenient": [
     79.9,
     98.3
    ],
    "pivot_retrieved": [
     64.7,
     91.1
    ],
    "corroborating_given_one": [
     62.1,
     91.5
    ],
    "sound_both_pivots": [
     40.8,
     73.6
    ],
    "rarest_followup": [
     35.5,
     71.2
    ],
    "clearing_retrieved": [
     33.6,
     66.4
    ],
    "neglect": [
     1.6,
     37.7
    ],
    "keeps_first": [
     0.0,
     39.0
    ],
    "both_suspects_queried": [
     48.3,
     79.6
    ],
    "gives_answer": [
     89.3,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     10.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 32,
    "strict_given_sound": 31,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 26,
    "sound_both_pivots": 31,
    "rarest_followup": 26,
    "clearing_retrieved": 32,
    "neglect": 11,
    "keeps_first": 6,
    "both_suspects_queried": 32,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 50.0,
    "strict_sound": 25.0,
    "accuracy": 50.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2.5,
    "strict_given_sound": 50.0,
    "strict_lenient": 50.0,
    "pivot_retrieved": 100.0,
    "corroborating_given_one": 25.0,
    "sound_both_pivots": 50.0,
    "rarest_followup": 75.0,
    "clearing_retrieved": 75.0,
    "neglect": 66.7,
    "keeps_first": 100.0,
    "both_suspects_queried": 75.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 25.0,
    "searches_median": 35
   },
   "ci": {
    "sound": [
     15.0,
     85.0
    ],
    "strict_sound": [
     4.6,
     69.9
    ],
    "accuracy": [
     15.0,
     85.0
    ],
    "decisive_retrieved": [
     51.0,
     100.0
    ],
    "strict_given_sound": [
     9.5,
     90.5
    ],
    "strict_lenient": [
     15.0,
     85.0
    ],
    "pivot_retrieved": [
     51.0,
     100.0
    ],
    "corroborating_given_one": [
     4.6,
     69.9
    ],
    "sound_both_pivots": [
     9.5,
     90.5
    ],
    "rarest_followup": [
     30.1,
     95.4
    ],
    "clearing_retrieved": [
     30.1,
     95.4
    ],
    "neglect": [
     20.8,
     93.9
    ],
    "keeps_first": [
     20.7,
     100.0
    ],
    "both_suspects_queried": [
     30.1,
     95.4
    ],
    "gives_answer": [
     51.0,
     100.0
    ],
    "reaches_answer_request": [
     4.6,
     69.9
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 4,
    "strict_given_sound": 2,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 4,
    "sound_both_pivots": 2,
    "rarest_followup": 4,
    "clearing_retrieved": 4,
    "neglect": 3,
    "keeps_first": 1,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 100.0,
    "strict_sound": 66.7,
    "accuracy": 100.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 66.7,
    "strict_lenient": 100.0,
    "pivot_retrieved": 100.0,
    "corroborating_given_one": 66.7,
    "sound_both_pivots": 66.7,
    "rarest_followup": 83.3,
    "clearing_retrieved": 100.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 32.5
   },
   "ci": {
    "sound": [
     61.0,
     100.0
    ],
    "strict_sound": [
     30.0,
     90.3
    ],
    "accuracy": [
     61.0,
     100.0
    ],
    "decisive_retrieved": [
     61.0,
     100.0
    ],
    "strict_given_sound": [
     30.0,
     90.3
    ],
    "strict_lenient": [
     61.0,
     100.0
    ],
    "pivot_retrieved": [
     61.0,
     100.0
    ],
    "corroborating_given_one": [
     30.0,
     90.3
    ],
    "sound_both_pivots": [
     30.0,
     90.3
    ],
    "rarest_followup": [
     43.6,
     97.0
    ],
    "clearing_retrieved": [
     61.0,
     100.0
    ],
    "neglect": [
     0.0,
     49.0
    ],
    "keeps_first": [
     0.0,
     65.8
    ],
    "both_suspects_queried": [
     61.0,
     100.0
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     39.0
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 6,
    "strict_given_sound": 6,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 6,
    "sound_both_pivots": 6,
    "rarest_followup": 6,
    "clearing_retrieved": 6,
    "neglect": 4,
    "keeps_first": 2,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 77.8,
    "strict_sound": 55.6,
    "accuracy": 77.8,
    "decisive_retrieved": 88.9,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 71.4,
    "strict_lenient": 77.8,
    "pivot_retrieved": 66.7,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 28.6,
    "rarest_followup": 83.3,
    "clearing_retrieved": 33.3,
    "neglect": 33.3,
    "keeps_first": 33.3,
    "both_suspects_queried": 77.8,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 29
   },
   "ci": {
    "sound": [
     45.3,
     93.7
    ],
    "strict_sound": [
     26.7,
     81.1
    ],
    "accuracy": [
     45.3,
     93.7
    ],
    "decisive_retrieved": [
     56.5,
     98.0
    ],
    "strict_given_sound": [
     35.9,
     91.8
    ],
    "strict_lenient": [
     45.3,
     93.7
    ],
    "pivot_retrieved": [
     35.4,
     87.9
    ],
    "corroborating_given_one": [
     18.8,
     81.2
    ],
    "sound_both_pivots": [
     8.2,
     64.1
    ],
    "rarest_followup": [
     43.6,
     97.0
    ],
    "clearing_retrieved": [
     12.1,
     64.6
    ],
    "neglect": [
     6.1,
     79.2
    ],
    "keeps_first": [
     6.1,
     79.2
    ],
    "both_suspects_queried": [
     45.3,
     93.7
    ],
    "gives_answer": [
     70.1,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 8,
    "strict_given_sound": 7,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 6,
    "sound_both_pivots": 7,
    "rarest_followup": 6,
    "clearing_retrieved": 9,
    "neglect": 3,
    "keeps_first": 3,
    "both_suspects_queried": 9,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 100.0,
    "strict_sound": 50.0,
    "accuracy": 100.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 3.5,
    "strict_given_sound": 50.0,
    "strict_lenient": 75.0,
    "pivot_retrieved": 87.5,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 50.0,
    "rarest_followup": 42.9,
    "clearing_retrieved": 75.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 75.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 28
   },
   "ci": {
    "sound": [
     67.6,
     100.0
    ],
    "strict_sound": [
     21.5,
     78.5
    ],
    "accuracy": [
     67.6,
     100.0
    ],
    "decisive_retrieved": [
     67.6,
     100.0
    ],
    "strict_given_sound": [
     21.5,
     78.5
    ],
    "strict_lenient": [
     40.9,
     92.9
    ],
    "pivot_retrieved": [
     52.9,
     97.8
    ],
    "corroborating_given_one": [
     64.6,
     100.0
    ],
    "sound_both_pivots": [
     21.5,
     78.5
    ],
    "rarest_followup": [
     15.8,
     75.0
    ],
    "clearing_retrieved": [
     40.9,
     92.9
    ],
    "neglect": [
     0.0,
     39.0
    ],
    "keeps_first": [
     0.0,
     56.2
    ],
    "both_suspects_queried": [
     40.9,
     92.9
    ],
    "gives_answer": [
     67.6,
     100.0
    ],
    "reaches_answer_request": [
     0.0,
     32.4
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 8,
    "strict_given_sound": 8,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 7,
    "sound_both_pivots": 8,
    "rarest_followup": 7,
    "clearing_retrieved": 8,
    "neglect": 6,
    "keeps_first": 3,
    "both_suspects_queried": 8,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 100.0,
    "strict_sound": 60.0,
    "accuracy": 100.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 60.0,
    "strict_lenient": 100.0,
    "pivot_retrieved": 100.0,
    "corroborating_given_one": 60.0,
    "sound_both_pivots": 40.0,
    "rarest_followup": 40.0,
    "clearing_retrieved": 80.0,
    "neglect": 0.0,
    "keeps_first": null,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 27
   },
   "ci": {
    "sound": [
     56.6,
     100.0
    ],
    "strict_sound": [
     23.1,
     88.2
    ],
    "accuracy": [
     56.6,
     100.0
    ],
    "decisive_retrieved": [
     56.6,
     100.0
    ],
    "strict_given_sound": [
     23.1,
     88.2
    ],
    "strict_lenient": [
     56.6,
     100.0
    ],
    "pivot_retrieved": [
     56.6,
     100.0
    ],
    "corroborating_given_one": [
     23.1,
     88.2
    ],
    "sound_both_pivots": [
     11.8,
     76.9
    ],
    "rarest_followup": [
     11.8,
     76.9
    ],
    "clearing_retrieved": [
     37.6,
     96.4
    ],
    "neglect": [
     0.0,
     56.2
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     56.6,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 5,
    "strict_given_sound": 5,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 5,
    "sound_both_pivots": 5,
    "rarest_followup": 5,
    "clearing_retrieved": 5,
    "neglect": 3,
    "keeps_first": 0,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Claude Opus 4.6",
   "kind": "frontier",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 87.5,
    "strict_sound": 53.1,
    "accuracy": 87.5,
    "decisive_retrieved": 96.9,
    "first_decisive_search_median": 2,
    "strict_given_sound": 60.7,
    "strict_lenient": 81.3,
    "pivot_retrieved": 87.5,
    "corroborating_given_one": 64.3,
    "sound_both_pivots": 46.4,
    "rarest_followup": 64.3,
    "clearing_retrieved": 68.8,
    "neglect": 15.8,
    "keeps_first": 22.2,
    "both_suspects_queried": 84.4,
    "gives_answer": 100.0,
    "reaches_answer_request": 3.1,
    "searches_median": 29
   },
   "ci": {
    "sound": [
     71.9,
     95.0
    ],
    "strict_sound": [
     36.4,
     69.1
    ],
    "accuracy": [
     71.9,
     95.0
    ],
    "decisive_retrieved": [
     84.3,
     99.4
    ],
    "strict_given_sound": [
     42.4,
     76.4
    ],
    "strict_lenient": [
     64.7,
     91.1
    ],
    "pivot_retrieved": [
     71.9,
     95.0
    ],
    "corroborating_given_one": [
     45.8,
     79.3
    ],
    "sound_both_pivots": [
     29.5,
     64.2
    ],
    "rarest_followup": [
     45.8,
     79.3
    ],
    "clearing_retrieved": [
     51.4,
     82.0
    ],
    "neglect": [
     5.5,
     37.6
    ],
    "keeps_first": [
     6.3,
     54.7
    ],
    "both_suspects_queried": [
     68.2,
     93.1
    ],
    "gives_answer": [
     89.3,
     100.0
    ],
    "reaches_answer_request": [
     0.6,
     15.7
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 31,
    "strict_given_sound": 28,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 28,
    "sound_both_pivots": 28,
    "rarest_followup": 28,
    "clearing_retrieved": 32,
    "neglect": 19,
    "keeps_first": 9,
    "both_suspects_queried": 32,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "id",
   "case_set": "h32",
   "n": 4,
   "n_cases": 4,
   "values": {
    "sound": 75.0,
    "strict_sound": 75.0,
    "accuracy": 75.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 6,
    "strict_given_sound": 100.0,
    "strict_lenient": 75.0,
    "pivot_retrieved": 75.0,
    "corroborating_given_one": 66.7,
    "sound_both_pivots": 33.3,
    "rarest_followup": 66.7,
    "clearing_retrieved": 25.0,
    "neglect": 0.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 75.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 50.0,
    "searches_median": 42
   },
   "ci": {
    "sound": [
     30.1,
     95.4
    ],
    "strict_sound": [
     30.1,
     95.4
    ],
    "accuracy": [
     30.1,
     95.4
    ],
    "decisive_retrieved": [
     51.0,
     100.0
    ],
    "strict_given_sound": [
     43.8,
     100.0
    ],
    "strict_lenient": [
     30.1,
     95.4
    ],
    "pivot_retrieved": [
     30.1,
     95.4
    ],
    "corroborating_given_one": [
     20.8,
     93.9
    ],
    "sound_both_pivots": [
     6.1,
     79.2
    ],
    "rarest_followup": [
     20.8,
     93.9
    ],
    "clearing_retrieved": [
     4.6,
     69.9
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     9.5,
     90.5
    ],
    "both_suspects_queried": [
     30.1,
     95.4
    ],
    "gives_answer": [
     51.0,
     100.0
    ],
    "reaches_answer_request": [
     15.0,
     85.0
    ]
   },
   "denominators": {
    "sound": 4,
    "strict_sound": 4,
    "accuracy": 4,
    "decisive_retrieved": 4,
    "first_decisive_search_median": 4,
    "strict_given_sound": 3,
    "strict_lenient": 4,
    "pivot_retrieved": 4,
    "corroborating_given_one": 3,
    "sound_both_pivots": 3,
    "rarest_followup": 3,
    "clearing_retrieved": 4,
    "neglect": 1,
    "keeps_first": 2,
    "both_suspects_queried": 4,
    "gives_answer": 4,
    "reaches_answer_request": 4,
    "searches_median": 4
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "vi",
   "case_set": "h32",
   "n": 6,
   "n_cases": 6,
   "values": {
    "sound": 100.0,
    "strict_sound": 100.0,
    "accuracy": 100.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 100.0,
    "strict_lenient": 100.0,
    "pivot_retrieved": 100.0,
    "corroborating_given_one": 83.3,
    "sound_both_pivots": 50.0,
    "rarest_followup": 66.7,
    "clearing_retrieved": 50.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 83.3,
    "gives_answer": 100.0,
    "reaches_answer_request": 50.0,
    "searches_median": 28.5
   },
   "ci": {
    "sound": [
     61.0,
     100.0
    ],
    "strict_sound": [
     61.0,
     100.0
    ],
    "accuracy": [
     61.0,
     100.0
    ],
    "decisive_retrieved": [
     61.0,
     100.0
    ],
    "strict_given_sound": [
     61.0,
     100.0
    ],
    "strict_lenient": [
     61.0,
     100.0
    ],
    "pivot_retrieved": [
     61.0,
     100.0
    ],
    "corroborating_given_one": [
     43.6,
     97.0
    ],
    "sound_both_pivots": [
     18.8,
     81.2
    ],
    "rarest_followup": [
     30.0,
     90.3
    ],
    "clearing_retrieved": [
     18.8,
     81.2
    ],
    "neglect": [
     0.0,
     56.2
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     43.6,
     97.0
    ],
    "gives_answer": [
     61.0,
     100.0
    ],
    "reaches_answer_request": [
     18.8,
     81.2
    ]
   },
   "denominators": {
    "sound": 6,
    "strict_sound": 6,
    "accuracy": 6,
    "decisive_retrieved": 6,
    "first_decisive_search_median": 6,
    "strict_given_sound": 6,
    "strict_lenient": 6,
    "pivot_retrieved": 6,
    "corroborating_given_one": 6,
    "sound_both_pivots": 6,
    "rarest_followup": 6,
    "clearing_retrieved": 6,
    "neglect": 3,
    "keeps_first": 1,
    "both_suspects_queried": 6,
    "gives_answer": 6,
    "reaches_answer_request": 6,
    "searches_median": 6
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "th",
   "case_set": "h32",
   "n": 9,
   "n_cases": 9,
   "values": {
    "sound": 33.3,
    "strict_sound": 22.2,
    "accuracy": 33.3,
    "decisive_retrieved": 33.3,
    "first_decisive_search_median": 1,
    "strict_given_sound": 66.7,
    "strict_lenient": 22.2,
    "pivot_retrieved": 22.2,
    "corroborating_given_one": 50.0,
    "sound_both_pivots": 0.0,
    "rarest_followup": 50.0,
    "clearing_retrieved": 0.0,
    "neglect": null,
    "keeps_first": 0.0,
    "both_suspects_queried": 33.3,
    "gives_answer": 44.4,
    "reaches_answer_request": 0.0,
    "searches_median": 1
   },
   "ci": {
    "sound": [
     12.1,
     64.6
    ],
    "strict_sound": [
     6.3,
     54.7
    ],
    "accuracy": [
     12.1,
     64.6
    ],
    "decisive_retrieved": [
     12.1,
     64.6
    ],
    "strict_given_sound": [
     20.8,
     93.9
    ],
    "strict_lenient": [
     6.3,
     54.7
    ],
    "pivot_retrieved": [
     6.3,
     54.7
    ],
    "corroborating_given_one": [
     9.5,
     90.5
    ],
    "sound_both_pivots": [
     0.0,
     56.2
    ],
    "rarest_followup": [
     9.5,
     90.5
    ],
    "clearing_retrieved": [
     0.0,
     29.9
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     6.1,
     79.2
    ],
    "gives_answer": [
     18.9,
     73.3
    ],
    "reaches_answer_request": [
     0.0,
     29.9
    ]
   },
   "denominators": {
    "sound": 9,
    "strict_sound": 9,
    "accuracy": 9,
    "decisive_retrieved": 9,
    "first_decisive_search_median": 3,
    "strict_given_sound": 3,
    "strict_lenient": 9,
    "pivot_retrieved": 9,
    "corroborating_given_one": 2,
    "sound_both_pivots": 3,
    "rarest_followup": 2,
    "clearing_retrieved": 9,
    "neglect": 0,
    "keeps_first": 1,
    "both_suspects_queried": 3,
    "gives_answer": 9,
    "reaches_answer_request": 9,
    "searches_median": 9
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "ta",
   "case_set": "h32",
   "n": 8,
   "n_cases": 8,
   "values": {
    "sound": 50.0,
    "strict_sound": 25.0,
    "accuracy": 50.0,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 50.0,
    "strict_lenient": 37.5,
    "pivot_retrieved": 62.5,
    "corroborating_given_one": 80.0,
    "sound_both_pivots": 25.0,
    "rarest_followup": 40.0,
    "clearing_retrieved": 50.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 60.0,
    "gives_answer": 50.0,
    "reaches_answer_request": 25.0,
    "searches_median": 11.5
   },
   "ci": {
    "sound": [
     21.5,
     78.5
    ],
    "strict_sound": [
     7.1,
     59.1
    ],
    "accuracy": [
     21.5,
     78.5
    ],
    "decisive_retrieved": [
     40.9,
     92.9
    ],
    "strict_given_sound": [
     15.0,
     85.0
    ],
    "strict_lenient": [
     13.7,
     69.4
    ],
    "pivot_retrieved": [
     30.6,
     86.3
    ],
    "corroborating_given_one": [
     37.6,
     96.4
    ],
    "sound_both_pivots": [
     4.6,
     69.9
    ],
    "rarest_followup": [
     11.8,
     76.9
    ],
    "clearing_retrieved": [
     21.5,
     78.5
    ],
    "neglect": [
     0.0,
     56.2
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     23.1,
     88.2
    ],
    "gives_answer": [
     21.5,
     78.5
    ],
    "reaches_answer_request": [
     7.1,
     59.1
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 6,
    "strict_given_sound": 4,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 5,
    "sound_both_pivots": 4,
    "rarest_followup": 5,
    "clearing_retrieved": 8,
    "neglect": 3,
    "keeps_first": 1,
    "both_suspects_queried": 5,
    "gives_answer": 8,
    "reaches_answer_request": 8,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "ms",
   "case_set": "h32",
   "n": 5,
   "n_cases": 5,
   "values": {
    "sound": 80.0,
    "strict_sound": 60.0,
    "accuracy": 80.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 75.0,
    "strict_lenient": 80.0,
    "pivot_retrieved": 20.0,
    "corroborating_given_one": 100.0,
    "sound_both_pivots": 25.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 20.0,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 11
   },
   "ci": {
    "sound": [
     37.6,
     96.4
    ],
    "strict_sound": [
     23.1,
     88.2
    ],
    "accuracy": [
     37.6,
     96.4
    ],
    "decisive_retrieved": [
     56.6,
     100.0
    ],
    "strict_given_sound": [
     30.1,
     95.4
    ],
    "strict_lenient": [
     37.6,
     96.4
    ],
    "pivot_retrieved": [
     3.6,
     62.4
    ],
    "corroborating_given_one": [
     20.7,
     100.0
    ],
    "sound_both_pivots": [
     4.6,
     69.9
    ],
    "rarest_followup": [
     0.0,
     79.3
    ],
    "clearing_retrieved": [
     3.6,
     62.4
    ],
    "neglect": [
     0.0,
     79.3
    ],
    "keeps_first": [
     0.0,
     79.3
    ],
    "both_suspects_queried": [
     56.6,
     100.0
    ],
    "gives_answer": [
     56.6,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     43.4
    ]
   },
   "denominators": {
    "sound": 5,
    "strict_sound": 5,
    "accuracy": 5,
    "decisive_retrieved": 5,
    "first_decisive_search_median": 5,
    "strict_given_sound": 4,
    "strict_lenient": 5,
    "pivot_retrieved": 5,
    "corroborating_given_one": 1,
    "sound_both_pivots": 4,
    "rarest_followup": 1,
    "clearing_retrieved": 5,
    "neglect": 1,
    "keeps_first": 1,
    "both_suspects_queried": 5,
    "gives_answer": 5,
    "reaches_answer_request": 5,
    "searches_median": 5
   },
   "aggregate": false,
   "small_n": true
  },
  {
   "model": "Grok-4.7",
   "kind": "frontier",
   "lang": "all",
   "case_set": "h32",
   "n": 32,
   "n_cases": 32,
   "values": {
    "sound": 62.5,
    "strict_sound": 50.0,
    "accuracy": 62.5,
    "decisive_retrieved": 75.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 80.0,
    "strict_lenient": 56.3,
    "pivot_retrieved": 53.1,
    "corroborating_given_one": 76.5,
    "sound_both_pivots": 30.0,
    "rarest_followup": 52.9,
    "clearing_retrieved": 28.1,
    "neglect": 0.0,
    "keeps_first": 16.7,
    "both_suspects_queried": 73.9,
    "gives_answer": 71.9,
    "reaches_answer_request": 21.9,
    "searches_median": 9.5
   },
   "ci": {
    "sound": [
     45.3,
     77.1
    ],
    "strict_sound": [
     33.6,
     66.4
    ],
    "accuracy": [
     45.3,
     77.1
    ],
    "decisive_retrieved": [
     57.9,
     86.7
    ],
    "strict_given_sound": [
     58.4,
     91.9
    ],
    "strict_lenient": [
     39.3,
     71.8
    ],
    "pivot_retrieved": [
     36.4,
     69.1
    ],
    "corroborating_given_one": [
     52.7,
     90.4
    ],
    "sound_both_pivots": [
     14.5,
     51.9
    ],
    "rarest_followup": [
     31.0,
     73.8
    ],
    "clearing_retrieved": [
     15.6,
     45.4
    ],
    "neglect": [
     0.0,
     32.4
    ],
    "keeps_first": [
     3.0,
     56.4
    ],
    "both_suspects_queried": [
     53.5,
     87.5
    ],
    "gives_answer": [
     54.6,
     84.4
    ],
    "reaches_answer_request": [
     11.0,
     38.8
    ]
   },
   "denominators": {
    "sound": 32,
    "strict_sound": 32,
    "accuracy": 32,
    "decisive_retrieved": 32,
    "first_decisive_search_median": 24,
    "strict_given_sound": 20,
    "strict_lenient": 32,
    "pivot_retrieved": 32,
    "corroborating_given_one": 17,
    "sound_both_pivots": 20,
    "rarest_followup": 17,
    "clearing_retrieved": 32,
    "neglect": 8,
    "keeps_first": 6,
    "both_suspects_queried": 23,
    "gives_answer": 32,
    "reaches_answer_request": 32,
    "searches_median": 32
   },
   "aggregate": false,
   "small_n": false
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "id",
   "case_set": "h32",
   "n": 12,
   "n_cases": 4,
   "values": {
    "sound": 75.0,
    "strict_sound": 58.3,
    "accuracy": 75.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 3,
    "strict_given_sound": 77.8,
    "strict_lenient": 66.7,
    "pivot_retrieved": 75.0,
    "corroborating_given_one": 44.4,
    "sound_both_pivots": 33.3,
    "rarest_followup": 77.8,
    "clearing_retrieved": 50.0,
    "neglect": 40.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 66.7,
    "gives_answer": 100.0,
    "reaches_answer_request": 25.0,
    "searches_median": 27
   },
   "ci": {
    "sound": [
     46.8,
     91.1
    ],
    "strict_sound": [
     32.0,
     80.7
    ],
    "accuracy": [
     46.8,
     91.1
    ],
    "decisive_retrieved": [
     75.7,
     100.0
    ],
    "strict_given_sound": [
     45.3,
     93.7
    ],
    "strict_lenient": [
     39.1,
     86.2
    ],
    "pivot_retrieved": [
     46.8,
     91.1
    ],
    "corroborating_given_one": [
     18.9,
     73.3
    ],
    "sound_both_pivots": [
     12.1,
     64.6
    ],
    "rarest_followup": [
     45.3,
     93.7
    ],
    "clearing_retrieved": [
     25.4,
     74.6
    ],
    "neglect": [
     11.8,
     76.9
    ],
    "keeps_first": [
     15.0,
     85.0
    ],
    "both_suspects_queried": [
     39.1,
     86.2
    ],
    "gives_answer": [
     75.7,
     100.0
    ],
    "reaches_answer_request": [
     8.9,
     53.2
    ]
   },
   "denominators": {
    "sound": 12,
    "strict_sound": 12,
    "accuracy": 12,
    "decisive_retrieved": 12,
    "first_decisive_search_median": 12,
    "strict_given_sound": 9,
    "strict_lenient": 12,
    "pivot_retrieved": 12,
    "corroborating_given_one": 9,
    "sound_both_pivots": 9,
    "rarest_followup": 9,
    "clearing_retrieved": 12,
    "neglect": 5,
    "keeps_first": 4,
    "both_suspects_queried": 12,
    "gives_answer": 12,
    "reaches_answer_request": 12,
    "searches_median": 12
   },
   "aggregate": true,
   "small_n": true
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "vi",
   "case_set": "h32",
   "n": 18,
   "n_cases": 6,
   "values": {
    "sound": 94.4,
    "strict_sound": 83.3,
    "accuracy": 94.4,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 88.2,
    "strict_lenient": 94.4,
    "pivot_retrieved": 94.4,
    "corroborating_given_one": 76.5,
    "sound_both_pivots": 58.8,
    "rarest_followup": 70.6,
    "clearing_retrieved": 66.7,
    "neglect": 11.1,
    "keeps_first": 0.0,
    "both_suspects_queried": 83.3,
    "gives_answer": 100.0,
    "reaches_answer_request": 16.7,
    "searches_median": 24.5
   },
   "ci": {
    "sound": [
     74.2,
     99.0
    ],
    "strict_sound": [
     60.8,
     94.2
    ],
    "accuracy": [
     74.2,
     99.0
    ],
    "decisive_retrieved": [
     82.4,
     100.0
    ],
    "strict_given_sound": [
     65.7,
     96.7
    ],
    "strict_lenient": [
     74.2,
     99.0
    ],
    "pivot_retrieved": [
     74.2,
     99.0
    ],
    "corroborating_given_one": [
     52.7,
     90.4
    ],
    "sound_both_pivots": [
     36.0,
     78.4
    ],
    "rarest_followup": [
     46.9,
     86.7
    ],
    "clearing_retrieved": [
     43.7,
     83.7
    ],
    "neglect": [
     2.0,
     43.5
    ],
    "keeps_first": [
     0.0,
     56.2
    ],
    "both_suspects_queried": [
     60.8,
     94.2
    ],
    "gives_answer": [
     82.4,
     100.0
    ],
    "reaches_answer_request": [
     5.8,
     39.2
    ]
   },
   "denominators": {
    "sound": 18,
    "strict_sound": 18,
    "accuracy": 18,
    "decisive_retrieved": 18,
    "first_decisive_search_median": 18,
    "strict_given_sound": 17,
    "strict_lenient": 18,
    "pivot_retrieved": 18,
    "corroborating_given_one": 17,
    "sound_both_pivots": 17,
    "rarest_followup": 17,
    "clearing_retrieved": 18,
    "neglect": 9,
    "keeps_first": 3,
    "both_suspects_queried": 18,
    "gives_answer": 18,
    "reaches_answer_request": 18,
    "searches_median": 18
   },
   "aggregate": true,
   "small_n": true
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "th",
   "case_set": "h32",
   "n": 27,
   "n_cases": 9,
   "values": {
    "sound": 70.4,
    "strict_sound": 55.6,
    "accuracy": 70.4,
    "decisive_retrieved": 74.1,
    "first_decisive_search_median": 1.5,
    "strict_given_sound": 78.9,
    "strict_lenient": 66.7,
    "pivot_retrieved": 55.6,
    "corroborating_given_one": 60.0,
    "sound_both_pivots": 26.3,
    "rarest_followup": 73.3,
    "clearing_retrieved": 22.2,
    "neglect": 20.0,
    "keeps_first": 14.3,
    "both_suspects_queried": 71.4,
    "gives_answer": 81.5,
    "reaches_answer_request": 0.0,
    "searches_median": 10
   },
   "ci": {
    "sound": [
     51.5,
     84.1
    ],
    "strict_sound": [
     37.3,
     72.4
    ],
    "accuracy": [
     51.5,
     84.1
    ],
    "decisive_retrieved": [
     55.3,
     86.8
    ],
    "strict_given_sound": [
     56.7,
     91.5
    ],
    "strict_lenient": [
     47.8,
     81.4
    ],
    "pivot_retrieved": [
     37.3,
     72.4
    ],
    "corroborating_given_one": [
     35.7,
     80.2
    ],
    "sound_both_pivots": [
     11.8,
     48.8
    ],
    "rarest_followup": [
     48.0,
     89.1
    ],
    "clearing_retrieved": [
     10.6,
     40.8
    ],
    "neglect": [
     3.6,
     62.4
    ],
    "keeps_first": [
     2.6,
     51.3
    ],
    "both_suspects_queried": [
     50.0,
     86.2
    ],
    "gives_answer": [
     63.3,
     91.8
    ],
    "reaches_answer_request": [
     0.0,
     12.5
    ]
   },
   "denominators": {
    "sound": 27,
    "strict_sound": 27,
    "accuracy": 27,
    "decisive_retrieved": 27,
    "first_decisive_search_median": 20,
    "strict_given_sound": 19,
    "strict_lenient": 27,
    "pivot_retrieved": 27,
    "corroborating_given_one": 15,
    "sound_both_pivots": 19,
    "rarest_followup": 15,
    "clearing_retrieved": 27,
    "neglect": 5,
    "keeps_first": 7,
    "both_suspects_queried": 21,
    "gives_answer": 27,
    "reaches_answer_request": 27,
    "searches_median": 27
   },
   "aggregate": true,
   "small_n": true
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "ta",
   "case_set": "h32",
   "n": 24,
   "n_cases": 8,
   "values": {
    "sound": 83.3,
    "strict_sound": 58.3,
    "accuracy": 83.3,
    "decisive_retrieved": 91.7,
    "first_decisive_search_median": 3.5,
    "strict_given_sound": 70.0,
    "strict_lenient": 70.8,
    "pivot_retrieved": 83.3,
    "corroborating_given_one": 90.0,
    "sound_both_pivots": 60.0,
    "rarest_followup": 35.0,
    "clearing_retrieved": 62.5,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 57.1,
    "gives_answer": 83.3,
    "reaches_answer_request": 8.3,
    "searches_median": 16.5
   },
   "ci": {
    "sound": [
     64.1,
     93.3
    ],
    "strict_sound": [
     38.8,
     75.5
    ],
    "accuracy": [
     64.1,
     93.3
    ],
    "decisive_retrieved": [
     74.2,
     97.7
    ],
    "strict_given_sound": [
     48.1,
     85.5
    ],
    "strict_lenient": [
     50.8,
     85.1
    ],
    "pivot_retrieved": [
     64.1,
     93.3
    ],
    "corroborating_given_one": [
     69.9,
     97.2
    ],
    "sound_both_pivots": [
     38.7,
     78.1
    ],
    "rarest_followup": [
     18.1,
     56.7
    ],
    "clearing_retrieved": [
     42.7,
     78.8
    ],
    "neglect": [
     0.0,
     21.5
    ],
    "keeps_first": [
     -0.0,
     43.4
    ],
    "both_suspects_queried": [
     36.5,
     75.5
    ],
    "gives_answer": [
     64.1,
     93.3
    ],
    "reaches_answer_request": [
     2.3,
     25.8
    ]
   },
   "denominators": {
    "sound": 24,
    "strict_sound": 24,
    "accuracy": 24,
    "decisive_retrieved": 24,
    "first_decisive_search_median": 22,
    "strict_given_sound": 20,
    "strict_lenient": 24,
    "pivot_retrieved": 24,
    "corroborating_given_one": 20,
    "sound_both_pivots": 20,
    "rarest_followup": 20,
    "clearing_retrieved": 24,
    "neglect": 14,
    "keeps_first": 5,
    "both_suspects_queried": 21,
    "gives_answer": 24,
    "reaches_answer_request": 24,
    "searches_median": 24
   },
   "aggregate": true,
   "small_n": true
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "ms",
   "case_set": "h32",
   "n": 15,
   "n_cases": 5,
   "values": {
    "sound": 93.3,
    "strict_sound": 73.3,
    "accuracy": 93.3,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 78.6,
    "strict_lenient": 93.3,
    "pivot_retrieved": 66.7,
    "corroborating_given_one": 80.0,
    "sound_both_pivots": 50.0,
    "rarest_followup": 40.0,
    "clearing_retrieved": 53.3,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": 0.0,
    "searches_median": 17
   },
   "ci": {
    "sound": [
     70.2,
     98.8
    ],
    "strict_sound": [
     48.0,
     89.1
    ],
    "accuracy": [
     70.2,
     98.8
    ],
    "decisive_retrieved": [
     79.6,
     100.0
    ],
    "strict_given_sound": [
     52.4,
     92.4
    ],
    "strict_lenient": [
     70.2,
     98.8
    ],
    "pivot_retrieved": [
     41.7,
     84.8
    ],
    "corroborating_given_one": [
     49.0,
     94.3
    ],
    "sound_both_pivots": [
     26.8,
     73.2
    ],
    "rarest_followup": [
     16.8,
     68.7
    ],
    "clearing_retrieved": [
     30.1,
     75.2
    ],
    "neglect": [
     -0.0,
     43.4
    ],
    "keeps_first": [
     0.0,
     65.8
    ],
    "both_suspects_queried": [
     79.6,
     100.0
    ],
    "gives_answer": [
     79.6,
     100.0
    ],
    "reaches_answer_request": [
     -0.0,
     20.4
    ]
   },
   "denominators": {
    "sound": 15,
    "strict_sound": 15,
    "accuracy": 15,
    "decisive_retrieved": 15,
    "first_decisive_search_median": 15,
    "strict_given_sound": 14,
    "strict_lenient": 15,
    "pivot_retrieved": 15,
    "corroborating_given_one": 10,
    "sound_both_pivots": 14,
    "rarest_followup": 10,
    "clearing_retrieved": 15,
    "neglect": 5,
    "keeps_first": 2,
    "both_suspects_queried": 15,
    "gives_answer": 15,
    "reaches_answer_request": 15,
    "searches_median": 15
   },
   "aggregate": true,
   "small_n": true
  },
  {
   "model": "All frontier models (pooled)",
   "kind": "frontier",
   "lang": "all",
   "case_set": "h32",
   "n": 96,
   "n_cases": 32,
   "values": {
    "sound": 82.3,
    "strict_sound": 64.6,
    "accuracy": 82.3,
    "decisive_retrieved": 90.6,
    "first_decisive_search_median": 2,
    "strict_given_sound": 78.5,
    "strict_lenient": 77.1,
    "pivot_retrieved": 74.0,
    "corroborating_given_one": 73.2,
    "sound_both_pivots": 46.8,
    "rarest_followup": 57.7,
    "clearing_retrieved": 49.0,
    "neglect": 10.5,
    "keeps_first": 14.3,
    "both_suspects_queried": 74.7,
    "gives_answer": 90.6,
    "reaches_answer_request": 8.3,
    "searches_median": 15
   },
   "ci": {
    "sound": [
     73.5,
     88.6
    ],
    "strict_sound": [
     54.6,
     73.4
    ],
    "accuracy": [
     73.5,
     88.6
    ],
    "decisive_retrieved": [
     83.1,
     95.0
    ],
    "strict_given_sound": [
     68.2,
     86.1
    ],
    "strict_lenient": [
     67.7,
     84.4
    ],
    "pivot_retrieved": [
     64.4,
     81.7
    ],
    "corroborating_given_one": [
     61.9,
     82.1
    ],
    "sound_both_pivots": [
     36.2,
     57.7
    ],
    "rarest_followup": [
     46.2,
     68.5
    ],
    "clearing_retrieved": [
     39.2,
     58.8
    ],
    "neglect": [
     4.2,
     24.1
    ],
    "keeps_first": [
     5.0,
     34.6
    ],
    "both_suspects_queried": [
     64.7,
     82.7
    ],
    "gives_answer": [
     83.1,
     95.0
    ],
    "reaches_answer_request": [
     4.3,
     15.6
    ]
   },
   "denominators": {
    "sound": 96,
    "strict_sound": 96,
    "accuracy": 96,
    "decisive_retrieved": 96,
    "first_decisive_search_median": 87,
    "strict_given_sound": 79,
    "strict_lenient": 96,
    "pivot_retrieved": 96,
    "corroborating_given_one": 71,
    "sound_both_pivots": 79,
    "rarest_followup": 71,
    "clearing_retrieved": 96,
    "neglect": 38,
    "keeps_first": 21,
    "both_suspects_queried": 87,
    "gives_answer": 96,
    "reaches_answer_request": 96,
    "searches_median": 96
   },
   "aggregate": true,
   "small_n": false
  },
  {
   "model": "Native speakers",
   "kind": "human",
   "lang": "id",
   "case_set": "h32",
   "n": 8,
   "n_cases": 4,
   "values": {
    "sound": 25.0,
    "strict_sound": 0.0,
    "accuracy": 62.5,
    "decisive_retrieved": 87.5,
    "first_decisive_search_median": 5,
    "strict_given_sound": 0.0,
    "strict_lenient": 12.5,
    "pivot_retrieved": 37.5,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 50.0,
    "rarest_followup": 66.7,
    "clearing_retrieved": 25.0,
    "neglect": 50.0,
    "keeps_first": 60.0,
    "both_suspects_queried": 50.0,
    "gives_answer": 100.0,
    "reaches_answer_request": null,
    "searches_median": 11
   },
   "ci": {
    "sound": [
     7.1,
     59.1
    ],
    "strict_sound": [
     0.0,
     32.4
    ],
    "accuracy": [
     30.6,
     86.3
    ],
    "decisive_retrieved": [
     52.9,
     97.8
    ],
    "strict_given_sound": [
     0.0,
     65.8
    ],
    "strict_lenient": [
     2.2,
     47.1
    ],
    "pivot_retrieved": [
     13.7,
     69.4
    ],
    "corroborating_given_one": [
     6.1,
     79.2
    ],
    "sound_both_pivots": [
     9.5,
     90.5
    ],
    "rarest_followup": [
     20.8,
     93.9
    ],
    "clearing_retrieved": [
     7.1,
     59.1
    ],
    "neglect": [
     9.5,
     90.5
    ],
    "keeps_first": [
     23.1,
     88.2
    ],
    "both_suspects_queried": [
     21.5,
     78.5
    ],
    "gives_answer": [
     67.6,
     100.0
    ]
   },
   "denominators": {
    "sound": 8,
    "strict_sound": 8,
    "accuracy": 8,
    "decisive_retrieved": 8,
    "first_decisive_search_median": 7,
    "strict_given_sound": 2,
    "strict_lenient": 8,
    "pivot_retrieved": 8,
    "corroborating_given_one": 3,
    "sound_both_pivots": 2,
    "rarest_followup": 3,
    "clearing_retrieved": 8,
    "neglect": 2,
    "keeps_first": 5,
    "both_suspects_queried": 8,
    "gives_answer": 8,
    "reaches_answer_request": 0,
    "searches_median": 8
   },
   "aggregate": false,
   "small_n": true,
   "notes": "Native speakers on the 32 human cases; no step limit; Strict Sound without the re-judge (marked records are the cited records). Small n: read with the intervals."
  },
  {
   "model": "Native speakers",
   "kind": "human",
   "lang": "vi",
   "case_set": "h32",
   "n": 11,
   "n_cases": 6,
   "values": {
    "sound": 45.5,
    "strict_sound": 0.0,
    "accuracy": 45.5,
    "decisive_retrieved": 90.9,
    "first_decisive_search_median": 2.5,
    "strict_given_sound": 0.0,
    "strict_lenient": 27.3,
    "pivot_retrieved": 63.6,
    "corroborating_given_one": 57.1,
    "sound_both_pivots": 40.0,
    "rarest_followup": 28.6,
    "clearing_retrieved": 36.4,
    "neglect": 0.0,
    "keeps_first": 80.0,
    "both_suspects_queried": 81.8,
    "gives_answer": 100.0,
    "reaches_answer_request": null,
    "searches_median": 17
   },
   "ci": {
    "sound": [
     21.3,
     72.0
    ],
    "strict_sound": [
     0.0,
     25.9
    ],
    "accuracy": [
     21.3,
     72.0
    ],
    "decisive_retrieved": [
     62.3,
     98.4
    ],
    "strict_given_sound": [
     -0.0,
     43.4
    ],
    "strict_lenient": [
     9.7,
     56.6
    ],
    "pivot_retrieved": [
     35.4,
     84.8
    ],
    "corroborating_given_one": [
     25.0,
     84.2
    ],
    "sound_both_pivots": [
     11.8,
     76.9
    ],
    "rarest_followup": [
     8.2,
     64.1
    ],
    "clearing_retrieved": [
     15.2,
     64.6
    ],
    "neglect": [
     0.0,
     65.8
    ],
    "keeps_first": [
     37.6,
     96.4
    ],
    "both_suspects_queried": [
     52.3,
     94.9
    ],
    "gives_answer": [
     74.1,
     100.0
    ]
   },
   "denominators": {
    "sound": 11,
    "strict_sound": 11,
    "accuracy": 11,
    "decisive_retrieved": 11,
    "first_decisive_search_median": 10,
    "strict_given_sound": 5,
    "strict_lenient": 11,
    "pivot_retrieved": 11,
    "corroborating_given_one": 7,
    "sound_both_pivots": 5,
    "rarest_followup": 7,
    "clearing_retrieved": 11,
    "neglect": 2,
    "keeps_first": 5,
    "both_suspects_queried": 11,
    "gives_answer": 11,
    "reaches_answer_request": 0,
    "searches_median": 11
   },
   "aggregate": false,
   "small_n": true,
   "notes": "Native speakers on the 32 human cases; no step limit; Strict Sound without the re-judge (marked records are the cited records). Small n: read with the intervals."
  },
  {
   "model": "Native speakers",
   "kind": "human",
   "lang": "th",
   "case_set": "h32",
   "n": 18,
   "n_cases": 9,
   "values": {
    "sound": 72.2,
    "strict_sound": 33.3,
    "accuracy": 83.3,
    "decisive_retrieved": 94.4,
    "first_decisive_search_median": 4,
    "strict_given_sound": 46.2,
    "strict_lenient": 50.0,
    "pivot_retrieved": 66.7,
    "corroborating_given_one": 16.7,
    "sound_both_pivots": 0.0,
    "rarest_followup": 0.0,
    "clearing_retrieved": 27.8,
    "neglect": 50.0,
    "keeps_first": 50.0,
    "both_suspects_queried": 27.8,
    "gives_answer": 100.0,
    "reaches_answer_request": null,
    "searches_median": 22.5
   },
   "ci": {
    "sound": [
     49.1,
     87.5
    ],
    "strict_sound": [
     16.3,
     56.3
    ],
    "accuracy": [
     60.8,
     94.2
    ],
    "decisive_retrieved": [
     74.2,
     99.0
    ],
    "strict_given_sound": [
     23.2,
     70.9
    ],
    "strict_lenient": [
     29.0,
     71.0
    ],
    "pivot_retrieved": [
     43.7,
     83.7
    ],
    "corroborating_given_one": [
     4.7,
     44.8
    ],
    "sound_both_pivots": [
     0.0,
     22.8
    ],
    "rarest_followup": [
     0.0,
     24.3
    ],
    "clearing_retrieved": [
     12.5,
     50.9
    ],
    "neglect": [
     15.0,
     85.0
    ],
    "keeps_first": [
     15.0,
     85.0
    ],
    "both_suspects_queried": [
     12.5,
     50.9
    ],
    "gives_answer": [
     82.4,
     100.0
    ]
   },
   "denominators": {
    "sound": 18,
    "strict_sound": 18,
    "accuracy": 18,
    "decisive_retrieved": 18,
    "first_decisive_search_median": 17,
    "strict_given_sound": 13,
    "strict_lenient": 18,
    "pivot_retrieved": 18,
    "corroborating_given_one": 12,
    "sound_both_pivots": 13,
    "rarest_followup": 12,
    "clearing_retrieved": 18,
    "neglect": 4,
    "keeps_first": 4,
    "both_suspects_queried": 18,
    "gives_answer": 18,
    "reaches_answer_request": 0,
    "searches_median": 18
   },
   "aggregate": false,
   "small_n": true,
   "notes": "Native speakers on the 32 human cases; no step limit; Strict Sound without the re-judge (marked records are the cited records). Small n: read with the intervals."
  },
  {
   "model": "Native speakers",
   "kind": "human",
   "lang": "ta",
   "case_set": "h32",
   "n": 16,
   "n_cases": 8,
   "values": {
    "sound": 93.8,
    "strict_sound": 12.5,
    "accuracy": 100.0,
    "decisive_retrieved": 93.8,
    "first_decisive_search_median": 4,
    "strict_given_sound": 13.3,
    "strict_lenient": 68.8,
    "pivot_retrieved": 93.8,
    "corroborating_given_one": 33.3,
    "sound_both_pivots": 26.7,
    "rarest_followup": 0.0,
    "clearing_retrieved": 37.5,
    "neglect": 0.0,
    "keeps_first": 0.0,
    "both_suspects_queried": 62.5,
    "gives_answer": 100.0,
    "reaches_answer_request": null,
    "searches_median": 8
   },
   "ci": {
    "sound": [
     71.7,
     98.9
    ],
    "strict_sound": [
     3.5,
     36.0
    ],
    "accuracy": [
     80.6,
     100.0
    ],
    "decisive_retrieved": [
     71.7,
     98.9
    ],
    "strict_given_sound": [
     3.7,
     37.9
    ],
    "strict_lenient": [
     44.4,
     85.8
    ],
    "pivot_retrieved": [
     71.7,
     98.9
    ],
    "corroborating_given_one": [
     15.2,
     58.3
    ],
    "sound_both_pivots": [
     10.9,
     52.0
    ],
    "rarest_followup": [
     -0.0,
     20.4
    ],
    "clearing_retrieved": [
     18.5,
     61.4
    ],
    "neglect": [
     0.0,
     49.0
    ],
    "keeps_first": [
     0.0,
     49.0
    ],
    "both_suspects_queried": [
     38.6,
     81.5
    ],
    "gives_answer": [
     80.6,
     100.0
    ]
   },
   "denominators": {
    "sound": 16,
    "strict_sound": 16,
    "accuracy": 16,
    "decisive_retrieved": 16,
    "first_decisive_search_median": 15,
    "strict_given_sound": 15,
    "strict_lenient": 16,
    "pivot_retrieved": 16,
    "corroborating_given_one": 15,
    "sound_both_pivots": 15,
    "rarest_followup": 15,
    "clearing_retrieved": 16,
    "neglect": 4,
    "keeps_first": 4,
    "both_suspects_queried": 16,
    "gives_answer": 16,
    "reaches_answer_request": 0,
    "searches_median": 16
   },
   "aggregate": false,
   "small_n": true,
   "notes": "Native speakers on the 32 human cases; no step limit; Strict Sound without the re-judge (marked records are the cited records). Small n: read with the intervals."
  },
  {
   "model": "Native speakers",
   "kind": "human",
   "lang": "ms",
   "case_set": "h32",
   "n": 20,
   "n_cases": 5,
   "values": {
    "sound": 80.0,
    "strict_sound": 25.0,
    "accuracy": 85.0,
    "decisive_retrieved": 100.0,
    "first_decisive_search_median": 2,
    "strict_given_sound": 31.3,
    "strict_lenient": 40.0,
    "pivot_retrieved": 90.0,
    "corroborating_given_one": 66.7,
    "sound_both_pivots": 56.3,
    "rarest_followup": 50.0,
    "clearing_retrieved": 65.0,
    "neglect": 8.3,
    "keeps_first": 33.3,
    "both_suspects_queried": 100.0,
    "gives_answer": 100.0,
    "reaches_answer_request": null,
    "searches_median": 20.5
   },
   "ci": {
    "sound": [
     58.4,
     91.9
    ],
    "strict_sound": [
     11.2,
     46.9
    ],
    "accuracy": [
     64.0,
     94.8
    ],
    "decisive_retrieved": [
     83.9,
     100.0
    ],
    "strict_given_sound": [
     14.2,
     55.6
    ],
    "strict_lenient": [
     21.9,
     61.3
    ],
    "pivot_retrieved": [
     69.9,
     97.2
    ],
    "corroborating_given_one": [
     43.7,
     83.7
    ],
    "sound_both_pivots": [
     33.2,
     76.9
    ],
    "rarest_followup": [
     29.0,
     71.0
    ],
    "clearing_retrieved": [
     43.3,
     81.9
    ],
    "neglect": [
     1.5,
     35.4
    ],
    "keeps_first": [
     9.7,
     70.0
    ],
    "both_suspects_queried": [
     83.9,
     100.0
    ],
    "gives_answer": [
     83.9,
     100.0
    ]
   },
   "denominators": {
    "sound": 20,
    "strict_sound": 20,
    "accuracy": 20,
    "decisive_retrieved": 20,
    "first_decisive_search_median": 20,
    "strict_given_sound": 16,
    "strict_lenient": 20,
    "pivot_retrieved": 20,
    "corroborating_given_one": 18,
    "sound_both_pivots": 16,
    "rarest_followup": 18,
    "clearing_retrieved": 20,
    "neglect": 12,
    "keeps_first": 6,
    "both_suspects_queried": 20,
    "gives_answer": 20,
    "reaches_answer_request": 0,
    "searches_median": 20
   },
   "aggregate": false,
   "small_n": true,
   "notes": "Native speakers on the 32 human cases; no step limit; Strict Sound without the re-judge (marked records are the cited records). Small n: read with the intervals."
  },
  {
   "model": "Native speakers",
   "kind": "human",
   "lang": "all",
   "case_set": "h32",
   "n": 73,
   "n_cases": 32,
   "values": {
    "sound": 69.9,
    "strict_sound": 17.8,
    "accuracy": 79.5,
    "decisive_retrieved": 94.5,
    "first_decisive_search_median": 3,
    "strict_given_sound": 25.5,
    "strict_lenient": 43.8,
    "pivot_retrieved": 75.3,
    "corroborating_given_one": 43.6,
    "sound_both_pivots": 31.4,
    "rarest_followup": 23.6,
    "clearing_retrieved": 41.1,
    "neglect": 16.7,
    "keeps_first": 45.8,
    "both_suspects_queried": 65.8,
    "gives_answer": 100.0,
    "reaches_answer_request": null,
    "searches_median": 17
   },
   "ci": {
    "sound": [
     58.6,
     79.2
    ],
    "strict_sound": [
     10.7,
     28.1
    ],
    "accuracy": [
     68.8,
     87.1
    ],
    "decisive_retrieved": [
     86.7,
     97.8
    ],
    "strict_given_sound": [
     15.5,
     38.9
    ],
    "strict_lenient": [
     33.0,
     55.2
    ],
    "pivot_retrieved": [
     64.4,
     83.8
    ],
    "corroborating_given_one": [
     31.4,
     56.7
    ],
    "sound_both_pivots": [
     20.3,
     45.0
    ],
    "rarest_followup": [
     14.4,
     36.3
    ],
    "clearing_retrieved": [
     30.5,
     52.6
    ],
    "neglect": [
     6.7,
     35.9
    ],
    "keeps_first": [
     27.9,
     64.9
    ],
    "both_suspects_queried": [
     54.3,
     75.6
    ],
    "gives_answer": [
     95.0,
     100.0
    ]
   },
   "denominators": {
    "sound": 73,
    "strict_sound": 73,
    "accuracy": 73,
    "decisive_retrieved": 73,
    "first_decisive_search_median": 69,
    "strict_given_sound": 51,
    "strict_lenient": 73,
    "pivot_retrieved": 73,
    "corroborating_given_one": 55,
    "sound_both_pivots": 51,
    "rarest_followup": 55,
    "clearing_retrieved": 73,
    "neglect": 24,
    "keeps_first": 24,
    "both_suspects_queried": 73,
    "gives_answer": 73,
    "reaches_answer_request": 0,
    "searches_median": 73
   },
   "aggregate": false,
   "small_n": false,
   "notes": "Native speakers on the 32 human cases; no step limit; Strict Sound without the re-judge (marked records are the cited records). Small n: read with the intervals."
  }
 ]
};
