export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { valid: boolean; message?: string } => {
  if (password.length < 5) {
    return { valid: false, message: "The password must be at least 5 characters" };
  }
  return { valid: true };
};

export const validateRitual = (ritual: {
  title: string;
  description: string;
  difficulty: string;
}): { valid: boolean; message?: string } => {
  if (!ritual.title || ritual.title.trim().length === 0) {
    return { valid: false, message: "The ritual title is required" };
  }
  if (ritual.title.length > 100) {
    return { valid: false, message: "The title cannot exceed 100 characters" };
  }
  if (!["novice", "adept", "master"].includes(ritual.difficulty)) {
    return { valid: false, message: "Invalid difficulty" };
  }
  return { valid: true };
};

export const validateGoal = (goal: string): { valid: boolean; message?: string } => {
  if (!goal || goal.trim().length === 0) {
    return { valid: false, message: "The goal is required" };
  }
  if (goal.length > 200) {
    return { valid: false, message: "The goal cannot exceed 200 characters" };
  }
  return { valid: true };
};
