export function calculateAge(birthdate) {
  const today = new Date();
  const birth = new Date(birthdate);

  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();

  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  console.log("Calculated age:", age);

  return age;
}

export function formatDate(date) {
  return date.toISOString().split("T")[0];
}

export function getLast7DaysDates() {
  const dates = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(formatDate(d));
  }
  return dates;
}

export function getWeekdayLabels(dateStrings) {
  const map = ["S", "M", "T", "W", "T", "F", "S"];

  return dateStrings.map((dateStr) => {
    const date = new Date(dateStr + "T00:00:00");
    return map[date.getDay()];
  });
}
