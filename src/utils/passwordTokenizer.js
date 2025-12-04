import { detectPersonalData } from "./personalValidator.js";

const symbols = "@#$%&!";

export function tokenize(password, name, email, birthdate) {
  const tokens = [];
  const containsPersonal = detectPersonalData(password, name, email, birthdate);

  function isUpperCase(c) {
    const code = c.charCodeAt(0);
    let result = false;
    let current = 65;
    while (current <= 90) {
      if (code === current) {
        result = true;
        break;
      }
      current++;
    }
    return result;
  }

  function isLowerCase(c) {
    const code = c.charCodeAt(0);
    let result = false;
    let current = 97;
    while (current <= 122) {
      if (code === current) {
        result = true;
        break;
      }
      current++;
    }
    return result;
  }

  function isDigit(c) {
    const code = c.charCodeAt(0);
    let result = false;
    let current = 48;
    while (current <= 57) {
      if (code === current) {
        result = true;
        break;
      }
      current++;
    }
    return result;
  }

  function isSymbol(c) {
    let i = 0;
    let found = false;
    while (i < symbols.length) {
      if (symbols[i] === c) {
        found = true;
        break;
      }
      i++;
    }
    return found;
  }

  for (let i = 0; i < password.length; i++) {
    const char = password[i];

    if (containsPersonal) {
      tokens.push("P");
      continue;
    }

    const upper = isUpperCase(char);
    const lower = isLowerCase(char);
    const digit = isDigit(char);
    const symbol = isSymbol(char);

    if (upper) {
      tokens.push("U");
    } else {
      if (lower) {
        tokens.push("l");
      } else {
        if (digit) {
          tokens.push("d");
        } else {
          if (symbol) {
            tokens.push("S");
          } else {
            tokens.push("?");
          }
        }
      }
    }
  }

  return tokens;
}
