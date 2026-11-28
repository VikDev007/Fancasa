import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import "./EventPayment.css";

const CheckoutForm = ({ clientSecret, bookingDetails, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState("");

  const handleCardSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card: cardElement },
    });

    if (error) {
      setMessage(`❌ ${error.message}`);
    } else if (paymentIntent.status === "succeeded") {
      // Call backend to save booking
      await fetch("http://localhost:8080/api/event-payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...bookingDetails,
          paymentStatus: "PAID",
          stripePaymentId: paymentIntent.id,
        }),
      });
      setMessage("✅ Payment successful! Booking confirmed.");
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleCardSubmit} className="payment-form">
      <CardElement className="stripe-card-element" options={{ hidePostalCode: true }} />
      <button type="submit" className="payment-button" disabled={!stripe}>
        Pay & Confirm
      </button>
      {message && <p className="payment-message">{message}</p>}
    </form>
  );
};

export default function EventPayment() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [teamSize, setTeamSize] = useState("5");
  const [clientSecret, setClientSecret] = useState("");
  const [stripePromise, setStripePromise] = useState(null);

  // Load Stripe
  useEffect(() => {
    setStripePromise(
      loadStripe("pk_test_51RzwxxR1vzl2TbaLiCQaC8ia6MGQhcyG8DjnjbnXWzBUHtx9aWdKbSmaIvwonqjZFHEA5apgx1yBD0Xs7ZRI0Ypl00Jjzy1lar")
    );
  }, []);

  // Fetch single event
  useEffect(() => {
    const fetchEvent = async () => {
      const res = await fetch(`http://localhost:8080/api/events/${eventId}`);
      const data = await res.json();
      setEvent(data);
    };
    fetchEvent();
  }, [eventId]);

  // Generate time slots from 6AM - 9PM
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 6; hour <= 21; hour++) {
      slots.push(`${hour.toString().padStart(2, "0")}:00`);
    }
    return slots;
  };

  const handleProceedToPayment = async () => {
    if (!selectedTime || !teamSize) {
      alert("Please select both time and team size.");
      return;
    }

    // Create payment intent on backend
    const res = await fetch("http://localhost:8080/api/payment/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: 50000, // example ₹500
        currency: "inr",
      }),
    });
    const data = await res.json();
    setClientSecret(data.clientSecret);
  };

  if (!event) return <p>Loading event...</p>;

  return (
    <div className="event-payment-container">
      <h2>Book Event: {event.name}</h2>

      {!clientSecret && (
        <div className="payment-card">
          <label>Select Time Slot:</label>
          <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)}>
            <option value="">-- Select Time --</option>
            {generateTimeSlots().map((time, idx) => (
              <option key={idx} value={time}>{time}</option>
            ))}
          </select>

          <label>Team Size:</label>
          <select value={teamSize} onChange={(e) => setTeamSize(e.target.value)}>
            <option value="5">5-a-side</option>
            <option value="7">7-a-side</option>
          </select>

          <button className="proceed-btn" onClick={handleProceedToPayment}>
            Proceed to Payment
          </button>
        </div>
      )}

      {clientSecret && stripePromise && (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm
            clientSecret={clientSecret}
            bookingDetails={{ eventId: parseInt(eventId), time: selectedTime, teamSize: parseInt(teamSize) }}
            onSuccess={() => {
              setClientSecret("");
              setSelectedTime("");
              setTeamSize("5");
            }}
          />
        </Elements>
      )}
    </div>
  );
}
