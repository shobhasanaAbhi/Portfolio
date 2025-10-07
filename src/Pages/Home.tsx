import React, { Suspense } from 'react';
import Nav from '../component/Nav';

const Globe = React.lazy(() => import('../component/LandingPage'));

const Home = () => {
  return (
    <>
      <Nav />
      <Suspense fallback={<div>Loading...</div>}>
        <Globe />
      </Suspense>
    </>
  )
}

export default Home