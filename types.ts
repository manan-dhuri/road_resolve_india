export interface Officer {
  role: string; // e.g. "Assistant Engineer (AE)", "Ward Officer"
  name: string;
  contact?: string;
  address?: string;
}

export interface AuthorityData {
  location: string;
  constituency: string;
  ward_name: string;
  ward_number: string;
  ward_office_address?: string;
  mla_name: string;
  mla_party: string;
  mla_contact: string;
  municipal_corp: string; // The overarching local civic body (e.g. GBA, BBMP)
  maintenance_authority: string; // The specific agency for repairs (e.g. NHAI, PWD)
  road_type: string; // e.g. "National Highway", "City Road"
  contractor_info: string;
  officers: Officer[]; // Ward level officers
  grievance_portal_name?: string;
  grievance_portal_url?: string;
  sop_timeline?: string; // e.g. "7 Working Days"
  sources?: string[];
}

export interface EmailTemplate {
  id: string;
  label: string;
  subject: string;
  body: string;
}

export enum ComplaintCategory {
  POTHOLE = "Pothole / Broken Road",
  DRAINAGE = "Water Logging / Drainage",
  STREETLIGHT = "Streetlight Issue",
  GARBAGE = "Garbage / Debris",
  TREE_FALL = "Fallen Tree / Horticulture",
  OTHER = "Other Civic Issue"
}

export enum AppState {
  IDLE,
  LOADING,
  RESULTS,
  ERROR
}