import { tokenize } from "../utils/passwordTokenizer.js";
import { getCategory } from "../utils/passwordValidator.js";
import { detectPersonalData } from "../utils/personalValidator.js";

export function validatePassword(req, res) {
  const { password, name, email, birthdate } = req.body;

  const hasPersonalData = detectPersonalData(password, name, email, birthdate);
  const tokens = tokenize(password, name, email, birthdate);

  let category = getCategory(password);

  if (hasPersonalData) category = "Contiene datos personales";

  res.json({ password, tokens, category, hasPersonalData });
}
