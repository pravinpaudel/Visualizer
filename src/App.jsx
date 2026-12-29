import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import QuickSort from "./pages/QuickSort";
import NotFound from "./pages/NotFound";
import UnionFind from "./pages/UnionFind";
import LLRBT from  "./pages/LLRBST";
import MergeSort from "./pages/MergeSort";
import HeapSort from "./pages/HeapSort";
import Dijkstras from "./pages/Dijkstras";
import Kruskal from "./pages/Kruskal";
import NQueens from "./pages/NQueens";
import { Analytics } from "@vercel/analytics/react"
import SEO from "./components/SEO";
import { algorithmSeo } from "./seoConfig";

const seoFor = (path, page) => (
  <>
    <SEO
      {...page}
      path={path}
      structuredData={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.title,
        description: page.description,
        url: new URL(path, import.meta.env.VITE_SITE_URL || window.location.origin).href,
        isPartOf: { '@type': 'WebSite', name: 'Memoize' },
      }}
    />
  </>
);

const withSeo = (Component, path, page) => (
  <>
    {seoFor(path, page)}
    <Component />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Analytics />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/quicksort" element={withSeo(QuickSort, '/quicksort', algorithmSeo.quicksort)} />
          <Route path="/unionfind" element={withSeo(UnionFind, '/unionfind', algorithmSeo.unionfind)} />
          <Route path="/llrbt" element={withSeo(LLRBT, '/llrbt', algorithmSeo.llrbt)} />
          <Route path="/mergesort" element={withSeo(MergeSort, '/mergesort', algorithmSeo.mergesort)} />
          <Route path="/heapsort" element={withSeo(HeapSort, '/heapsort', algorithmSeo.heapsort)} />
          <Route path="/dijkstra" element={withSeo(Dijkstras, '/dijkstra', algorithmSeo.dijkstra)} />
          <Route path="/kruskal" element={withSeo(Kruskal, '/kruskal', algorithmSeo.kruskal)} />
          <Route path="/nqueens" element={withSeo(NQueens, '/nqueens', algorithmSeo.nqueens)} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App
