require("dotenv").config();
const mongoose = require("mongoose");
const Department = require("./src/models/department.model");
const Employee = require("./src/models/employee.model");
const Task = require("./src/models/task.model");

const demoEmployee = {
  name: "Demo Employee",
  email: "demo.employee@teamsync.local",
  password: "12345678",
  role: "employee",
  department: "developer",
  status: "active",
};
const departmentName = "Demo Department";
const taskTitle = "Demo Task: Review onboarding checklist";

async function seedDemoData() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    let employee = await Employee.findOne({ email: demoEmployee.email });
    if (!employee) employee = await Employee.create(demoEmployee);

    let department = await Department.findOne({ name: departmentName });
    if (!department) {
      department = await Department.create({
        name: departmentName,
        description: "Sample department created for trying TeamSync.",
        manager: employee._id,
        employees: [employee._id],
      });
    } else {
      await Department.updateOne(
        { _id: department._id },
        {
          $addToSet: { employees: employee._id },
          $set: { manager: department.manager || employee._id },
        },
      );
    }

    let task = await Task.findOne({ title: taskTitle, assignedTo: employee._id });
    if (!task) {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 7);
      task = await Task.create({
        title: taskTitle,
        description: "A sample task assigned to the demo employee.",
        priority: "medium",
        status: "todo",
        assignedTo: employee._id,
        createdBy: employee._id,
        dueDate,
      });
    }

    console.log("Demo data is ready:");
    console.log(`- Employee: ${employee.name} (${employee.email})`);
    console.log(`- Department: ${departmentName}`);
    console.log(`- Task: ${task.title}`);
  } catch (error) {
    console.error("Could not create demo data:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDemoData();
