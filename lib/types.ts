export type Role = "CLIENTE" | "BARBEIRO" | "SHOP_ADMIN";

export type Profile = {
  id: string;
  email: string;
  role: Role;
  shop_id: string | null;
  phone: string | null;
};

export type AppointmentStatus = "PENDING_CONFIRMATION" | "CONFIRMED" | "REJECTED";
