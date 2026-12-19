# Fastest Nested JSON Flattener to Dotted CSV

Node program (`main.ts` loading `main.mjs`) that reads the JSON array of
objects in `/input/<id>.in`, flattens nested plain objects into dotted
column names, keeps arrays as compact JSON text, sorts columns with
JavaScript's default string order, and writes CSV with LF line ends to
`/output/<id>.out`. Null and missing fields are empty cells; fields are
quoted only when they contain a comma, quote, LF or CR.

Built for the make.fun bounty
`u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce`.

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/ferly7/makefun-json-flattener-20261219/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/ferly7/makefun-json-flattener-20261219/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
