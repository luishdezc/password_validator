function normalize(value = "") {
  value = value.toLowerCase();

  let result = "";
  for (let i = 0; i < value.length; i++) {
    const c = value[i];

    if (
      c === " " ||
      c === "\t" ||
      c === "\n" ||
      c === "\r" ||
      c === "\f" ||
      c === "\v"
    ) {
      continue; 
    }

    result += c;
  }

  return result;
}


export function detectPersonalData(password, name, email, birthdate) {
  const passNorm = normalize(password);

  if (name && passNorm.includes(normalize(name))) return true;

  if (email) {
    const userEmail = normalize(email.split("@")[0]);
    if (userEmail && passNorm.includes(userEmail)) return true;
  }

  if (birthdate) {
    const [year, month, day] = birthdate.split("-");

    if (year && passNorm.includes(year)) return true;
    if (month && passNorm.includes(month)) return true;
    if (day && passNorm.includes(day)) return true;
  }

  return false;
}
