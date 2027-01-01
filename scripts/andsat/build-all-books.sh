#!/bin/sh
# Rebuilds every ADSAT book in the right order. Add "pdf" to make the PDFs too (about 3 minutes).
set -e
cd "$(dirname "$0")/../.."
for s in build-rw build-words build-vocab-book deepen build-workbook build-teacher-book en-lines figures build-books; do echo "== $s"; node scripts/andsat/$s.js; done
node scripts/andsat/build-long.js # stops if a live timed module would change
if [ "$1" = pdf ]; then node scripts/andsat/build-books-pdf.js np tv rw math x bt bm gv; node scripts/andsat/build-books.js; fi
