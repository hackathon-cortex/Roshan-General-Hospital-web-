import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { ToastProvider } from './components/Toast.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import App from './App.jsx'
<<<<<<< HEAD
import './styles/makeover.css'
=======
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
import LoadingScreen from './components/LoadingScreen.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const Doctors = lazy(() => import('./pages/Doctors.jsx'))
const Facilities = lazy(() => import('./pages/Facilities.jsx'))
const Location = lazy(() => import('./pages/Location.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions.jsx'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'departments', element: <Services /> },
      { path: 'services', element: <Navigate to="/departments" replace /> },
      { path: 'doctors', element: <Doctors /> },
      { path: 'facilities', element: <Facilities /> },
      { path: 'location', element: <Location /> },
      { path: 'contact', element: <Contact /> },
      { path: 'terms-and-conditions', element: <TermsAndConditions /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

const root = document.getElementById('root')
if (!root) {
  document.body.innerHTML = '<div style="padding: 20px; color: red;">Error: Root element not found</div>'
  throw new Error('Root element not found!')
}

createRoot(root).render(
  <StrictMode>
    <ErrorBoundary>
      <ToastProvider>
        <Suspense fallback={<LoadingScreen />}>
          <RouterProvider router={router} />
        </Suspense>
      </ToastProvider>
    </ErrorBoundary>
  </StrictMode>
)
