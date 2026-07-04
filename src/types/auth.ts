export type AuthUser = {
  name: string;
  email: string;
};

export type RegisteredUser = AuthUser & {
  password: string;
};

export type AuthActionResult = {
  success: boolean;
  error?: string;
};
