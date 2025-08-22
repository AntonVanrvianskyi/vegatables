import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
  RouterProvider,
} from 'react-router-dom';
import routes from './lib/constants/routes';
import Layout from './view/layouts/MainLayout.tsx';
import RandomVegatables from './view/pages/RandomVegatables.tsx';
import VegatableDetails from './view/pages/VegetableDetails.tsx';
import DetailsLayout from './view/layouts/DetailsLayout.tsx';

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<Layout />} path={routes.index}>
        <Route
          index
          element={<Navigate to={routes.vegatables.index} replace />}
        />
        <Route element={<RandomVegatables />} path={routes.vegatables.index} />
        {/*<Route*/}
        {/*  element={<VegatableDetails />}*/}
        {/*  path={routes.vegatable(':userId').index}*/}
        {/*/>*/}
      </Route>
      <Route
        element={<DetailsLayout />}
        path={routes.vegatable(':vegatableId').index}
      >
        {/*<Route*/}
        {/*  index*/}
        {/*  element={<Navigate to={routes.vegatables.index} replace />}*/}
        {/*/>*/}
        {/*<Route element={<RandomVegatables />} path={routes.vegatables.index} />*/}
        <Route
          element={<VegatableDetails />}
          path={routes.vegatable(':vegatableId').index}
        />
      </Route>
    </>,
  ),
);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
