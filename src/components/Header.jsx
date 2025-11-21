import React from 'react'
import { AppBar, Box, Toolbar, Typography  } from '@mui/material'
const Header = () => {
  return (
    <Box>
        <AppBar position='static'>
          <toolbar varirant = 'dense'>
            <Typography align='left'>
             Acciojob
            </Typography>
          </toolbar>

        </AppBar>
      </Box>
  )
}

export default Header