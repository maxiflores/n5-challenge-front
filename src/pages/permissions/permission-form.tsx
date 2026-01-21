import React from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
  MenuItem,
} from '@mui/material'
import { permissionService } from '../../services/permission-service'
import type { Permission, RequestPermissionDto } from '../../types/permission'

interface Props {
  open: boolean
  onClose: () => void
  onSuccess: () => void
  initialData: Permission | null
}

const PermissionForm = ({ open, onClose, onSuccess, initialData }: Props) => {
  const isEdit = !!initialData

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const payload: RequestPermissionDto = {
      employeeForename: formData.get('forename') as string,
      employeeSurname: formData.get('surname') as string,
      permissionTypeId: Number(formData.get('typeId')),
      permissionDate: new Date().toISOString(),
    }

    try {
      if (isEdit && initialData?.id) {
        await permissionService.update(initialData.id, {
          ...payload,
          id: initialData.id,
        })
      } else {
        await permissionService.create(payload)
      }
      onSuccess()
    } catch (error) {
      console.error('Error al procesar el permiso:', error)
      alert('Error al procesar el permiso. Revisa la consola.')
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth='xs'>
      <DialogTitle>
        {isEdit ? 'Modificar Permiso' : 'Solicitar Nuevo Permiso'}
      </DialogTitle>
      <DialogContent>
        <Box
          component='form'
          onSubmit={handleSubmit}
          sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            name='forename'
            label='Nombre'
            fullWidth
            required
            defaultValue={initialData?.employeeForename || ''}
          />
          <TextField
            name='surname'
            label='Apellido'
            fullWidth
            required
            defaultValue={initialData?.employeeSurname || ''}
          />
          <TextField
            name='typeId'
            label='Tipo de Permiso'
            select
            fullWidth
            required
            defaultValue={initialData?.permissionTypeId || 1}
          >
            <MenuItem value={1}>Administrador</MenuItem>
            <MenuItem value={2}>Usuario</MenuItem>
          </TextField>
          <Box
            sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 2 }}
          >
            <Button onClick={onClose}>Cancelar</Button>
            <Button type='submit' variant='contained' color='primary'>
              Guardar
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  )
}

export default PermissionForm
