import { Box, useTheme } from '@mui/material';
import { Subtitle1 } from '../designSystem/typography';
import { useNavigate } from 'react-router-dom';
import routes from '../../lib/constants/routes';
import { motion, type Variants } from 'framer-motion';

interface Props {
  name: string;
  color: string;
  image: string;
  type?: 'list' | 'detail';
  index?: number;
}


const cardVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
      delay: i * 0.15,
    },
  }),
};

function VegetableCard({ name, index, color, type = 'list', image }: Props) {
  const theme = useTheme();
  const navigate = useNavigate();

  const handleMoveToDetails = () => {
    if (type !== 'detail') {
      navigate(routes.vegatable(name).index, { state: { color, image } });
    }
  };

  const isDetails = type === 'detail';

  return (
    <motion.div
      custom={index}
      initial="hidden"
      animate="visible"
      variants={cardVariants}
    >
      <Box
        sx={{
          width: '300px',
          height: isDetails ? 'auto' : '80px',
          borderRadius: '16px',
          backgroundColor: `#${color}`,
          p: 2,
          display: 'flex',
          flexDirection: isDetails ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: isDetails ? 'center' : 'space-between',
          '&:hover': {
            opacity: !isDetails ? 0.8 : 1,
            cursor: !isDetails ? 'pointer' : 'default',
          },
        }}
        onClick={handleMoveToDetails}
      >
        {isDetails ? (
          <>
            <img
              src={`${import.meta.env.VITE_PUBLIC_API_URL}${image}`}
              width={100}
              height={100}
              alt={name}
              style={{ marginBottom: '12px' }}
            />
            <Subtitle1 sx={{ color: theme.palette.white.main }} text={name} />
          </>
        ) : (
          <>
            <Subtitle1 sx={{ color: theme.palette.white.main }} text={name} />
            <img
              src={`${import.meta.env.VITE_PUBLIC_API_URL}${image}`}
              width={50}
              height={50}
              alt={name}
            />
          </>
        )}
      </Box>
    </motion.div>
  );
}

export default VegetableCard;
