import { useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Story from './pages/Story';
import Thinking from './pages/Thinking';
import Work from './pages/Work';
import CaseStudy from './pages/CaseStudy';
import Journal from './pages/Journal';
import Essay from './pages/Essay';
import Connect from './pages/Connect';
import NotFound from './pages/NotFound';
import { LensProvider } from './lens';
import { useLens } from './hooks/useLens';
import PicturesHome from './pages/PicturesHome';
import PicturesStory from './pages/PicturesStory';
import PicturesThinking from './pages/PicturesThinking';
import PicturesWork from './pages/PicturesWork';
import PicturesJournal from './pages/PicturesJournal';
import PicturesConnect from './pages/PicturesConnect';
import {
  getBackTarget,
  isKnownRoute,
  navigate,
  normalizePath,
  parseCaseSlug,
  parseEssaySlug,
} from './router';
import { headForRoute } from './seo';
import { BackBar, BackToTop } from './components/PageNavControls';
import { DemoVideoProvider } from './components/DemoVideoModal';

function currentPath() {
  return normalizePath(window.location.pathname);
}

function Site({ initialRoute }) {
  const { lens } = useLens();
  const [route, setRoute] = useState(() =>
    initialRoute ?? (typeof window === 'undefined' ? '/' : currentPath()),
  );
  const [routeStack, setRouteStack] = useState(() => [
    initialRoute ?? (typeof window === 'undefined' ? '/' : currentPath()),
  ]);
  const poppingBackRef = useRef(false);
  const firstLensRender = useRef(true);

  useEffect(() => {
    function onPop() {
      const next = currentPath();
      setRoute(next);
      setRouteStack((stack) => {
        if (poppingBackRef.current) {
          poppingBackRef.current = false;
          return stack;
        }
        if (stack[stack.length - 1] === next) return stack;
        if (stack.length > 1 && stack[stack.length - 2] === next) {
          return stack.slice(0, -1);
        }
        return [...stack, next].slice(-20);
      });
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const head = headForRoute(route);
    document.title = head.title;

    const setNameMeta = (name, content) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setPropMeta = (property, content) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setNameMeta('description', head.description);
    setPropMeta('og:title', head.title);
    setPropMeta('og:description', head.description);
    setPropMeta('og:image', head.ogImage);
    setNameMeta('twitter:image', head.ogImage);
  }, [route]);

  // Lens switch transition: same route, new lens. Restore the scroll
  // position stashed by the toggle (post-paint via rAF) and play a short
  // intentional fade/slide on the incoming content. No route change.
  useEffect(() => {
    if (firstLensRender.current) {
      firstLensRender.current = false;
      return;
    }
    const main = document.getElementById('main');
    const y =
      typeof window !== 'undefined' && typeof window.__onsLensScroll === 'number'
        ? window.__onsLensScroll
        : null;
    window.__onsLensScroll = null;
    let timer = 0;
    const frame = requestAnimationFrame(() => {
      if (y !== null) window.scrollTo(0, y);
      if (main) {
        main.classList.add('lens-enter');
        timer = window.setTimeout(() => main.classList.remove('lens-enter'), 450);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      if (main) main.classList.remove('lens-enter');
    };
  }, [lens]);

  const known = isKnownRoute(route);
  const caseSlug = parseCaseSlug(route);
  const essaySlug = parseEssaySlug(route);
  const navRoute = !known ? null : caseSlug ? '/selected-work' : essaySlug ? '/journal' : route;
  const previousRoute = routeStack.length > 1 ? routeStack[routeStack.length - 2] : null;
  const backTarget = getBackTarget(route, previousRoute);

  function handleBack() {
    if (!backTarget) return;
    if (backTarget.isHistory && routeStack.length > 1) {
      poppingBackRef.current = true;
      setRouteStack((stack) => stack.slice(0, -1));
    } else {
      poppingBackRef.current = true;
      setRouteStack([backTarget.path]);
    }
    navigate(backTarget.path);
  }

  return (
    <div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar route={navRoute} />
      <main id="main" tabIndex={-1}>
        <BackBar route={route} backTarget={backTarget} onBack={handleBack} />
        {route === '/' ? (
          lens === 'pictures' ? <PicturesHome /> : <Home />
        ) : route === '/my-story' ? (
          lens === 'pictures' ? <PicturesStory /> : <Story />
        ) : route === '/how-i-think' ? (
          lens === 'pictures' ? <PicturesThinking /> : <Thinking />
        ) : route === '/selected-work' ? (
          lens === 'pictures' ? <PicturesWork /> : <Work />
        ) : route === '/journal' ? (
          lens === 'pictures' ? <PicturesJournal /> : <Journal />
        ) : caseSlug ? (
          <CaseStudy
            key={caseSlug}
            slug={caseSlug}
            dark={caseSlug === 'deepclear' || caseSlug === 'safesignal'}
          />
        ) : essaySlug ? (
          <Essay key={essaySlug} slug={essaySlug} />
        ) : route === '/connect' ? (
          lens === 'pictures' ? <PicturesConnect /> : <Connect />
        ) : (
          <NotFound />
        )}
      </main>
      <BackToTop />
      <Footer route={navRoute} />
      <Analytics />
    </div>
  );
}

export default function App({ initialRoute }) {
  return (
    <LensProvider>
      <DemoVideoProvider>
        <Site initialRoute={initialRoute} />
      </DemoVideoProvider>
    </LensProvider>
  );
}
