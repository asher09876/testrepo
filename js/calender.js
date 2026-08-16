/* =====================================================
   CALENDAR PAGE JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const mobileMenu = document.getElementById("mobileMenu");

const mobileNav = document.getElementById("mobileNav");


if (mobileMenu && mobileNav) {

    mobileMenu.addEventListener("click", () => {

        mobileNav.classList.toggle("show");

    });


    mobileNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mobileNav.classList.remove("show");

        });

    });

}


document.addEventListener("click", (event) => {

    if (!mobileMenu || !mobileNav) return;


    if (
        !mobileNav.contains(event.target) &&
        !mobileMenu.contains(event.target)
    ) {

        mobileNav.classList.remove("show");

    }

});


/* =====================================================
   CALENDAR
===================================================== */

const calendarGrid =
    document.getElementById("calendarGrid");

const calendarMonth =
    document.getElementById("calendarMonth");

const previousMonth =
    document.getElementById("previousMonth");

const nextMonth =
    document.getElementById("nextMonth");

const todayButton =
    document.getElementById("todayButton");


const today = new Date();


let calendarDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
);


let selectedDate =
    formatDate(today);


/* =====================================================
   FORM STATE
===================================================== */

const entry = {

    date: formatDate(today),

    entryType: "",

    period: {

        flow: "",

        spotting: ""

    },

    feelings: [],

    pain: [],

    sleep: {

        quality: [],

        time: ""

    },

    sexLife: [],

    energy: "",

    socialLife: "",

    cravings: [],

    skin: [],

    scalp: [],

    weight: "",

    digestion: "",

    stool: "",

    cardio: "",

    weightLifting: "",

    medication: [],

    birthControl: "",

    notes: ""

};


/* =====================================================
   FORM ELEMENTS
===================================================== */

const entryDate =
    document.getElementById("entryDate");

const sleepTime =
    document.getElementById("sleepTime");

const weight =
    document.getElementById("weight");

const notes =
    document.getElementById("notes");

const saveEntryButton =
    document.getElementById("saveEntry");

const saveMessage =
    document.getElementById("saveMessage");


/* =====================================================
   STEP MANAGEMENT
===================================================== */

const allSteps =
    Array.from(
        document.querySelectorAll(".form-step")
    );


let currentStep = 1;


/* =====================================================
   INITIALIZE DATE
===================================================== */

entryDate.value = entry.date;


/* =====================================================
   FORMAT DATE
===================================================== */

function formatDate(date) {

    const year =
        date.getFullYear();

    const month =
        String(date.getMonth() + 1).padStart(2, "0");

    const day =
        String(date.getDate()).padStart(2, "0");


    return `${year}-${month}-${day}`;

}


/* =====================================================
   FORMAT DISPLAY DATE
===================================================== */

