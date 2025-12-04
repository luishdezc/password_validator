import { tokenize } from "./passwordTokenizer.js";

export function checkPersonalData(password, personalData) {
  if (!personalData) return false;
  return password.toLowerCase().includes(personalData.toLowerCase());
}

export function getCategory(password) {
  const tokens = tokenize(password);

  function autoMuyDebil(tokens) {
    let i = 0;

    while (tokens[i] !== undefined) {

      if (i === 0 && tokens[i] !== "U") return false;

      if (i > 0 && !(tokens[i] === "U" || tokens[i] === "l")) return false;

      i++;
    }

    return i >= 6;
  }

  function autoDebil(tokens) {
    let digitFound = false;
    let lowercaseFound = false;
    let i = 0;

    while (tokens[i] !== undefined) {

      if (i === 0 && tokens[i] !== "U") return false;

      if (i > 0) {
        const t = tokens[i];

        if (t === "d") {
          if (digitFound) return false;
          digitFound = true;
        } else if (t === "l") {
          lowercaseFound = true;
        } else if (t !== "U") {
          return false;
        }
      }

      i++;
    }

    return i >= 6 && digitFound && lowercaseFound;
  }

  function autoNormal(tokens) {
    let digitCount = 0;
    let symbolCount = 0;
    let lowercaseFound = false;
    let i = 0;

    while (tokens[i] !== undefined) {

      if (i === 0 && tokens[i] !== "U") return false;

      if (i > 0) {
        const t = tokens[i];

        if (t === "d") digitCount++;
        else if (t === "S") symbolCount++;
        else if (t === "l") lowercaseFound = true;
        else if (t !== "U") return false;
      }

      i++;
    }

    return i === 8 &&
           digitCount === 1 &&
           symbolCount === 1 &&
           lowercaseFound;
  }

  function autoFuerte(tokens) {
    let lower = 0, digits = 0, symbols = 0;
    let i = 0;

    while (tokens[i] !== undefined) {

      if (i === 0 && tokens[i] !== "U") return false;

      if (i > 0) {
        const t = tokens[i];

        if (t === "l") lower++;
        else if (t === "d") digits++;
        else if (t === "S") symbols++;
        else if (t !== "U") return false;
      }

      i++;
    }

    return i >= 8 &&
           lower >= 1 &&
           digits === 2 &&
           symbols === 2;
  }

  function autoMuyFuerte(tokens) {
    let lower = 0;
    let digits = 0;
    let symbols = 0;
    let prevSymbol = false;
    let i = 0;

    while (tokens[i] !== undefined) {

      if (i === 0 && tokens[i] !== "U") return false;

      if (i > 0) {
        const t = tokens[i];

        if (t === "l") lower++;
        else if (t === "d") digits++;
        else if (t === "S") {
          symbols++;
          if (prevSymbol) return false;
          prevSymbol = true;
        } else if (t !== "U") return false;

        if (t !== "S") prevSymbol = false;
      }

      i++;
    }

    if (tokens[i - 1] === "d") return false;

    return i >= 8 &&
           lower >= 1 &&
           digits >= 2 &&
           symbols >= 2;
  }

  if (autoMuyDebil(tokens)) return "Muy Débil";
  if (autoDebil(tokens)) return "Débil";
  if (autoNormal(tokens)) return "Normal";
  if (autoMuyFuerte(tokens)) return "Muy Fuerte";
  if (autoFuerte(tokens)) return "Fuerte";

  return "Incompleta";
}
