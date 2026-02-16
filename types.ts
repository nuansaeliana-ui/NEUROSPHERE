
export interface TMData {
  enpe: number;
  luv: number;
  stable: number;
}

export interface UserIdentity {
  iid: string;
  holder: string;
  status: 'Active Sovereign' | 'Pioneer' | 'Guardian';
  lastHash: string;
}

export interface Transaction {
  id: string;
  type: 'SEND' | 'RECEIVE' | 'DEPOSIT';
  amount: number;
  timestamp: string;
  hash: string;
}

export enum AppState {
  SPLASH = 'SPLASH',
  AUTH = 'AUTH',
  DASHBOARD = 'DASHBOARD',
  CERTIFICATE = 'CERTIFICATE'
}
