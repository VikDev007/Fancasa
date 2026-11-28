import "./App.css";
import Nav from "./Homepage/Navcomponent/Nav";
import HeroSection from "./Homepage/HeroSection/HeroSection";
import { Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "../src/store";

import NewsComponent from "./NewsComponent/NewsComponent";
import FooterComponent from "./FooterComponent/FooterComponent";
import EventComponent from "./EventsComponent/EventsComponent";
import LoginComponent from "./LoginComponent/LoginComponent";
import SignupComponent from "./LoginComponent/SignupComponent";
import PaymentComponent from "./FanzoneComponent/PaymentComponent";
import CheckoutComponent from "./FanzoneComponent/CheckOutComponent";
import FanzoneComponent from "./FanzoneComponent/FanzoneComponent";
import LegalComponent from "./LegalComponent/LegalComponent";
import AboutComponent from "./AboutComponent/AboutComponent";
import CookieComponent from "./CookieConsentComponent/CookieComponent";
import PlayerStats from "./PlayerStats/Playerstats";
import Chatbot from "./Chatbot/Chatbot";
import ProtectedRoute from "./Admin/ProtectedRoute";
import Admin from "./Admin/Admin";
import LandingPageComponent from "./LandingPage/LandingPageComponent";
import PodcastsComponent from "./PodcastComponent/PodcastComponent";
import EventPayment from "./EventsComponent/EventPayment";

function App() {
  return (
    <Provider store={store}>
      <Nav />

      <Routes>
        <Route path="/" element={<LandingPageComponent />} />
        <Route path="/news" element={<NewsComponent />} />
        <Route path="/news/:id" element={<NewsComponent />} />
        <Route path="/matches/:id" element={<HeroSection />} />
        <Route path="/events" element={<EventComponent />} />
        <Route path="/event-payment/:eventId" element={<EventPayment />} />
        <Route path="/checkout" element={<CheckoutComponent />} />
        <Route path="/payment" element={<PaymentComponent />} />
        <Route path="/login" element={<LoginComponent />} />
        <Route path="/signup" element={<SignupComponent />} />
        <Route path="/fanzone" element={<FanzoneComponent />} />
        <Route path="/legal" element={<LegalComponent />} />
        <Route path="/about" element={<AboutComponent />} />
        <Route path="/stats" element={<PlayerStats />} />
        <Route path="/podcasts" element={<PodcastsComponent />} />

        <Route
          path="/fanzone/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
      </Routes>

      <FooterComponent />
      <CookieComponent />

      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 1000,
        }}
      >
        <Chatbot />
      </div>
    </Provider>
  );
}

export default App;