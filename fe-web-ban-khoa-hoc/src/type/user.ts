type UserProfile = {
  id: string;
  name: string;
  avatar_url: File | string | null;
  email: string;
  dob: Date | string | null;
  gender: "male" | "female";
};

type UserProfileResponse = {
  data: UserProfile;
};

type User = {
  id: string;
  name: string;
  avatar_url: string;
  email: string;
  dob: string;
  role: string;
  gender: string;
};

type UsersResponse = {
  data: User[];
  total: number;
  totalPages: number;
};

type RegistrationsByYearResponse = {
  data: [
    {
      year: number;
      total_registrations: number;
    }
  ];
};

type UserRateResponse = {
  data: [
    {
      role: string;
      total_users: number;
    }
  ];
};

export type {
  UserProfileResponse,
  UserProfile,
  User,
  UsersResponse,
  RegistrationsByYearResponse,
  UserRateResponse,
};
