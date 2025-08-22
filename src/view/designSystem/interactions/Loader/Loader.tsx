import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import type { SxProps } from '@mui/material';

function Loader({ sx }: { sx?: SxProps }) {
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: 100,
          ...sx,
        }}
      >
        <CircularProgress />
      </Box>
    </>
  );
}

export default Loader;
