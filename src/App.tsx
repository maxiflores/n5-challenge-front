import { useState } from 'react'
import {
  CssBaseline,
  Box,
  Button,
  Typography,
  AppBar,
  Toolbar,
  Container,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import PermissionList from './pages/permissions/permission-list'
import PermissionForm from './pages/permissions/permission-form'
import type { Permission } from './types/permission'

function App() {
  const [openForm, setOpenForm] = useState(false)
  const [selectedPermission, setSelectedPermission] =
    useState<Permission | null>(null)

  const handleSuccess = () => {
    setOpenForm(false)
    window.location.reload()
  }

  const handleEdit = (permission: Permission) => {
    setSelectedPermission(permission) // Guardamos el permiso a editar
    setOpenForm(true) // Abrimos el modal
  }

  return (
    <>
      <CssBaseline />

      <AppBar position='static'>
        <Toolbar>
          <Typography variant='h6'>N5 Challenge</Typography>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth={false}
        disableGutters
        sx={{ px: 3, minHeight: '100vh' }}
      >
        <Box
          display='flex'
          justifyContent='space-between'
          alignItems='center'
          my={3}
        >
          <Typography variant='h4'>Gestión de Permisos</Typography>

          <Button
            variant='contained'
            startIcon={<AddIcon />}
            onClick={() => setOpenForm(true)}
          >
            Nuevo Permiso
          </Button>
        </Box>

        <PermissionList onEdit={handleEdit} />

        <PermissionForm
          open={openForm}
          initialData={selectedPermission}
          onClose={() => setOpenForm(false)}
          onSuccess={handleSuccess}
        />
      </Container>
    </>
  )
}

export default App
