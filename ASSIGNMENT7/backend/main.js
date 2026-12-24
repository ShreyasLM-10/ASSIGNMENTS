
const db = require('./db');

async function getAllUsers() {
    try {
        const [rows] = await db.execute('SELECT * FROM users');
        return rows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function getUserById(userId) {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE userId = ?', [userId]
        );
        return rows[0] || null;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function getUserByEmail(email) {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE email = ?', [email]
        );
        return rows[0] || null;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`;

        const [result] = await db.execute(sql, [
            name, email, password, phone, designation, role
        ]);

        return result.insertId;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function updateUser(userId, name, phone, designation) {
    try {
        const sql = `UPDATE users
        SET name = ?, phone = ?, designation = ?
        WHERE userId = ?`;

        const [result] = await db.execute(sql, [
            name, phone, designation, userId
        ]);

        return result.affectedRows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function updateUserStatus(userId, status) {
    try {
        const [result] = await db.execute(
            'UPDATE users SET status = ? WHERE userId = ?',
            [status, userId]
        );

        return result.affectedRows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function deleteUser(userId) {
    try {
        const [result] = await db.execute(
            'DELETE FROM users WHERE userId = ?', [userId]
        );

        return result.affectedRows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function getAllCourses() {
    try {
        const [rows] = await db.execute('SELECT * FROM courses');
        return rows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function getCourseById(courseId) {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM courses WHERE courseId = ?', [courseId]
        );
        return rows[0] || null;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `INSERT INTO courses
        (courseName, description, startDate, endDate, totalPlannedHours)
        VALUES (?, ?, ?, ?, ?)`;

        const [result] = await db.execute(sql, [
            courseName, description, startDate, endDate, totalPlannedHours
        ]);

        return result.insertId;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `UPDATE courses
        SET courseName = ?, description = ?, startDate = ?,
        endDate = ?, totalPlannedHours = ?
        WHERE courseId = ?`;

        const [result] = await db.execute(sql, [
            courseName, description, startDate,
            endDate, totalPlannedHours, courseId
        ]);

        return result.affectedRows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function updateCourseStatus(courseId, status) {
    try {
        const [result] = await db.execute(
            'UPDATE courses SET status = ? WHERE courseId = ?',
            [status, courseId]
        );

        return result.affectedRows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function deleteCourse(courseId) {
    try {
        const [result] = await db.execute(
            'DELETE FROM courses WHERE courseId = ?', [courseId]
        );

        return result.affectedRows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function getCoursesByStatus(status) {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM courses WHERE status = ?', [status]
        );

        return rows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function getAllModules() {
    try {
        const [rows] = await db.execute('SELECT * FROM modules');
        return rows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function getModuleById(moduleId) {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM modules WHERE moduleId = ?', [moduleId]
        );
        return rows[0] || null;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function getModulesByCourse(courseId) {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM modules WHERE courseId = ?', [courseId]
        );
        return rows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `INSERT INTO modules
        (courseId, moduleName, description, plannedHours)
        VALUES (?, ?, ?, ?)`;

        const [result] = await db.execute(sql, [
            courseId, moduleName, description, plannedHours
        ]);

        return result.insertId;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = `UPDATE modules
        SET moduleName = ?, description = ?, plannedHours = ?
        WHERE moduleId = ?`;

        const [result] = await db.execute(sql, [
            moduleName, description, plannedHours, moduleId
        ]);

        return result.affectedRows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function updateModuleStatus(moduleId, status) {
    try {
        const [result] = await db.execute(
            'UPDATE modules SET status = ? WHERE moduleId = ?',
            [status, moduleId]
        );

        return result.affectedRows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

async function deleteModule(moduleId) {
    try {
        const [result] = await db.execute(
            'DELETE FROM modules WHERE moduleId = ?', [moduleId]
        );

        return result.affectedRows;
    } catch (err) {
        console.log("Error:", err.message);
        throw err;
    }
}

module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser,
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus,
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};

async function main() {
    try {
        const [result] = await db.execute('SELECT 1 AS connection_test');

        console.log("MySQL Connected Successfully!");
        console.log(result);

        console.log("All Users:", await getAllUsers());
        console.log("All Courses:", await getAllCourses());
        console.log("All Modules:", await getAllModules());

    } catch (err) {
        console.log("Database Connection Error:", err.message);
    } finally {
        await db.end();
    }
}

if (require.main === module) {
    main();
}
