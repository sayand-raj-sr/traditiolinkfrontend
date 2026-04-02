import { Route, Routes } from 'react-router-dom'
import './App.css'

import Home from './pages/Home'
import Contact from './user/pages/Contact'
import Gallery from './user/pages/Gallery'
import Auth from './pages/Auth'
import Pnf from './pages/Pnf'

import Dashboard from './admin/pages/Dashboard'
import Alldatas from './admin/pages/Alldatas'
import Paymentview from './admin/pages/Paymentview'
import Settings from './admin/pages/Settings'
import Eventlist from './admin/pages/Eventlist'
import AdminGallery from './admin/pages/AdminGallery'
import Addhandler from './admin/pages/Addhandler'
import Reviews from './admin/pages/Reviews'

import Landingpage from './user/pages/Landingpage'
import About from './user/pages/About'
import History from './user/pages/History'
import Events from './user/pages/Events'
import Profile from './user/pages/Profile'
import ViewEvent from './user/pages/ViewEvent'
import Customize from './user/pages/Customize'
import Memories from './user/pages/Memories'
import SinglePost from './user/pages/SinglePost'
import PaymentError from './user/pages/PaymentError'
import PaymentSuccess from './user/pages/PaymentSuccess'
import SingleCustomEvent from './user/pages/SingleCustomEvent'
import ChatPage from './user/pages/ChatPage'

import EventHome from './eventhandler/pages/EventHome'
import EventDashboard from './eventhandler/pages/EventDashboard'
import EventProfile from './eventhandler/pages/EventProfile'
import AddEvent from './eventhandler/pages/AddEvent'
import Vieweventlist from './eventhandler/pages/Vieweventlist'
import Eventdetails from './eventhandler/pages/Eventdetails'
import Bookings from './eventhandler/pages/Booking'
import ViewPayment from './eventhandler/pages/ViewPayment'
import Addhistory from './eventhandler/pages/Addhistory'
import ViewHistory from './eventhandler/pages/ViewHistory'
import Showevent from './eventhandler/pages/Showevent'
import EditEvent from './eventhandler/pages/Editevent'
import Edithistory from './eventhandler/components/Edithistory'
import Viewreviews from './eventhandler/pages/Viewreviews'
import Viewcustomeevent from './eventhandler/pages/Viewcustomeevent'
import EditCustomizeEvent from './eventhandler/pages/EditCustomizeEvent'

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Auth />} />
      <Route path='/register' element={<Auth register />} />

      {/* Admin */}
      <Route path='/admin' element={<Dashboard />} />
      <Route path='/admin/alldata' element={<Alldatas />} />
      <Route path='/admin/payment' element={<Paymentview />} />
      <Route path='/admin/settings' element={<Settings />} />
      <Route path='/admin/events' element={<Eventlist />} />
      <Route path='/admin/gallery' element={<AdminGallery />} />
      <Route path='/admin/addhandler' element={<Addhandler />} />
      <Route path='/admin/viewreviews' element={<Reviews />} />

      {/* User */}
      <Route path='/user' element={<Landingpage />} />
      <Route path='/user/contact' element={<Contact />} />
      <Route path='/user/about' element={<About />} />
      <Route path='/user/gallery' element={<Gallery />} />
      <Route path='/user/memories' element={<Memories />} />
      <Route path='/user/singlepost/:id' element={<SinglePost />} />
      <Route path='/user/history/:id' element={<History />} />
      <Route path='/user/events' element={<Events />} />
      <Route path='/user/profile' element={<Profile />} />
      <Route path='/user/viewevent/:id' element={<ViewEvent />} />
      <Route path='/user/customize' element={<Customize />} />
      <Route path='/user/paymenterror' element={<PaymentError />} />
      <Route path='/user/paymentsuccess' element={<PaymentSuccess />} />
      <Route path='/user/singlecustome/:id' element={<SingleCustomEvent />} />
      <Route path='/user/chat' element={<ChatPage />} />

      {/* Event Handler */}
      <Route path='/event' element={<EventHome />} />
      <Route path='/event/dashboard' element={<EventDashboard />} />
      <Route path='/event/profile' element={<EventProfile />} />
      <Route path='/event/viewevent' element={<Vieweventlist />} />
      <Route path='/event/showsinglepost/:id' element={<Showevent />} />
      <Route path='/event/addevent' element={<AddEvent />} />
      <Route path='/event/editevent/:id' element={<EditEvent />} />
      <Route path='/event/edithistory/:id' element={<Edithistory />} />
      <Route path='/event/eventdetails' element={<Eventdetails />} />
      <Route path='/event/booking' element={<Bookings />} />
      <Route path='/event/viewpayment' element={<ViewPayment />} />
      <Route path='/event/addhistory' element={<Addhistory />} />
      <Route path='/event/viewhistory' element={<ViewHistory />} />
      <Route path='/event/viewreviews' element={<Viewreviews />} />
      <Route path='/event/viewcustomevent/:id' element={<Viewcustomeevent />} />
      <Route path='/event/editcustomizeevent/:id' element={<EditCustomizeEvent />} />

   
      <Route path='*' element={<Pnf />} />
    </Routes>
  )
}

export default App