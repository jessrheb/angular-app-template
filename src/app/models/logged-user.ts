export interface AuthLoginResponse {
  token: string;
  user: {
    name: string;
    email: string;
  };
}

export type DecodedUser = AuthLoginResponse & { _id: string; expiresIn: number };

export interface AuthRegisterResponse {
  message: string;
  user: {
    _id: number;
    name: string;
    email: string;
  };
}

export interface BackendUser {
  _id: string;
  name: string;
  email: string;
}

export interface LoggedUser {
  _id: string;
  name: string;
  email: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface UserRegistration {
  name: string;
  email: string;
  password: string;
}

export type UserProfileUpdate = Partial<Omit<LoggedUser, '_id'>> & {
  password?: string;
};

export type UserFormType =
  | { type: 'login'; formValue: UserLogin }
  | { type: 'register'; formValue: UserRegistration }
  | { type: 'profile'; formValue: UserProfileUpdate };
