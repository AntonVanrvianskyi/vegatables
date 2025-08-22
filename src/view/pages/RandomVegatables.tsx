import { Box } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { getRandomVegatables } from '../../api/request/random-vegatables';
import type { Vegatable } from '../../shared/interfaces/common.ts';
import VegetableCard from '../components/VegetableCard.tsx';
import Loader from '../designSystem/interactions/Loader/Loader.tsx';

function RandomVegatables() {
  const { data, isError } = useQuery({
    queryKey: ['vegatables'],
    queryFn: () => getRandomVegatables(),
  });

  if (isError) {
    return <Loader />;
  }

  const randomVegatables = data?.data.items as Vegatable[];
  return (
    <>
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        {randomVegatables?.map((vegatable, idx) => (
          <VegetableCard
            key={vegatable.id}
            color={vegatable.color}
            name={vegatable.name}
            image={vegatable.image}
            index={idx}
          />
        ))}
      </Box>
    </>
  );
}

export default RandomVegatables;
