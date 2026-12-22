/** Validation shared by the contact form (client) and the /api/contact route (server). */
export type ContactInput = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const limits = { name: 80, subject: 120, message: 4000, messageMin: 20 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: keyof ContactInput, raw: string): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      if (!value) return "Enter your name.";
      if (value.length > limits.name) return `Use ${limits.name} characters or fewer.`;
      return;
    case "email":
      if (!value) return "Enter your email address so I can reply.";
      if (!EMAIL_RE.test(value) || value.length > 254) return "Enter an email address like name@company.com.";
      return;
    case "subject":
      if (value.length > limits.subject) return `Use ${limits.subject} characters or fewer.`;
      return;
    case "message":
      if (!value) return "Enter a message.";
      if (value.length < limits.messageMin) return `Add a little more detail (at least ${limits.messageMin} characters).`;
      if (value.length > limits.message) return `Use ${limits.message} characters or fewer.`;
      return;
  }
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(input) as (keyof ContactInput)[]).forEach((k) => {
    const e = validateField(k, input[k] ?? "");
    if (e) errors[k] = e;
  });
  return errors;
}
