import { useLocation, useParams } from 'react-router-dom';
import VegetableCard from '../components/VegetableCard.tsx';
import { getAdditionalText } from '../../api/request/random-vegatables';
import { useQuery } from '@tanstack/react-query';
import Loader from '../designSystem/interactions/Loader/Loader.tsx';

function VegatableDetails() {
  const location = useLocation();
  const { color, image } =
    (location.state as { color: string; image: string }) || {};
  const { vegatableId } = useParams<{ vegatableId: string }>();

  const { data, isError } = useQuery({
    queryKey: ['vegatables-details'],
    queryFn: () => getAdditionalText({ id: String(vegatableId) }),
    enabled: !!vegatableId,
  });

  const text = data?.data.text as string;

  if (isError) {
    return <Loader />;
  }

  return (
    <>
      <VegetableCard type="detail" color={color} image={image} name={text} />
    </>
  );
}

export default VegatableDetails;
