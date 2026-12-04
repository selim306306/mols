#!/usr/bin/env bash
# Usage: OWNER_EMAIL_MOLS=owner@gmail.com OWNER_EMAIL_ALAMIN=owner@gmail.com ./scripts/make-rules.sh > firestore.deploy.rules
set -e
cd "$(dirname "$0")/.."
: "${OWNER_EMAIL_MOLS:?set OWNER_EMAIL_MOLS}"; : "${OWNER_EMAIL_ALAMIN:?set OWNER_EMAIL_ALAMIN}"
sed -e "s/__OWNER_EMAIL_MOLS__/${OWNER_EMAIL_MOLS}/" -e "s/__OWNER_EMAIL_ALAMIN__/${OWNER_EMAIL_ALAMIN}/" firestore.rules
