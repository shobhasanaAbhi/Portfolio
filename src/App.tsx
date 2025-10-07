import { lazy, Suspense } from 'react';

const Home = lazy(() => import('./Pages/Home'));
const About = lazy(() => import('./Pages/About'));
const Projects = lazy(() => import('./component/Projects'));
const Contect = lazy(() => import('./Pages/Contect'));

function App() {

  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
        <About />
        <Projects />
        <Contect />
      </Suspense>
    </>
  )
}

export default App