function formatDisplayDate(dateString) {

    if (!dateString) return "";


    const date =
        new Date(`${dateString}T00:00:00`);


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


/* =====================================================
   RENDER CALENDAR
===================================================== */

function renderCalendar() {

    calendarGrid.innerHTML = "";


    const year =
        calendarDate.getFullYear();

    const month =
        calendarDate.getMonth();


    const monthName =
        calendarDate.toLocaleDateString(
            "en-US",
            {
                month: "long",
                year: "numeric"
            }
        );


    calendarMonth.textContent =
        monthName;


    /*
        JavaScript gives Sunday as 0.

        We convert this so Monday = 0.
    */

    const firstDay =
        new Date(year, month, 1).getDay();


    const mondayOffset =
        firstDay === 0
            ? 6
            : firstDay - 1;


    const daysInMonth =
        new Date(year, month + 1, 0).getDate();


    const previousMonthDays =
        new Date(year, month, 0).getDate();


    const totalCells = 42;


    for (let i = 0; i < totalCells; i++) {

        const dayButton =
            document.createElement("button");


        dayButton.type = "button";

        dayButton.classList.add("calendar-day");


        let dayNumber;

        let cellDate;


        /*
            Previous month
        */

        if (i < mondayOffset) {

            dayNumber =
                previousMonthDays -
                mondayOffset +
                i +
                1;


            cellDate =
                new Date(
                    year,
                    month - 1,
                    dayNumber
                );


            dayButton.classList.add(
                "other-month"
            );

        }


        /*
            Current month
        */

        else if (
            i < mondayOffset + daysInMonth
        ) {

            dayNumber =
                i -
                mondayOffset +
                1;


            cellDate =
                new Date(
                    year,
                    month,
                    dayNumber
                );

        }


        /*
            Next month
        */

        else {

            dayNumber =
                i -
                mondayOffset -
                daysInMonth +
                1;


            cellDate =
                new Date(
                    year,
                    month + 1,
                    dayNumber
                );


            dayButton.classList.add(
                "other-month"
            );

        }


        const cellDateString =
            formatDate(cellDate);


        dayButton.textContent =
            dayNumber;


        dayButton.dataset.date =
            cellDateString;


        /*
            Today
        */

        if (
            cellDateString ===
            formatDate(today)
        ) {

            dayButton.classList.add("today");

        }


        /*
            Selected date
        */

        if (
            cellDateString ===
            selectedDate
        ) {

            dayButton.classList.add(
                "selected"
            );

        }


        /*
            Demo period markers

            Later these will come from saved
            user data.
        */

        const demoPeriodDates = [
            "2026-08-02",
            "2026-08-03",
            "2026-08-04",
            "2026-08-05",
            "2026-08-06"
        ];


        if (
            demoPeriodDates.includes(
                cellDateString
            )
        ) {

            dayButton.classList.add(
                "has-period"
            );

        }


        dayButton.addEventListener(
            "click",
            () => {

                selectCalendarDate(
                    cellDateString
                );

            }
        );


        calendarGrid.appendChild(
            dayButton
        );

    }

}


/* =====================================================
   SELECT CALENDAR DATE
===================================================== */

function selectCalendarDate(dateString) {

    selectedDate =
        dateString;


    entry.date =
        dateString;


    entryDate.value =
        dateString;


    renderCalendar();

}


/* =====================================================
   PREVIOUS MONTH
===================================================== */

previousMonth.addEventListener(
    "click",
    () => {

        calendarDate.setMonth(
            calendarDate.getMonth() - 1
        );


        renderCalendar();

    }
);


/* =====================================================
   NEXT MONTH
===================================================== */

nextMonth.addEventListener(
    "click",
    () => {

        calendarDate.setMonth(
            calendarDate.getMonth() + 1
        );


        renderCalendar();

    }
);


/* =====================================================
   TODAY
===================================================== */

todayButton.addEventListener(
    "click",
    () => {

        calendarDate =
            new Date(
                today.getFullYear(),
                today.getMonth(),
                1
            );


        selectCalendarDate(
            formatDate(today)
        );

    }
);


/* =====================================================
   DATE INPUT
===================================================== */

entryDate.addEventListener(
    "change",
    () => {

        if (!entryDate.value) return;


        entry.date =
            entryDate.value;


        selectedDate =
            entryDate.value;


        const chosenDate =
            new Date(
                `${entryDate.value}T00:00:00`
            );


        calendarDate =
            new Date(
                chosenDate.getFullYear(),
                chosenDate.getMonth(),
                1
            );


        renderCalendar();

    }
);


/* =====================================================
   SHOW STEP
===================================================== */

function showStep(stepNumber) {

    /*
        Keep step inside valid range.
    */

    if (
        stepNumber < 1 ||
        stepNumber > allSteps.length
    ) {

        return;

    }


    /*
        Hide all steps.
    */

    allSteps.forEach(step => {

        step.classList.remove("active");

    });


    /*
        Show requested step.
    */

    const targetStep =
        allSteps.find(
            step =>
                Number(
                    step.dataset.step
                ) === stepNumber
        );


    if (!targetStep) return;


    targetStep.classList.add("active");


    currentStep =
        stepNumber;


    updateProgress();


    /*
        Scroll entry card to top.
    */

    document
        .querySelector(".entry-card")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

}


/* =====================================================
   UPDATE PROGRESS
===================================================== */

function updateProgress() {

    const percentage =
        (currentStep /
            allSteps.length) *
        100;


    document
        .getElementById("progressBar")
        .style.width =
        `${percentage}%`;


    document
        .getElementById("stepCounter")
        .textContent =
        `Step ${currentStep} of ${allSteps.length}`;

}


/* =====================================================
   NEXT BUTTONS
===================================================== */

document
    .querySelectorAll(".next-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                /*
                    Validate current step
                    before moving forward.
                */

                if (
                    !validateStep(
                        currentStep
                    )
                ) {

                    return;

                }


                showStep(
                    currentStep + 1
                );

            }
        );

    });


/* =====================================================
   BACK BUTTONS
===================================================== */

document
    .querySelectorAll(".back-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                showStep(
                    currentStep - 1
                );

            }
        );

    });


/* =====================================================
   VALIDATE STEP
===================================================== */

