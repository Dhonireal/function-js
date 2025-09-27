let tasks = [];

function addTask(task) {
    tasks.push(task);
}

function showTasks() {
    console.log("Your Tasks:");
    showTasks.forEach((t, i ) => console.log(`${ i + 1}. ${t}`));
}

function removeTask(index) {
    tasks.splice(index - 1, 1);
}

addTask("javascript");