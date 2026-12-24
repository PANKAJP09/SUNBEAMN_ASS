
const mysql = require('mysql2/promise')
const dotenv = require("dotenv")
dotenv.config()


const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})


// USERS ------------

async function getAllUsers() {
    try {
        const [rows] = await db.execute("select * from users")
        return rows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function getUserById(userId) {
    try {
        const sql = "select * from users where user_id=?"
        const [rows] = await db.execute(sql, [userId])
        return rows[0] || null
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "select * from users where email=?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "insert into users (name, email, password, phone, designation, role) values(?,?,?,?,?,?)"
        const [result] = await db.execute(sql, [name, email, password, phone, designation, role])
        return result.insertId
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function updateUser(userId, name, phone, designation) {
    try {
        const sql = "update users set name=?, phone=?, designation=? where user_id=?"
        const [result] = await db.execute(sql, [name, phone, designation, userId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function updateUserStatus(userId, status) {
    try {
        const sql = "update users set status=? where user_id=?"
        const [result] = await db.execute(sql, [status, userId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function deleteUser(userId) {
    try {
        const sql = "delete from users where user_id=?"
        const [result] = await db.execute(sql, [userId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}


//  COURSE-----

async function getAllCourses() {
    try {
        const [rows] = await db.execute("select * from courses")
        return rows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function getCourseById(courseId) {
    try {
        const sql = "select * from courses where course_id=?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function createCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "insert into courses (course_id, course_name, description, start_date, end_date, total_planned_hours) values(?,?,?,?,?,?)"
        const [result] = await db.execute(sql, [courseId, courseName, description, startDate, endDate, totalPlannedHours])
        return result.affectedRows === 1 ? courseId : null
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function updateCourses(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "update courses set course_name=?, description=?, start_date=?, end_date=?, total_planned_hours=? where course_id=?"
        const [result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours, courseId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function updateCourseStatus(courseId, status) {
    try {
        const sql = "update courses set status=? where course_id=?"
        const [result] = await db.execute(sql, [status, courseId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function deleteCourse(courseId) {
    try {
        const sql = "delete from courses where course_id=?"
        const [result] = await db.execute(sql, [courseId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}


// MODULES ---

async function getAllModules() {
    try {
        const [rows] = await db.execute("select * from modules")
        return rows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function getModuleById(moduleId) {
    try {
        const sql = "select * from modules where module_id=?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function getModulesByCourse(courseId) {
    try {
        const sql = "select * from modules where course_id=?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function createModule(moduleId, courseId, moduleName, description, plannedHours) {
    try {
        const sql = "insert into modules (module_id, course_id, module_name, description, planned_hours) values(?,?,?,?,?)"
        const [result] = await db.execute(sql, [moduleId, courseId, moduleName, description, plannedHours])
        return result.affectedRows === 1 ? moduleId : null
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = "update modules set module_name=?, description=?, planned_hours=? where module_id=?"
        const [result] = await db.execute(sql, [moduleName, description, plannedHours, moduleId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "update modules set status=? where module_id=?"
        const [result] = await db.execute(sql, [status, moduleId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}

async function deleteModule(moduleId) {
    try {
        const sql = "delete from modules where module_id=?"
        const [result] = await db.execute(sql, [moduleId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error: ", err)
    }
}


// MAIN FUNCTION ----------------

async function main() {
    try {

        // USERS

        // console.log(await getAllUsers())
        // console.log(await getUserById(1))
        // console.log(await getUserByEmail("admin@gmail.com"))

        // console.log("Created user ID:", await createUser('Neha', 'neha@gmail.com', 'neha123', '1234555555', 'Lecturer', 'staff'))

        // console.log("Updated rows:", await updateUser(2, "Nilesh", "12221234", "Professor"))
        // console.log("Status rows:", await updateUserStatus(2, "inactive"))
        // console.log("Deleted rows:", await deleteUser(3))


        // COURSES

        // console.log(await getAllCourses())
        // console.log(await getCourseById(1))

        // console.log("Created course ID:", await createCourse(3, 'Python', 'Python Programming', '2027-01-10', '2027-02-02', 30))

        // console.log("Updated rows:", await updateCourses(1, "Java Updated", "Core and Advanced Java", "2026-01-01", "2026-06-30", 130))

        // console.log("Status rows:", await updateCourseStatus(1, "active"))
        // console.log("Deleted rows:", await deleteCourse(3))


        // MODULES

        console.log("All modules:", await getAllModules())

        console.log("Module 1:", await getModuleById(1))

        console.log("Modules of course 1:", await getModulesByCourse(1))

        // Use a module ID that does not already exist
        console.log("Created ID:", await createModule(10, 1, "Collections", "List, Set, Map", 12))

        console.log("Updated rows:", await updateModule(10, "Collections Framework", "List, Set, Map, Queue", 14))

        console.log("Status rows:", await updateModuleStatus(10, "in_progress"))

        console.log("Module 10:", await getModuleById(10))

        console.log("Deleted rows:", await deleteModule(10))

    }
    finally {
        await db.end()
    }
}

main()