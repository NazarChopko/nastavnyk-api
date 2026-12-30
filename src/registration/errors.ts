export type RegistrationErrorCode =
  | "INVALID_INPUT"
  | "EMAIL_TAKEN"
  | "UNKNOWN_ERROR_1";

export const REGISTRATION_MESSAGES: Record<RegistrationErrorCode, string> = {
  INVALID_INPUT: "Please check the highlighted fields",
  EMAIL_TAKEN: "Email already registered",
  UNKNOWN_ERROR_1: "An unknown error occurred 1",
};

export type FieldErrors = Record<string, string[]>;

export class RegistrationError extends Error {
  constructor(
    public readonly code: RegistrationErrorCode,
    public readonly fields: FieldErrors = {},
  ) {
    super(REGISTRATION_MESSAGES[code]);
    this.name = "RegistrationError";
  }
}
