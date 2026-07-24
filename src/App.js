import 'font-awesome/css/font-awesome.min.css';
import { lazy, Suspense, useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import 'src/scss/index.scss';
import Loader from "./components/base/loader";
import AdminLayout from "./components/layout/AdminLayout";
import MainLayout from "./components/layout/MainLayout";
import Home from './components/layout/home';

// Secondary routes are code-split so their JS (and heavy deps like the PDF libs
// and per-form assets) load only when the user visits them — keeping the initial
// bundle small. Home stays eager since it's the landing/LCP page.
const FAQs = lazy(() => import("./components/layout/FAQs"));
const PrivicyPolicy = lazy(() => import("./components/layout/PrivicyPolicy"));
const NotFound = lazy(() => import("./components/layout/NotFound"));
const TermsAndCondition = lazy(() => import("./components/layout/termsandconditions"));
const ContentWritingForm = lazy(() => import("./components/layout/content-form"));
const SeoForm = lazy(() => import("./components/layout/seo-form"));
const SMMForm = lazy(() => import("./components/layout/smmForm"));
const WebsiteForm = lazy(() => import("./components/layout/webiste-from"));
const LogoFrom = lazy(() => import("./components/layout/logo-form").then(m => ({ default: m.LogoFrom })));
const AllBriefForms = lazy(() => import("./components/layout/allBriefForms").then(m => ({ default: m.AllBriefForms })));

function App() {
  const [activeName, setActiveName] = useState("")
  const [isLoading, setIsloading] = useState(true)

  useEffect(() => {
    // Keep the splash short: the whole app stays display:none until it ends,
    // so every extra millisecond here directly delays LCP (Core Web Vitals).
    const timer = setTimeout(() => {
      setIsloading(false)
    }, 1000);
    return () => clearTimeout(timer);
  }, [])
  return (
    <>
      <Loader isLoading={isLoading} />
      <div style={{ display: isLoading ? 'none' : 'block' }}>
        <Toaster position={'top-center'} />
        <div style={{ position: 'relative' }} className="container-fluid">
          {/* <FixedButton /> */}

          <Router>
            <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
              <Routes>
                {/* Public website — shares the main header & footer */}
                <Route element={<MainLayout setActiveName={setActiveName} />}>
                  <Route path="/" element={<Home activeName={activeName} />} />
                  <Route path="/faq" element={<FAQs />} />
                  <Route path="/terms-condition" element={<TermsAndCondition />} />
                  <Route path="/privacy-policy" element={<PrivicyPolicy />} />
                  <Route path="/logo-form" element={<LogoFrom />} />
                  <Route path="/seo-form" element={<SeoForm />} />
                  <Route path="/content-writing-form" element={<ContentWritingForm />} />
                  <Route path="/smm-form" element={<SMMForm />} />
                  <Route path="/website-form" element={<WebsiteForm />} />
                  <Route path="*" element={<NotFound />} />
                </Route>

                {/* Admin dashboard — its own header & footer */}
                <Route element={<AdminLayout />}>
                  <Route path="/admin-forms" element={<AllBriefForms />} />
                </Route>
              </Routes>
            </Suspense>
            {/* <LiveChat /> */}
          </Router>
        </div>
      </div>
    </>
  );
}

export default App;
