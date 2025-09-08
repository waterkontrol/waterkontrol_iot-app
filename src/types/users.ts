export interface UserRegisterDTO {
  username: string;
  email: string;
  password: string;
}

export interface UserLoginDTO {
  username?: string; // Optional for login, required for registration
  email: string;
  password: string;
}

export const registerUserFieldsRequired = {
  username: {
    required: true,
    type: "string",
  },
  email: {
    required: true,
    type: "string",
  },
  password: {
    required: true,
    type: "string",
  },
};

export const loginUserFieldsRequired = {
  email: {
    required: true,
    type: "string",
  },
  password: {
    required: true,
    type: "string",
  },
};

export interface LogedResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: null;
  lastName: null;
  phoneNumber: null;
  address: null;
  city: null;
  country: null;
  active: boolean;
  verified: boolean;
  role: string;
}
