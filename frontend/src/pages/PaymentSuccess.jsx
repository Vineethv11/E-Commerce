import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function PaymentSuccess() {
  const { orderId } = useParams();

  return (
    <>
      <Navbar />
      <div className="container text-center mt-5">
        <h3 className="text-success">Payment Successful 🎉</h3>
        <p>
          Your order <b>#{orderId.slice(-6)}</b> has been confirmed.
        </p>
      </div>
    </>
  );
}
