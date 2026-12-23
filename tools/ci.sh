#!/bin/bash
# Checks types, runs the unit tests and builds the site, all at the same time. The Test workflow on GitHub runs exactly this.
logs=$(mktemp -d)
names=() pids=()
start() {
  names+=("$1")
  "${@:2}" >"$logs/$1.log" 2>&1 &
  pids+=($!)
}
start types npm run check
start tests npm test
start build npm run build
failed=0
for i in "${!pids[@]}"; do
  if wait "${pids[$i]}"; then
    echo "${names[$i]}: fine (${SECONDS} s)"
  else
    failed=1
    echo "::error::${names[$i]} failed"
    tail -n 80 "$logs/${names[$i]}.log"
  fi
done
exit $failed
