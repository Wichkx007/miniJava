//Return assignment with High priority.
export function getHighPriorityAssignments(assignments) {
  return assignments.filter((assignment) => assignment.priority === "High");
}

// Return assignments belonging to a specified course.
export function Assignment_by_coursename(assignments, course) {
  return assignments.filter((assignment) => assignment.course === course);
}

// Calculate the percentage of completed assignments.
export function getCompletedPercentage(assignments) {
  const completed = assignments.filter((assignment) => assignment.status === "Completed").length;
  return (completed / assignments.length) * 100;
}

// Search assignment titles without case sensitivity.
export function searchAssignments(assignments, keyword) {
  return assignments.filter((assignment) =>
    assignment.title.toLowerCase().includes(keyword.toLowerCase())
  );
}
