import axios from 'axios'
import type { Permission, RequestPermissionDto } from '../types/permission'

const permissions = axios.create({
  baseURL: 'https://localhost:7101/api', //Send to .env file later
})

export const permissionService = {
  getAll: () => permissions.get<Permission[]>('/permission'),

  create: (data: RequestPermissionDto) =>
    permissions.post<Permission>('/permission', data),

  update: (id: number, data: Permission) =>
    permissions.put(`/permission/${id}`, data),
}

export default permissions
