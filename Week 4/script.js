
document.addEventListener("DOMContentLoaded", () => {
    const screens = document.querySelectorAll(".screen");
    const returnHome = document.querySelector("#returnHome");
    const returnHomeRegister = document.querySelector("#returnHomeRegister");

    const show = (id) => {
        screens.forEach((screen) => {
            screen.classList.toggle("hidden", screen.id !== id);
        });
    };

    const getUsers = () => {
        const raw = localStorage.getItem("users");
        return JSON.parse(raw) ?? [];
    };

    const welcomeText = document.querySelector("#welcomeText");

    if (screens.length > 0) {
        const activeUser = JSON.parse(sessionStorage.getItem("currentUser"));

        if (activeUser) {
            if (welcomeText) {
                welcomeText.textContent = `Welcome, ${activeUser.name}!`;
            }
            show("welcome");
        } else {
            setTimeout(() => show("welcome"), 2000);
        }
    }

    // Switch between screens using links and menu buttons
    document.addEventListener("click", (event) => {
        const id = event.target.id;

        if (id === "menulogin") {
            event.preventDefault();

            if (returnHome) {
                returnHome.classList.remove("hidden");
            }

            show("login");
        }

        if (id === "toLogin") {
            event.preventDefault();
            show("login");
        }

        if (id === "toRegister" || id === "menuregister") {
            event.preventDefault();

            if (returnHome) {
                returnHome.classList.add("hidden");
            }

            show("register");
        }

        if (id === "returnHome" || id === "returnHomeRegister") {
            event.preventDefault();

            if (returnHome) {
                returnHome.classList.add("hidden");
            }

            show("welcome");
        }
    });

    // Registration
    const regForm = document.querySelector("#regForm");
    const regMsg = document.querySelector("#regMsg");

    if (regForm && regMsg) {
        regForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const form = regForm.elements;
            regMsg.textContent = "";

            try {
                if (form.password.value.length < 8) {
                    throw new Error("Password must be at least 8 characters");
                }

                if (form.password.value !== form.confirm.value) {
                    throw new Error("Passwords do not match");
                }

                const email = form.email.value.trim().toLowerCase();

                if (getUsers().some((user) => user.email === email)) {
                    throw new Error("Email already used");
                }

                const users = [
                    ...getUsers(),
                    {
                        name: form.name.value.trim(),
                        email,
                        password: form.password.value
                    }
                ];

                localStorage.setItem("users", JSON.stringify(users));
                regForm.reset();
                show("login");

            } catch (error) {
                regMsg.textContent = error.message;
            }
        });
    }

    // Login
    const logForm = document.querySelector("#logForm");
    const logMsg = document.querySelector("#logMsg");

    if (logForm && logMsg) {
        logForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const form = logForm.elements;
            logMsg.textContent = "";

            const email = form.email.value.trim().toLowerCase();
            const user = getUsers().find((savedUser) => savedUser.email === email);

            if (user?.password === form.password.value) {
                sessionStorage.setItem("currentUser", JSON.stringify(user));

                if (welcomeText) {
                    welcomeText.textContent = `Welcome, ${user.name}!`;
                }

                if (returnHome) {
                    returnHome.classList.add("hidden");
                }

                logForm.reset();
                show("welcome");

            } else {
                logMsg.textContent = "Wrong email or password";
            }
        });
    }

    // Light and dark mode
    const root = document.documentElement;
    const toggle = document.querySelector("#themeToggle");

    const setTheme = (name) => {
        const dark = name === "dark";

        root.dataset.theme = name;

        if (toggle) {
            toggle.textContent = dark ? "Light" : "Dark";
        }

        localStorage.setItem("theme", name);
    };

    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const savedTheme = localStorage.getItem("theme");

    setTheme(savedTheme ?? (systemDark ? "dark" : "light"));

    if (toggle) {
        toggle.addEventListener("click", () => {
            const dark = root.dataset.theme === "dark";
            setTheme(dark ? "light" : "dark");
        });
    }
});
