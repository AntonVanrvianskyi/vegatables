import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Subtitle1 } from '../designSystem/typography';
import { getRandomVegatables } from '../../api/request/random-vegatables';

function Layout() {
  const { data, isError, refetch } = useQuery({
    queryKey: ['vegatables'],
    queryFn: () => getRandomVegatables(),
  });

  const title = data?.data.title;

  return (
    <>
      <AppBar position="static">
        <Toolbar
          sx={{
            '&.MuiToolbar-root': {
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              '@media screen and (max-width: 480px)': {
                justifyContent: 'end',
              },
            },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              '@media screen and (max-width: 480px)': {
                width: '60%',
                justifyContent: 'space-between',
              },
            }}
          >
            {!isError && <Subtitle1 text={title} />}
            <IconButton
              size="large"
              edge="end"
              color="inherit"
              aria-label="menu"
              onClick={() => refetch()}
            >
              <AutorenewIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <Box
        sx={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          mt: 2,
        }}
      >
        <Outlet />
      </Box>
    </>
  );
}

export default Layout;
