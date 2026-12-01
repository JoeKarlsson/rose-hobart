#!/bin/sh
# Fails on excuse comments ("for now", "placeholder", a TODO with no issue, ...).
# Finish the code instead, or open an issue and write TODO(#N) next to it.
set -u
files=$(git ls-files src tools e2e '*.mjs' '*.ts' .github | grep -E '\.(ts|mjs|js|astro|css|yml)$')
[ -n "$files" ] || { echo 'No files to check: run from a git checkout.' >&2; exit 1; }
comment='(//|/\*|^\s*\*|^\s*#|<!--)'
phrases='\bfor now\b|\btemporar(y|ily)\b|\bplaceholder\b|\bstopgap\b|\bquick (fix|hack)\b|\bhacky?\b|\bkludge\b|\bband-aid\b|\bgood enough\b|\bwill (fix|enhance|implement|handle|clean up)\b.*\blater\b|\bnot (yet )?implemented\b'
tracked='TODO\(#[0-9]+\)|github\.com/[^ ]+/issues/[0-9]+'

hits=$(grep -n -i -E "$comment.*($phrases)" $files; grep -n -E "$comment.*\b(TODO|FIXME|XXX)\b" $files)
hits=$(printf '%s\n' "$hits" | grep -v -E "$tracked" | grep -v '^$')
if [ -n "$hits" ]; then
	echo 'Excuse comments: finish the code, or open an issue and write TODO(#N).'
	printf '%s\n' "$hits"
	exit 1
fi
