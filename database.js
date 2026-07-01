const Students = [
    // === Prompt Engineering ===
    {
        id: 1,
        fio: "OLIMOV SHOXRUZ",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-12/thumbs/1765343257_1765343197165.png" 
    },
    {
        id: 2,
        fio: "YUNUSOV JAHONGIR",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-05/medium/1747379425_photo_26_2025-05-16_11-58-16.jpg"
    },
    {
        id: 3,
        fio: "SHOKIROV SHOHRUX",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-05/medium/1747379661_photo_44_2025-05-16_11-58-16.jpg"
    },
    {
        id: 4,
        fio: "XAMROYEV BEHRUZ",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-05/medium/1747379551_photo_42_2025-05-16_11-58-16.jpg"
    },
    {
        id: 5,
        fio: "HALIMOV MUHAMMADALI",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-05/medium/1747379175_photo_20_2025-05-16_11-58-16.jpg"
    },

    // Kompyuter savodxonligi 
    {
        id: 6,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_3_2026-05-07_17-17-58.webp",
    },
    {
        id: 7,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_14_2026-05-07_17-11-32.webp",
    },
    {
        id: 8,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_23_2026-05-07_17-11-32.webp",
    },
    {
        id: 9,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_32_2026-05-07_17-11-32.webp",
    },
    {
        id: 10,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_29_2026-05-07_17-11-32.webp",
    },

    // === Keyingi guruh/kurs uchun (IDlar: 11, 12, 13...) ===
    {
        id: 11,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://via.placeholder.com/150",
    },
    {
        id: 12,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://via.placeholder.com/150",
    },
    {
        id: 13,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://via.placeholder.com/150",
    },
    {
        id: 14,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://via.placeholder.com/150",
    },
    {
        id: 15,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://via.placeholder.com/150",
    }
];

Users = [
    {
        id: 1,
        username: "ustoz",
        password: "ustoz123",
        role: "ustoz"
    },
    {
        id: 2,
        username: "gulbahor",
        password: "guli123",
        role: "student"
    }
];

function getSavedUsers() {
    const saved = localStorage.getItem("savedUsers");
    if (!saved) return [];
    try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.warn("Saved users parse error:", error);
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem("savedUsers", JSON.stringify(users));
}

function getAllUsers() {
    const saved = getSavedUsers();
    const savedByUsername = saved.reduce((map, user) => {
        if (user && user.username) {
            map[user.username] = user;
        }
        return map;
    }, {});

    const merged = Users.map(user => savedByUsername[user.username] || user);
    const newSaved = saved.filter(user => !Users.some(base => base.username === user.username));
    return [...merged, ...newSaved];
}

function getUserByUsername(username) {
    return getAllUsers().find(user => user.username === username) || null;
}

function getDeletedStudentIds() {
    const deleted = localStorage.getItem("deletedStudentIds");
    if (!deleted) return [];
    try {
        const parsed = JSON.parse(deleted);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.warn("Deleted students parse error:", error);
        return [];
    }
}

function saveDeletedStudentIds(ids) {
    localStorage.setItem("deletedStudentIds", JSON.stringify(ids));
}

function getSavedStudents() {
    const saved = localStorage.getItem("savedStudents");
    if (!saved) return [];
    try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.warn("Saved students parse error:", error);
        return [];
    }
}

function saveStudents(students) {
    localStorage.setItem("savedStudents", JSON.stringify(students));
}

function getAllStudents() {
    const deletedIds = new Set(getDeletedStudentIds());
    const saved = getSavedStudents();
    const savedById = saved.reduce((map, student) => {
        if (student && student.id != null) {
            map[student.id] = student;
        }
        return map;
    }, {});

    const merged = Students
        .filter(student => !deletedIds.has(student.id))
        .map(student => savedById[student.id] || student);

    const newSaved = saved.filter(student => !Students.some(base => base.id === student.id));
    return [...merged, ...newSaved];
}

function getStudentById(id) {
    const deletedIds = getDeletedStudentIds();
    if (deletedIds.includes(id)) return null;
    return getAllStudents().find(student => student.id === id) || null;
}

function deleteStudentById(id) {
    const deletedIds = getDeletedStudentIds();
    const saved = getSavedStudents().filter(student => student.id !== id);
    saveStudents(saved);

    if (Students.some(student => student.id === id)) {
        if (!deletedIds.includes(id)) {
            deletedIds.push(id);
            saveDeletedStudentIds(deletedIds);
        }
    }
}

function getCurrentUser() {
    const username = localStorage.getItem("username");
    const password = localStorage.getItem("password");
    if (!username || !password) return null;
    return Users.find(user => user.username === username && user.password === password) || null;
}

function getNextStudentId() {
    const all = getAllStudents();
    return all.reduce((maxId, student) => Math.max(maxId, student.id || 0), 0) + 1;
}

function renderAdminLink() {
    const adminItem = document.getElementById("adminNavItem");
    const user = getCurrentUser();
    if (!adminItem) return;
    adminItem.style.display = user && user.role === "ustoz" ? "block" : "none";
}
