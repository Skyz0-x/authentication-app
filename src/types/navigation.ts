export type AuthStackParamList = {
  Login: { email?: string } | undefined;
  Signup: undefined;
};

export type AppStackParamList = {
  Home: undefined;
};

export type RootStackParamList = AuthStackParamList & AppStackParamList;
