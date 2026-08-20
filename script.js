/* ==========================================
   DEFAULT EVENTS
========================================== */

const defaultEvents = [

    {
        id: 1,
        name: "Tech Symposium 2026",
        date: "2026-09-10",
        time: "10:00",
        category: "technical",
        venue: "Seminar Hall",
        seats: 100,
        description:
            "Technical paper presentation, project expo and innovation showcase."
    },

    {
        id: 2,
        name: "Cultural Fest 2026",
        date: "2026-09-15",
        time: "09:30",
        category: "cultural",
        venue: "College Auditorium",
        seats: 200,
        description:
            "Music, dance, drama and exciting cultural performances."
    },

    {
        id: 3,
        name: "Code Challenge",
        date: "2026-09-20",
        time: "11:00",
        category: "technical",
        venue: "Computer Lab",
        seats: 50,
        description:
            "Competitive programming event for students."
    },

    {
        id: 4,
        name: "Annual Sports Day",
        date: "2026-09-25",
        time: "08:00",
        category: "sports",
        venue: "College Ground",
        seats: 150,
        description:
            "Annual athletic and sports competitions."
    }

];


/* ==========================================
   LOCAL STORAGE
========================================== */

function getEvents() {

    const data =
        localStorage.getItem("collegeEvents");

    if (!data) {

        localStorage.setItem(
            "collegeEvents",
            JSON.stringify(defaultEvents)
        );

        return defaultEvents;
    }

    return JSON.parse(data);
}


function saveEvents(events) {

    localStorage.setItem(
        "collegeEvents",
        JSON.stringify(events)
    );
}


function getRegistrations() {

    return JSON.parse(
        localStorage.getItem("registrations")
        || "[]"
    );
}


function saveRegistrations(registrations) {

    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    );
}


/* ==========================================
   MOBILE MENU
========================================== */

function toggleMenu() {

    const menu =
        document.getElementById("navMenu");

    if (menu) {

        menu.classList.toggle("show");

    }
}


/* ==========================================
   FORMAT CATEGORY
========================================== */

function formatCategory(category) {

    if (!category) {
        return "";
    }

    return category.charAt(0).toUpperCase()
        + category.slice(1);

}


/* ==========================================
   EVENT REGISTRATION COUNT
========================================== */

function getEventRegistrationCount(id) {

    const registrations =
        getRegistrations();

    return registrations.filter(
        registration =>
            Number(registration.eventId) ===
            Number(id)
    ).length;
}


/* ==========================================
   DISPLAY EVENTS
========================================== */

