type UserRole = "CONSULTANT" | "MANAGER" | "FINANCE";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  grade?: string;
  managerId?: string;
}

export interface Client {
  id: string;
  name: string;
}

type EngagementType = "TIME_AND_MATERIAL" | "FIXED_FEE";

export interface Engagement {
  id: string;
  name: string;
  clientId: string;
  engagementType: EngagementType;
  managerId: string;
  status: "ACTIVE" | "INACTIVE";
}
