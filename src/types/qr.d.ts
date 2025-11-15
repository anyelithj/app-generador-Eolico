
export interface QRPayload {
  url: string;       
  createdAt: string;    
}

export interface QRState {
  url: string;      
  dataUrl: string;      
  isGenerated: boolean; 
  error?: string | null;
}
