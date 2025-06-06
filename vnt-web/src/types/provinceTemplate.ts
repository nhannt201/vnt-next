// Template-specific province interfaces that work with our AdminProvincesTemplate

export interface Province {
  id: string;
  name: string;
  country: {
    id: string;
    name: string;
    code: string;
  };
  description?: string;
  status: 'active' | 'inactive';
}

export interface CreateProvinceDto {
  name: string;
  country: string; // Country ID
  description?: string;
  status: 'active' | 'inactive';
}

export interface UpdateProvinceDto {
  name?: string;
  country?: string;
  description?: string;
  status?: 'active' | 'inactive';
}
