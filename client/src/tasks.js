
const tasks = [
  { id: 1, assignedTo: 101, status: "completed", estimatedHours: 5 },
  { id: 2, assignedTo: 101, status: "pending", estimatedHours: 3 },
  { id: 3, assignedTo: 102, status: "completed", estimatedHours: 8 },
  { id: 4, assignedTo: 101, status: "completed", estimatedHours: 2 }
];

function summarizeTasksByUser(tasks) {
  const finalResult = new Map();
   if(tasks.length <= 0){
    throw new Error()
   }
  tasks.forEach(task => {
    if(task,estimatedHours <= 0){
      throw new Error()
    }
    let currentResult = finalResult.get(task.assignedTo);

    if (!currentResult) {
      currentResult = {
        assignedTo: task.assignedTo,
        completedTasks: 0,
        pendingTasks: 0,
        totalEstimatedHours: 0,
        totalTasks: 0
      };
    }

    if (task.status === "completed") {
      currentResult.completedTasks++;
    } else if (task.status === "pending") {
      currentResult.pendingTasks++;
    }

    currentResult.totalEstimatedHours += task.estimatedHours;

    currentResult.totalTasks++;

    finalResult.set(task.assignedTo, currentResult);
  });

  return finalResult;
}

console.log(summarizeTasksByUser(tasks));