function validateStep(stepNumber) {

    /*
        Date is required.
    */

    if (stepNumber === 1) {

        if (!entryDate.value) {

            alert(
                "Please select a date before continuing."
            );

            entryDate.focus();

            return false;

        }

    }


    /*
        Entry type is required.
    */

    if (stepNumber === 2) {

        if (!entry.entryType) {

            alert(
                "Please select an entry type."
            );

            return false;

        }

    }


    return true;

}


/* =====================================================
   CHOICE CARDS
===================================================== */

document
    .querySelectorAll(".choice-card")
    .forEach(card => {

        card.addEventListener(
            "click",
            () => {

                const group =
                    card.dataset.group;

                const value =
                    card.dataset.value;


                /*
                    Multiple selection
                */

                if (
                    card.classList.contains(
                        "multi"
                    )
                ) {

                    card.classList.toggle(
                        "selected"
                    );


                    updateMultipleValue(
                        group,
                        value,
                        card.classList.contains(
                            "selected"
                        )
                    );


                    return;

                }


                /*
                    Single selection
                */

                document
                    .querySelectorAll(
                        `.choice-card[data-group="${group}"]`
                    )
                    .forEach(option => {

                        option.classList.remove(
                            "selected"
                        );

                    });


                card.classList.add(
                    "selected"
                );


                updateSingleValue(
                    group,
                    value
                );

            }
        );

    });


/* =====================================================
   SINGLE VALUE
===================================================== */

function updateSingleValue(
    group,
    value
) {

    switch (group) {

        case "entryType":

            entry.entryType =
                value;

            break;


        case "flow":

            entry.period.flow =
                value;

            break;


        case "spotting":

            entry.period.spotting =
                value;

            break;


        case "energy":

            entry.energy =
                value;

            break;


        case "socialLife":

            entry.socialLife =
                value;

            break;


        case "digestion":

            entry.digestion =
                value;

            break;


        case "stool":

            entry.stool =
                value;

            break;


        case "cardio":

            entry.cardio =
                value;

            break;


        case "weightLifting":

            entry.weightLifting =
                value;

            break;


        case "birthControl":

            entry.birthControl =
                value;

            break;

    }

}


/* =====================================================
   MULTIPLE VALUES
===================================================== */

function updateMultipleValue(
    group,
    value,
    selected
) {

    /*
        Find the array associated with
        the selected group.
    */

    let targetArray;


    switch (group) {

        case "feelings":

            targetArray =
                entry.feelings;

            break;


        case "pain":

            targetArray =
                entry.pain;

            break;


        case "sleepQuality":

            targetArray =
                entry.sleep.quality;

            break;


        case "sexLife":

            targetArray =
                entry.sexLife;

            break;


        case "cravings":

            targetArray =
                entry.cravings;

            break;


        case "skin":

            targetArray =
                entry.skin;

            break;


        case "scalp":

            targetArray =
                entry.scalp;

            break;


        case "medication":

            targetArray =
                entry.medication;

            break;


        default:

            return;

    }


    if (selected) {

        if (
            !targetArray.includes(value)
        ) {

            targetArray.push(value);

        }

    }

    else {

        const index =
            targetArray.indexOf(value);


        if (index !== -1) {

            targetArray.splice(
                index,
                1
            );

        }

    }

}


/* =====================================================
   TEXT INPUTS
===================================================== */

sleepTime.addEventListener(
    "input",
    () => {

        entry.sleep.time =
            sleepTime.value;

    }
);


weight.addEventListener(
    "input",
    () => {

        entry.weight =
            weight.value;

    }
);


notes.addEventListener(
    "input",
    () => {

        entry.notes =
            notes.value;

    }
);


/* =====================================================
   SAVE ENTRY
===================================================== */

saveEntryButton.addEventListener(
    "click",
    saveEntry
);


function saveEntry() {

    if (!entry.date) {

        alert(
            "Please select a date."
        );

        showStep(1);

        return;

    }


    if (!entry.entryType) {

        alert(
            "Please select an entry type."
        );

        showStep(2);

        return;

    }


    /*
        Make sure latest text values
        are captured.
    */

    entry.sleep.time =
        sleepTime.value;

    entry.weight =
        weight.value;

    entry.notes =
        notes.value;


    /*
        Get existing entries.
    */

    const savedEntries =
        JSON.parse(
            localStorage.getItem(
                "pcosCycleEntries"
            )
        ) || [];


    /*
        Add a copy of the entry.

        JSON stringify/parse prevents
        later changes to the form object
        from changing the saved object.
    */

    savedEntries.push(
        JSON.parse(
            JSON.stringify(entry)
        )
    );


    /*
        Save.
    */

    localStorage.setItem(
        "pcosCycleEntries",
        JSON.stringify(
            savedEntries
        )
    );


    saveMessage.textContent =
        "Your entry has been saved successfully.";


    /*
        Refresh recent entries.
    */

    renderRecentEntries();


    /*
        Refresh calendar.
    */

    renderCalendar();


    /*
        Reset after a short delay.
    */

    setTimeout(
        () => {

            resetForm();

        },
        1000
    );

}


