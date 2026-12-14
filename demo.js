// Demo Page JavaScript

let selectedDate = null;
let selectedTime = null;

document.addEventListener("DOMContentLoaded", () => {
  initCalendar();
  initTimeSlots();
  setupFormSubmit();
});

function initCalendar() {
  const calendarContainer = document.getElementById("calendar");
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  renderCalendar(year, month);
}

function renderCalendar(year, month) {
  const calendarContainer = document.getElementById("calendar");
  calendarContainer.innerHTML = `
    <div class="calendar-header">
      <button onclick="prevMonth()">←</button>
      <h3>${new Date(year, month).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })}</h3>
      <button onclick="nextMonth()">→</button>
    </div>
    <div class="calendar-weekdays">
      <div class="calendar-weekday">Sun</div>
      <div class="calendar-weekday">Mon</div>
      <div class="calendar-weekday">Tue</div>
      <div class="calendar-weekday">Wed</div>
      <div class="calendar-weekday">Thu</div>
      <div class="calendar-weekday">Fri</div>
      <div class="calendar-weekday">Sat</div>
    </div>
    <div class="calendar-days" id="calendarDays"></div>
  `;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendarDays = document.getElementById("calendarDays");

  // Add empty cells for days before the month starts
  for (let i = 0; i < firstDay; i++) {
    const emptyDay = document.createElement("div");
    emptyDay.className = "calendar-day disabled";
    calendarDays.appendChild(emptyDay);
  }

  // Add days of the month
  const today = new Date();
  for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement("div");
    const currentDate = new Date(year, month, day);
    const isPast =
      currentDate < today && currentDate.getTime() < today.getTime();
    const isToday = currentDate.toDateString() === today.toDateString();

    dayElement.className = `calendar-day ${isPast ? "disabled" : ""}`;
    dayElement.textContent = day;

    if (!isPast) {
      dayElement.onclick = () =>
        selectDate(
          dayElement,
          `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
        );
    }

    calendarDays.appendChild(dayElement);
  }
}

function selectDate(element, dateStr) {
  document.querySelectorAll(".calendar-day").forEach((day) => {
    day.classList.remove("selected");
  });
  element.classList.add("selected");
  selectedDate = dateStr;
  initTimeSlots();
}

function prevMonth() {
  const today = new Date();
  const month = today.getMonth() - 1;
  const year = month < 0 ? today.getFullYear() - 1 : today.getFullYear();
  const newMonth = month < 0 ? 11 : month;
  if (
    year > today.getFullYear() ||
    (year === today.getFullYear() && newMonth >= today.getMonth())
  ) {
    renderCalendar(year, newMonth);
  }
}

function nextMonth() {
  const today = new Date();
  const month = today.getMonth() + 1;
  const year = month > 11 ? today.getFullYear() + 1 : today.getFullYear();
  const newMonth = month > 11 ? 0 : month;
  renderCalendar(year, newMonth);
}

function initTimeSlots() {
  const timeSlots = document.getElementById("timeSlots");

  if (!selectedDate) {
    timeSlots.innerHTML =
      '<p style="color: var(--muted); text-align: center;">Please select a date first</p>';
    return;
  }

  const times = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  timeSlots.innerHTML = "";
  times.forEach((time) => {
    const timeBtn = document.createElement("button");
    timeBtn.type = "button";
    timeBtn.className = "time-slot";
    timeBtn.textContent = time;
    timeBtn.onclick = () => selectTime(timeBtn, time);
    timeSlots.appendChild(timeBtn);
  });
}

function selectTime(element, time) {
  document.querySelectorAll(".time-slot").forEach((slot) => {
    slot.classList.remove("selected");
  });
  element.classList.add("selected");
  selectedTime = time;
}

function setupFormSubmit() {
  const form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!selectedDate || !selectedTime) {
        alert("Please select a date and time");
        return;
      }

      const formData = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        company: document.getElementById("company").value,
        userType: document.getElementById("userType").value,
        properties: document.getElementById("properties").value,
        message: document.getElementById("message").value,
        updates: document.getElementById("updates").checked,
        date: selectedDate,
        time: selectedTime,
      };

      // Store booking data
      localStorage.setItem("bookingData", JSON.stringify(formData));

      // Show success message
      document.getElementById("bookingForm").style.display = "none";
      document.getElementById("bookingSuccess").classList.remove("hidden");

      console.log("Booking submitted:", formData);
    });
  }
}
