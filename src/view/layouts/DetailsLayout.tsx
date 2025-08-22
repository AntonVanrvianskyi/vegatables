import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import { Box } from '@mui/material';
import { Outlet, useNavigate, useParams } from 'react-router-dom';
import { Subtitle1 } from '../designSystem/typography';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

function DetailsLayout() {
  const { vegatableId } = useParams<{ vegatableId: string }>();
  const navigate = useNavigate();
  const backToList = () => {
    navigate(-1);
  };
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
                justifyContent: 'start',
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
            <IconButton
              size="large"
              edge="end"
              color="inherit"
              aria-label="menu"
              onClick={backToList}
            >
              <ArrowBackIosIcon />
            </IconButton>

            <Subtitle1
              sx={{ textTransform: 'capitalize' }}
              text={vegatableId || 'Title'}
            />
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

export default DetailsLayout;