/* =====================================================
   RESET FORM
===================================================== */

function resetForm() {

    /*
        Reset data.
    */

    entry.entryType = "";

    entry.period.flow = "";

    entry.period.spotting = "";

    entry.feelings = [];

    entry.pain = [];

    entry.sleep = {

        quality: [],

        time: ""

    };

    entry.sexLife = [];

    entry.energy = "";

    entry.socialLife = "";

    entry.cravings = [];

    entry.skin = [];

    entry.scalp = [];

    entry.weight = "";

    entry.digestion = "";

    entry.stool = "";

    entry.cardio = "";

    entry.weightLifting = "";

    entry.medication = [];

    entry.birthControl = "";

    entry.notes = "";


    /*
        Clear selected cards.
    */

    document
        .querySelectorAll(
            ".choice-card.selected"
        )
        .forEach(card => {

            card.classList.remove(
                "selected"
            );

        });


    /*
        Clear inputs.
    */

    sleepTime.value = "";

    weight.value = "";

    notes.value = "";


    /*
        Keep today's/currently selected date.
    */

    entry.date =
        selectedDate;

    entryDate.value =
        selectedDate;


    saveMessage.textContent =
        "";


    /*
        Start again from step 2.

        Date is already selected.
    */

    showStep(2);

}


/* =====================================================
   RECENT ENTRIES
===================================================== */

const entriesList =
    document.getElementById(
        "entriesList"
    );


function renderRecentEntries() {

    const savedEntries =
        JSON.parse(
            localStorage.getItem(
                "pcosCycleEntries"
            )
        ) || [];


    if (savedEntries.length === 0) {

        entriesList.innerHTML = `

            <div class="empty-state">

                <span>♡</span>

                <p>
                    No entries yet.
                    Start by logging your first day.
                </p>

            </div>

        `;

        return;

    }


    /*
        Show newest entries first.
    */

    const newest =
        [...savedEntries]
            .reverse()
            .slice(0, 10);


    entriesList.innerHTML =
        newest
            .map(entryItem => {

                const summary =
                    buildEntrySummary(
                        entryItem
                    );


                return `

                    <div class="entry-record">

                        <div>

                            <div class="entry-record-date">

                                ${formatDisplayDate(
                                    entryItem.date
                                )}

                            </div>

                            <div class="entry-record-type">

                                ${capitalize(
                                    entryItem.entryType
                                )}

                            </div>

                        </div>


                        <div class="entry-record-summary">

                            ${summary}

                        </div>

                    </div>

                `;

            })
            .join("");

}


/* =====================================================
   ENTRY SUMMARY
===================================================== */

function buildEntrySummary(
    entryItem
) {

    const parts = [];


    if (
        entryItem.period &&
        entryItem.period.flow
    ) {

        parts.push(
            `Flow: ${entryItem.period.flow}`
        );

    }


    if (
        entryItem.feelings &&
        entryItem.feelings.length
    ) {

        parts.push(
            `${entryItem.feelings.length} mood selection(s)`
        );

    }


    if (
        entryItem.pain &&
        entryItem.pain.length
    ) {

        parts.push(
            `${entryItem.pain.length} pain selection(s)`
        );

    }


    if (
        entryItem.weight
    ) {

        parts.push(
            `${entryItem.weight} kg`
        );

    }


    if (parts.length === 0) {

        return "Entry saved";

    }


    return parts.join(" • ");

}


/* =====================================================
   CAPITALIZE
===================================================== */

function capitalize(value) {

    if (!value) return "";

    return value.charAt(0).toUpperCase() +
        value.slice(1);

}


/* =====================================================
   CLEAR ENTRIES
===================================================== */

const clearEntries =
    document.getElementById(
        "clearEntries"
    );


clearEntries.addEventListener(
    "click",
    () => {

        const confirmed =
            confirm(
                "Are you sure you want to clear all saved entries?"
            );


        if (!confirmed) return;


        localStorage.removeItem(
            "pcosCycleEntries"
        );


        renderRecentEntries();

        renderCalendar();

    }
);


/* =====================================================
   INITIALIZE
===================================================== */

renderCalendar();

renderRecentEntries();

updateProgress();