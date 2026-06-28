import type { User } from "@/types/models/User";

export interface UserState {
  profile: User | null;
}
