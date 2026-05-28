const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type AuthInput = {
  name?: string;
  email: string;
  password: string;
};

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function parseRegisterInput(input: unknown): AuthInput | { error: string } {
  if (!isRecord(input)) {
    return { error: "Invalid request body." };
  }

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? normalizeEmail(input.email) : "";
  const password = typeof input.password === "string" ? input.password : "";

  if (name.length < 2 || name.length > 80) {
    return { error: "Name must be between 2 and 80 characters." };
  }

  if (!emailPattern.test(email)) {
    return { error: "Enter a valid email address." };
  }

  if (!password) {
    return { error: "Password is required." };
  }

  return { name, email, password };
}

export function parseLoginInput(input: unknown): AuthInput | { error: string } {
  if (!isRecord(input)) {
    return { error: "Invalid request body." };
  }

  const email = typeof input.email === "string" ? normalizeEmail(input.email) : "";
  const password = typeof input.password === "string" ? input.password : "";

  if (!emailPattern.test(email)) {
    return { error: "Enter a valid email address." };
  }

  if (!password) {
    return { error: "Password is required." };
  }

  return { email, password };
}

function isRecord(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null;
}
