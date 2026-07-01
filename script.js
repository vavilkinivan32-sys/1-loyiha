document.addEventListener("DOMContentLoaded", () => {
    // Authentication holatini tekshirish va navbani yangilash
    const loginBtn = document.getElementById("loginBtn");
    const profileContainer = document.getElementById("profileContainer");
    const usernameDisplay = document.getElementById("usernameDisplay");
    const logoutBtn = document.getElementById("logoutBtn");
    const username = localStorage.getItem("username");

    if (username) {
        // Foydalanuvchi kirgan
        loginBtn.style.display = "none";
        profileContainer.style.display = "flex";
        usernameDisplay.textContent = username;

        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("username");
            localStorage.removeItem("password");
            location.reload();
        });
    } else {
        // Foydalanuvchi kirmagani
        loginBtn.style.display = "block";
        profileContainer.style.display = "none";
    }

    renderAdminLink();

    // O'quvchilar kartalarini yuklash
    const studentsRow = document.getElementById("students-row");
    const isLoggedIn = Boolean(username);

    if (studentsRow) {
        getAllStudents().forEach(student => {
            let col3 = document.createElement("div");
            col3.classList.add("col");
            const targetUrl = isLoggedIn
                ? `singlePage.html?id=${student.id}`
                : `singIn.html?redirect=${encodeURIComponent(`singlePage.html?id=${student.id}`)}`;
            
            col3.innerHTML = `
                <a style="text-decoration: none; color: inherit;" href="${targetUrl}">
                    <div class="card h-100 shadow-sm">
                        <div class="row g-0">
                            <div class="col-md-4 d-flex align-items-center">
                                <img src="${student.rasm}" class="img-fluid rounded-start ms-2" alt="O'quvchi rasmi">
                            </div>
                            <div class="col-md-8">
                                <div class="card-body">
                                    <p class="card-text text-muted mb-1">${student.kurs}</p>
                                    <h5 class="card-title">${student.fio}</h5>
                                    <p class="card-text text-secondary small">${student.group}</p>
                                    <p class="card-text text-primary fw-bold mb-0">O'quvchi haqida -></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </a>
            `;
            studentsRow.append(col3);
        });
    }
});