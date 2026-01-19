import Navbar from "../components/Navbar";

export default function PaymentCancel() {
  return (
    <>
      <Navbar />
      <div className="container text-center mt-5">
        <h3 className="text-danger">Payment Cancelled</h3>
        <p>You can retry payment from orders page.</p>
      </div>
    </>
  );
}
