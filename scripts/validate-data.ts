/**
 * Data integrity validator. Run with: npx tsx scripts/validate-data.ts
 * Checks ID uniqueness, ability→milestone links, activity→milestone links,
 * and reports counts including review-pending activities.
 */

import { ALL_MILESTONES, AGE_GROUPS, activities_all } from "../src/data/index";

let errors = 0;

function fail(msg: string) {
  console.error(`  ✗ ${msg}`);
  errors++;
}

console.log("Validating milestone & activity data...\n");

// 1. No duplicate milestone IDs
const milestoneIds = new Set<string>();
for (const m of ALL_MILESTONES) {
  if (milestoneIds.has(m.id)) fail(`Duplicate milestone id: ${m.id}`);
  milestoneIds.add(m.id);
}

// 2. No duplicate ability IDs across all milestones
const abilityIds = new Set<string>();
for (const m of ALL_MILESTONES) {
  for (const ab of m.abilities) {
    if (abilityIds.has(ab.id)) fail(`Duplicate ability id: ${ab.id}`);
    abilityIds.add(ab.id);

    // 3. Ability milestoneId back-reference matches parent
    if (ab.milestoneId !== m.id) {
      fail(
        `Ability ${ab.id} has milestoneId "${ab.milestoneId}" but is nested in "${m.id}"`
      );
    }

    // 4. Ability ageGroupId matches parent milestone
    if (ab.ageGroupId !== m.ageGroupId) {
      fail(
        `Ability ${ab.id} ageGroupId "${ab.ageGroupId}" doesn't match milestone "${m.ageGroupId}"`
      );
    }
  }
}

// 5. All milestone ageGroupIds are valid
const validAgeGroupIds = new Set(AGE_GROUPS.map((ag) => ag.id));
for (const m of ALL_MILESTONES) {
  if (!validAgeGroupIds.has(m.ageGroupId)) {
    fail(`Milestone ${m.id} has invalid ageGroupId: ${m.ageGroupId}`);
  }
}

// 6. Activities: linkedMilestoneIds resolve
const activityIds = new Set<string>();
let pendingCount = 0;
for (const act of activities_all) {
  if (activityIds.has(act.id)) fail(`Duplicate activity id: ${act.id}`);
  activityIds.add(act.id);

  if (act.isReviewPending) pendingCount++;

  for (const mid of act.linkedMilestoneIds) {
    if (!milestoneIds.has(mid)) {
      fail(`Activity ${act.id} references unknown milestoneId: ${mid}`);
    }
  }
  for (const aid of act.linkedAbilityIds) {
    if (!abilityIds.has(aid)) {
      fail(`Activity ${act.id} references unknown abilityId: ${aid}`);
    }
  }
  for (const agId of act.ageGroupIds) {
    if (!validAgeGroupIds.has(agId)) {
      fail(`Activity ${act.id} has invalid ageGroupId: ${agId}`);
    }
  }

  // 7. inspiredBy URL sanity (if present, must look like a URL)
  if (act.inspiredBy?.url && !/^https?:\/\//.test(act.inspiredBy.url)) {
    fail(`Activity ${act.id} inspiredBy.url is not a URL: ${act.inspiredBy.url}`);
  }
}

// Summary
const liveActivities = activities_all.length - pendingCount;
console.log(`  Milestones:        ${ALL_MILESTONES.length}`);
console.log(`  Abilities:         ${abilityIds.size}`);
console.log(`  Activities (live): ${liveActivities}`);
console.log(`  Activities pending review: ${pendingCount}`);
console.log(`  Activities total:  ${activities_all.length}`);
console.log(`  Age groups:        ${AGE_GROUPS.length}\n`);

if (errors === 0) {
  console.log("✓ All data valid!\n");
  process.exit(0);
} else {
  console.log(`\n${errors} error(s) found. Fix before continuing.\n`);
  process.exit(1);
}
