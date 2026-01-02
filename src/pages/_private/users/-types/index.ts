import type { UserDTO } from "../-dto";

export interface UserType extends UserDTO {
  id: string;
  me: boolean;
}
