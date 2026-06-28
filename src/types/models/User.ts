export interface User {
  id: string;
  email: string;
  roles: string[];
  is_active: boolean;
}

export interface PaginatedUsersResponse {
  data: User[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}
