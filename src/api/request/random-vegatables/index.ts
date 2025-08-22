import api from '../../index.ts';

export const getRandomVegatables = () => {
  return api.get('/items/random');
};

export const getAdditionalText = ({ id }: { id: string }) => {
  return api.get(`texts/${id}`);
};
