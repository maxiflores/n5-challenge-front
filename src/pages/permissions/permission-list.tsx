import React, { useEffect, useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  CircularProgress,
  IconButton,
} from '@mui/material'
import { permissionService } from '../../services/permission-service'
import type { Permission } from '../../types/permission'
import { Edit } from '@mui/icons-material'

interface Props {
  onEdit: (permission: Permission) => void
}

const PermissionList = ({ onEdit }: Props) => {
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    permissionService
      .getAll()
      .then((response) => {
        setPermissions(response.data)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error al obtener permisos:', error)
        setLoading(false)
      })
  }, [])

  if (loading)
    return <CircularProgress sx={{ display: 'block', m: '20px auto' }} />

  return (
    <TableContainer component={Paper} sx={{ mt: 3, boxShadow: 3 }}>
      <Typography
        variant='h5'
        sx={{ p: 2, backgroundColor: '#1976d2', color: 'white' }}
      >
        Listado de Permisos
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Nombre</TableCell>
            <TableCell>Apellido</TableCell>
            <TableCell>Tipo</TableCell>
            <TableCell>Fecha</TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {permissions.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>
              <TableCell>{row.employeeForename}</TableCell>
              <TableCell>{row.employeeSurname}</TableCell>
              <TableCell>
                {row.permissionTypeId === 1 ? 'Admin' : 'User'}
              </TableCell>
              <TableCell>
                {new Date(row.permissionDate).toLocaleDateString()}
              </TableCell>
              <TableCell align='center'>
                {/* Botón que dispara la edición enviando el objeto 'row' */}
                <IconButton color='primary' onClick={() => onEdit(row)}>
                  <Edit />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default PermissionList
