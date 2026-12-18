import { assignments } from "./assignments.js";

import {
  getHighPriorityAssignments,
  Assignment_by_coursename,
  getCompletedPercentage,
  searchAssignments,
} from "./assignmentUtils.js";

console.log("HighPriorityAssignments:");
console.log(getHighPriorityAssignments(assignments));

console.log("Assignment by coursename:");
console.log(Assignment_by_coursename(assignments, "Web Programming"));

console.log("CompletedPercentage:");
console.log(getCompletedPercentage(assignments));

console.log("searchAssignments:");
console.log(searchAssignments(assignments, "database"));
