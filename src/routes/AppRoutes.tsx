import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
const Home = lazy(() => import("../pages/Home"));
const PageNotFound = lazy(
  () => import("../pages/PageNotFound")
);

export default function AppRoutes() {
    return(
        <>
        <Suspense fallback={<p>Loading ...</p>}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="*" element={<PageNotFound />} />
            </Routes>
        </Suspense>
        </>
    )
}