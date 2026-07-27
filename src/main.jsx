import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'

import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Root from './Components/Root/Root';
import Home from './Components/Home/Home';
import Registration from './Components/Registration/Registration';
import RegistrationForm from './Components/Registration/RegistrationForm';
import CompleteProfile from './Components/Registration/CompleteProfile';
import Dates from './Components/Dates/Dates';
import SubmissionPage from './Components/Submission/SubmissionPage';
import Contact from './Components/Contact/Contact';
import CallPaper from './Components/CallPaper/CallPaper';
import Schedule from './Components/Schedule/Schedule';
import Day2 from './Components/Schedule/Day2';
import Day1 from './Components/Schedule/Day1';
import TouristSpot from './Components/Others/TouristSpot';
import Accomodation from './Components/Others/Accomodation';
import Committees from './Components/Committees/Committees';
import Tracks from './Components/Home/Tracks';
import Scopes from './Components/Scopes/Scopes';
import CFlyers from './Components/Submission/CFlyers';
import Maintenance from './Components/Maintenance/Maintenance';
import SpeakersPage from './Components/Speakers/SpeakersPage';
import RegistrationData from './Components/Admin/RegistrationData';
import RecoveryPortal from './Components/Admin/RecoveryPortal';
import IncompleteProfilePortal from './Components/Admin/IncompleteProfilePortal';
import Analytics from './Components/Admin/Analytics';
import Login from './Components/Admin/Login';
import PrivateRoute from './Components/Admin/PrivateRoute';
import PaymentSuccess from './Components/Payment/PaymentSuccess';
import PaymentFail from './Components/Payment/PaymentFail';
import PaymentCancel from './Components/Payment/PaymentCancel';
import CertificateLayout from './Components/Certificate/CertificateLayout';

import AdminLayout from './Components/Admin/AdminLayout';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: "/",
        element: <Home></Home>
      },
      {
        path: "/admin/login",
        element: <Login />
      },
      {
        path: "/speakers",
        element: <SpeakersPage></SpeakersPage>
      },
      {
        path: "/registration",
        element: <Registration></Registration>
      },
      {
        path: "/peregistration-formccii26",
        element: <RegistrationForm></RegistrationForm>
      },
      {
        path: "/certificate",
        element: <CertificateLayout />
      },
      {
        path: "/complete-registration-details",
        element: <CompleteProfile />
      },
      {
        path: "/payment-success",
        element: <PaymentSuccess />
      },
      {
        path: "/payment-fail",
        element: <PaymentFail />
      },
      {
        path: "/payment-cancel",
        element: <PaymentCancel />
      },
      {
        path: "/important-dates",
        element: <Dates></Dates>
      },
      {
        path: "/submission",
        element: <SubmissionPage></SubmissionPage>
      },
      {
        path: "/submission-important-dates",
        element: <SubmissionPage></SubmissionPage>
      },
      {
        path: "/download-template",
        element: <SubmissionPage></SubmissionPage>
      },
      {
        path: "/cFlyers",
        element:<CFlyers></CFlyers>
      },
      {
        path: "/maintenance",
        element: <Maintenance></Maintenance>
      },
      {
        path: "/paper-submission-guidelines",
        element: <SubmissionPage></SubmissionPage>
      },
      {
        path: "/camera-submission-guidelines",
        element: <SubmissionPage></SubmissionPage>
      },
      {
        path: "/presentation-guidelines",
        element: <SubmissionPage></SubmissionPage>
      },
      {
        path: "/contact",
        element: <Contact></Contact>
      },
      {
        path:"/committees",
        element:<Committees></Committees>
      },
      {
        path: "/call-for-paper",
        element: <CallPaper></CallPaper>
      },
      {
        path:"/scopes",
        element:<Scopes></Scopes>
      },
      {
        path:"/accomodation",
        element: <Accomodation></Accomodation>
      },
      {
        path: "/tourists-attraction",
        element:<TouristSpot></TouristSpot>
      },
      {
        path: "/schedule",
        element: <Schedule></Schedule>
      }
    ]
  },
  {
    path: "/admin",
    element: (
      <PrivateRoute>
        <AdminLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="registrations" replace />
      },
      {
        path: "registrations",
        element: <RegistrationData />
      },
      {
        path: "analytics",
        element: <Analytics />
      },
      {
        path: "incomplete-profiles",
        element: <IncompleteProfilePortal />
      }
    ]
  },
  // Legacy redirect for the old registration path
  {
    path: "/peadccminii/pecciiregistrations",
    element: <Navigate to="/admin/registrations" replace />
  }
]);

const maintenanceRouter = createBrowserRouter([
  {
    path: "*",
    element: <Maintenance />,
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 
      To enable maintenance mode, pass the 'maintenanceRouter'.
      To enable the live site, pass the 'router'.
    */}
    <RouterProvider router={router} />
  </StrictMode>,
)
