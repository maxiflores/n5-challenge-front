export interface PermissionType {
  id: number
  description: string
}

export interface Permission {
  id: number
  employeeForename: string
  employeeSurname: string
  permissionTypeId: number
  permissionDate: string // ISO string  DateTime
  permissionType?: PermissionType
}

// DTO create -- supress ID
export type RequestPermissionDto = Omit<Permission, 'id' | 'permissionType'>
