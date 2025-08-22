const routes = {
  index: '/',
  vegatables: {
    index: '/vegatables',
  },
  vegatable: (vegatableId: string) => ({
    index: `/vegatables/${vegatableId}`,
  }),
};

export default routes;
