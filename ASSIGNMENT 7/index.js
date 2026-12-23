const db = require("./db");
const users = require("./users");
const courses = require("./courses");
const modules = require("./modules");

async function main() {
  try {
    const allUsers = await users.getAllUsers();
    console.log("Users:", allUsers);

    const allCourses = await courses.getAllCourses();
    console.log("Courses:", allCourses);

    const allModules = await modules.getAllModules();
    console.log("Modules:", allModules);
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    await db.end();
  }
}

main();