function displayEvents() {

    const container =
        document.getElementById(
            "eventContainer"
        );

    if (!container) {
        return;
    }


    let events = getEvents();


    const searchInput =
        document.getElementById(
            "eventSearch"
        );

    const filterSelect =
        document.getElementById(
            "eventFilter"
        );


    const search =
        searchInput
            ? searchInput.value.toLowerCase()
            : "";


    const category =
        filterSelect
            ? filterSelect.value
            : "all";


    events = events.filter(event => {

        const matchesSearch =
            event.name
                .toLowerCase()
                .includes(search);


        const matchesCategory =
            category === "all"
            ||
            event.category === category;


        return (
            matchesSearch &&
            matchesCategory
        );

    });


    container.innerHTML = "";


    if (events.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <h2>No events found</h2>
                <p>
                    Try another search.
                </p>
            </div>
        `;

        return;
    }


    events.forEach(event => {

        const registered =
            getEventRegistrationCount(
                event.id
            );


        const available =
            Math.max(
                event.seats - registered,
                0
            );


        const card =
            document.createElement("article");

        card.className =
            "event-card";


        card.innerHTML = `

            <span class="event-category">
                ${formatCategory(event.category)}
            </span>

            <h2>
                ${escapeHTML(event.name)}
            </h2>

            <p class="event-info">
                📅 ${event.date}
            </p>

            <p class="event-info">
                ⏰ ${event.time}
            </p>

            <p class="event-info">
                📍 ${escapeHTML(event.venue)}
            </p>

            <p class="event-description">
                ${escapeHTML(event.description)}
            </p>

            <p class="seat-status">
                ${available} seats available
            </p>

            <a
                href="registration.html?event=${event.id}"
                class="btn">

                Register Now

            </a>
        `;


        container.appendChild(card);

    });

}


/* ==========================================
   LOAD REGISTRATION EVENT SELECT
========================================== */

function loadEventSelect() {

    const select =
        document.getElementById(
            "eventSelect"
        );

    if (!select) {
        return;
    }


    const events =
        getEvents();


    select.innerHTML = `
        <option value="">
            Select an Event
        </option>
    `;


    events.forEach(event => {

        const registered =
            getEventRegistrationCount(
                event.id
            );


        const available =
            Math.max(
                event.seats - registered,
                0
            );


        const option =
            document.createElement("option");


        option.value =
            event.id;


        option.textContent =
            `${event.name} — ${available} seats left`;


        if (available === 0) {

            option.disabled = true;

        }


        select.appendChild(option);

    });


    const params =
        new URLSearchParams(
            window.location.search
        );


    const eventId =
        params.get("event");


    if (eventId) {

        select.value =
            eventId;

        showSelectedEvent();

    }

}


/* ==========================================
   SELECTED EVENT INFORMATION
========================================== */

function showSelectedEvent() {

    const select =
        document.getElementById(
            "eventSelect"
        );

    const info =
        document.getElementById(
            "selectedEventInfo"
        );


    if (!select || !info) {
        return;
    }


    const eventId =
        select.value;


    if (!eventId) {

        info.classList.remove("show");

        info.innerHTML = "";

        return;

    }


    const event =
        getEvents().find(
            e =>
                Number(e.id) ===
                Number(eventId)
        );


    if (!event) {
        return;
    }


    const registered =
        getEventRegistrationCount(
            event.id
        );


    const available =
        Math.max(
            event.seats - registered,
            0
        );


    info.innerHTML = `

        <strong>
            ${escapeHTML(event.name)}
        </strong>

        <br><br>

        📅 ${event.date}

        &nbsp;&nbsp;

        ⏰ ${event.time}

        <br>

        📍 ${escapeHTML(event.venue)}

        <br>

        💺 ${available} seats available

    `;


    info.classList.add("show");

}


/* ==========================================
   STUDENT REGISTRATION
========================================== */

function handleRegistration() {

    const form =
        document.getElementById(
            "registrationForm"
        );


    if (!form) {
        return;
    }


    const eventSelect =
        document.getElementById(
            "eventSelect"
        );


    eventSelect.addEventListener(
        "change",
        showSelectedEvent
    );


    form.addEventListener(
        "submit",
        function(e) {

            e.preventDefault();


            const name =
                document.getElementById(
                    "studentName"
                ).value.trim();


            const registerNumber =
                document.getElementById(
                    "registerNumber"
                ).value.trim();


            const email =
                document.getElementById(
                    "studentEmail"
                ).value.trim();


            const phone =
                document.getElementById(
                    "studentPhone"
                ).value.trim();


            const department =
                document.getElementById(
                    "department"
                ).value;


            const year =
                document.getElementById(
                    "year"
                ).value;


            const eventId =
                eventSelect.value;


            if (!eventId) {

                alert(
                    "Please select an event."
                );

                return;
            }


            const event =
                getEvents().find(
                    e =>
                        Number(e.id) ===
                        Number(eventId)
                );


            if (!event) {

                alert(
                    "Selected event not found."
                );

                return;
            }


            const registrations =
                getRegistrations();


            const duplicate =
                registrations.some(
                    registration =>
                        registration.registerNumber
                        .toLowerCase() ===
                        registerNumber.toLowerCase()
                        &&
                        Number(
                            registration.eventId
                        ) ===
                        Number(eventId)
                );


            if (duplicate) {

                alert(
                    "This student is already registered for this event."
                );

                return;
            }


            const currentCount =
                getEventRegistrationCount(
                    eventId
                );


            if (
                currentCount >=
                event.seats
            ) {

                alert(
                    "Sorry, this event is full."
                );

                return;
            }


            const newRegistration = {

                id:
                    Date.now(),

                name:
                    name,

                registerNumber:
                    registerNumber,

                email:
                    email,

                phone:
                    phone,

                department:
                    department,

                year:
                    year,

                eventId:
                    Number(eventId),

                eventName:
                    event.name,

                registeredAt:
                    new Date()
                        .toLocaleString()

            };


            registrations.push(
                newRegistration
            );


            saveRegistrations(
                registrations
            );


            form.classList.add("hidden");


            const success =
                document.getElementById(
                    "successMessage"
                );


            const details =
                document.getElementById(
                    "successDetails"
                );


            details.innerHTML = `

                <strong>
                    ${escapeHTML(name)}
                </strong>

                <br>

                Register No:
                ${escapeHTML(registerNumber)}

                <br>

                Event:
                ${escapeHTML(event.name)}

                <br>

                Date:
                ${event.date}

            `;


            success.classList.remove(
                "hidden"
            );


            updateHomeStats();

        }
    );

}


/* ==========================================
   ADMIN LOGIN
========================================== */

function handleAdminLogin() {

    const form =
        document.getElementById(
            "adminLoginForm"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function(e) {

            e.preventDefault();


            const username =
                document.getElementById(
                    "adminUsername"
                ).value.trim();


            const password =
                document.getElementById(
                    "adminPassword"
                ).value;


            const error =
                document.getElementById(
                    "loginError"
                );


            if (
                username === "naveen"
                &&
                password === "143"
            ) {

                sessionStorage.setItem(
                    "adminLoggedIn",
                    "true"
                );


                window.location.href =
                    "admin dashboard.html";

            } else {

                error.textContent =
                    "Invalid username or password.";

            }

        }
    );

}


/* ==========================================
   ADMIN AUTHENTICATION
========================================== */

function checkAdminAuth() {

    const isDashboard =
        window.location.pathname
            .includes(
                "admin dashboard.html"
            );


    if (!isDashboard) {
        return;
    }


    const loggedIn =
        sessionStorage.getItem(
            "adminLoggedIn"
        );


    if (loggedIn !== "true") {

        window.location.href =
            "admin login.html";

    }

}


/* ==========================================
   ADMIN LOGOUT
========================================== */

function adminLogout() {

    sessionStorage.removeItem(
        "adminLoggedIn"
    );


    window.location.href =
        "admin login.html";

}


/* ==========================================
   ADMIN DASHBOARD
========================================== */

function loadAdminDashboard() {

    const adminEventList =
        document.getElementById(
            "adminEventList"
        );


    if (!adminEventList) {
        return;
    }


    updateAdminStats();

    displayAdminEvents();

    displayRegistrations();


    const eventSearch =
        document.getElementById(
            "adminEventSearch"
        );


    if (eventSearch) {

        eventSearch.addEventListener(
            "input",
            displayAdminEvents
        );

    }


    const registrationSearch =
        document.getElementById(
            "registrationSearch"
        );


    if (registrationSearch) {

        registrationSearch.addEventListener(
            "input",
            displayRegistrations
        );

    }

}


/* ==========================================
   ADMIN STATS
========================================== */

function updateAdminStats() {

    const events =
        getEvents();


    const registrations =
        getRegistrations();


    const totalSeats =
        events.reduce(
            (sum, event) =>
                sum + Number(event.seats),
            0
        );


    const usedSeats =
        registrations.length;


    const availableSeats =
        Math.max(
            totalSeats - usedSeats,
            0
        );


    document.getElementById(
        "adminTotalEvents"
    ).textContent =
        events.length;


    document.getElementById(
        "adminTotalRegistrations"
    ).textContent =
        registrations.length;


    document.getElementById(
        "adminTotalSeats"
    ).textContent =
        availableSeats;

}


/* ==========================================
   ADMIN EVENT LIST
========================================== */

function displayAdminEvents() {

    const container =
        document.getElementById(
            "adminEventList"
        );


    if (!container) {
        return;
    }


    const searchInput =
        document.getElementById(
            "adminEventSearch"
        );


    const search =
        searchInput
            ? searchInput.value.toLowerCase()
            : "";


    const events =
        getEvents().filter(
            event =>
                event.name
                    .toLowerCase()
                    .includes(search)
        );


    container.innerHTML = "";


    if (events.length === 0) {

        container.innerHTML =
            "<p>No events found.</p>";

        return;

    }


    events.forEach(event => {

        const registered =
            getEventRegistrationCount(
                event.id
            );


        const item =
            document.createElement("div");


        item.className =
            "admin-event-item";


        item.innerHTML = `

            <div class="admin-event-details">

                <h3>
                    ${escapeHTML(event.name)}
                </h3>

                <p>
                    ${event.date}
                    ·
                    ${event.time}
                    ·
                    ${escapeHTML(event.venue)}
                </p>

                <p>
                    ${formatCategory(event.category)}
                    ·
                    ${registered}/${event.seats}
                    registered
                </p>

            </div>


            <div class="admin-actions">

                <button
                    class="edit-btn"
                    onclick="
                        editEvent(${event.id})
                    ">

                    Edit

                </button>


                <button
                    class="delete-btn"
                    onclick="
                        deleteEvent(${event.id})
                    ">

                    Delete

                </button>

            </div>

        `;


        container.appendChild(item);

    });

}


/* ==========================================
   OPEN EVENT MODAL
========================================== */

function openEventModal(eventId = null) {

    const modal =
        document.getElementById(
            "eventModal"
        );


    const form =
        document.getElementById(
            "eventForm"
        );


    form.reset();


    document.getElementById(
        "editEventId"
    ).value = "";


    document.getElementById(
        "modalTitle"
    ).textContent =
        "Add Event";


    if (eventId !== null) {

        const event =
            getEvents().find(
                e =>
                    Number(e.id) ===
                    Number(eventId)
            );


        if (!event) {
            return;
        }


        document.getElementById(
            "modalTitle"
        ).textContent =
            "Edit Event";


        document.getElementById(
            "editEventId"
        ).value =
            event.id;


        document.getElementById(
            "eventName"
        ).value =
            event.name;


        document.getElementById(
            "eventDate"
        ).value =
            event.date;


        document.getElementById(
            "eventTime"
        ).value =
            event.time;


        document.getElementById(
            "eventCategory"
        ).value =
            event.category;


        document.getElementById(
            "eventVenue"
        ).value =
            event.venue;


        document.getElementById(
            "eventSeats"
        ).value =
            event.seats;


        document.getElementById(
            "eventDescription"
        ).value =
            event.description;

    }


    modal.classList.remove(
        "hidden"
    );

}


/* ==========================================
   CLOSE EVENT MODAL
========================================== */

function closeEventModal() {

    const modal =
        document.getElementById(
            "eventModal"
        );


    if (modal) {

        modal.classList.add(
            "hidden"
        );

    }

}


/* ==========================================
   SAVE EVENT
========================================== */

function handleEventForm() {

    const form =
        document.getElementById(
            "eventForm"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function(e) {

            e.preventDefault();


            let events =
                getEvents();


            const editId =
                document.getElementById(
                    "editEventId"
                ).value;


            const eventData = {

                name:
                    document.getElementById(
                        "eventName"
                    ).value.trim(),

                date:
                    document.getElementById(
                        "eventDate"
                    ).value,

                time:
                    document.getElementById(
                        "eventTime"
                    ).value,

                category:
                    document.getElementById(
                        "eventCategory"
                    ).value,

                venue:
                    document.getElementById(
                        "eventVenue"
                    ).value.trim(),

                seats:
                    Number(
                        document.getElementById(
                            "eventSeats"
                        ).value
                    ),

                description:
                    document.getElementById(
                        "eventDescription"
                    ).value.trim()

            };


            if (editId) {

                const index =
                    events.findIndex(
                        event =>
                            Number(event.id) ===
                            Number(editId)
                    );


                if (index !== -1) {

                    events[index] = {

                        ...events[index],

                        ...eventData

                    };

                }

            } else {

                events.push({

                    id:
                        Date.now(),

                    ...eventData

                });

            }


            saveEvents(events);


            closeEventModal();

            displayAdminEvents();

            updateAdminStats();

            loadEventSelect();

            displayEvents();


            alert(
                editId
                    ? "Event updated successfully!"
                    : "Event added successfully!"
            );

        }
    );

}


/* ==========================================
   EDIT EVENT
========================================== */

function editEvent(id) {

    openEventModal(id);

}


/* ==========================================
   DELETE EVENT
========================================== */

function deleteEvent(id) {

    const registrations =
        getRegistrations();


    const hasRegistrations =
        registrations.some(
            registration =>
                Number(
                    registration.eventId
                ) === Number(id)
        );


    let message =
        "Delete this event?";


    if (hasRegistrations) {

        message +=
            "\nStudents are already registered for this event.";

    }


    if (!confirm(message)) {
        return;
    }


    let events =
        getEvents();


    events =
        events.filter(
            event =>
                Number(event.id) !==
                Number(id)
        );


    saveEvents(events);


    displayAdminEvents();

    updateAdminStats();

    loadEventSelect();

    displayEvents();

}


/* ==========================================
   REGISTRATION LIST
========================================== */

function displayRegistrations() {

    const container =
        document.getElementById(
            "registrationList"
        );


    if (!container) {
        return;
    }


    const searchInput =
        document.getElementById(
            "registrationSearch"
        );


    const search =
        searchInput
            ? searchInput.value.toLowerCase()
            : "";


    const registrations =
        getRegistrations().filter(
            registration =>
                registration.name
                    .toLowerCase()
                    .includes(search)
                ||
                registration.registerNumber
                    .toLowerCase()
                    .includes(search)
                ||
                registration.eventName
                    .toLowerCase()
                    .includes(search)
        );


    if (registrations.length === 0) {

        container.innerHTML =
            "<p>No registrations found.</p>";

        return;

    }


    let html = `

        <div class="table-wrapper">

            <table>

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Register No.</th>

                        <th>Email</th>

                        <th>Phone</th>

                        <th>Department</th>

                        <th>Year</th>

                        <th>Event</th>

                        <th>Date</th>

                    </tr>

                </thead>

                <tbody>

    `;


    registrations.forEach(
        registration => {

            html += `

                <tr>

                    <td>
                        ${escapeHTML(
                            registration.name
                        )}
                    </td>

                    <td>
                        ${escapeHTML(
                            registration.registerNumber
                        )}
                    </td>

                    <td>
                        ${escapeHTML(
                            registration.email
                        )}
                    </td>

                    <td>
                        ${escapeHTML(
                            registration.phone
                        )}
                    </td>

                    <td>
                        ${escapeHTML(
                            registration.department
                        )}
                    </td>

                    <td>
                        ${escapeHTML(
                            registration.year
                        )}
                    </td>

                    <td>
                        ${escapeHTML(
                            registration.eventName
                        )}
                    </td>

                    <td>
                        ${escapeHTML(
                            registration.registeredAt
                        )}
                    </td>

                </tr>

            `;

        }
    );


    html += `

                </tbody>

            </table>

        </div>

    `;


    container.innerHTML =
        html;

}


/* ==========================================
   HOME STATISTICS
========================================== */

function updateHomeStats() {

    const events =
        getEvents();


    const registrations =
        getRegistrations();


    const totalSeats =
        events.reduce(
            (sum, event) =>
                sum + Number(event.seats),
            0
        );


    const totalEvents =
        document.getElementById(
            "totalEvents"
        );


    const totalRegistrations =
        document.getElementById(
            "totalRegistrations"
        );


    const totalSeatsElement =
        document.getElementById(
            "totalSeats"
        );


    if (totalEvents) {

        totalEvents.textContent =
            events.length;

    }


    if (totalRegistrations) {

        totalRegistrations.textContent =
            registrations.length;

    }


    if (totalSeatsElement) {

        totalSeatsElement.textContent =
            totalSeats;

    }

}


/* ==========================================
   ESCAPE HTML
========================================== */

function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}


/* ==========================================
   PAGE INITIALIZATION
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        checkAdminAuth();

        updateHomeStats();

        displayEvents();

        loadEventSelect();

        handleRegistration();

        handleAdminLogin();

        loadAdminDashboard();

        handleEventForm();

    }
);