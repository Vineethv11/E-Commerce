export default function OrderTimeline({ status }) {
  const steps = ["Pending", "Processing", "Shipped", "Delivered"];
  const activeIndex = steps.indexOf(status);

  return (
    <div className="d-flex justify-content-between align-items-center my-3">
      {steps.map((step, index) => (
        <div key={step} className="text-center w-100 position-relative">
          <div
            className={`rounded-circle mx-auto mb-2 ${
              index <= activeIndex ? "bg-success" : "bg-secondary"
            }`}
            style={{ width: 28, height: 28 }}
          />
          <small className={index <= activeIndex ? "fw-bold" : ""}>{step}</small>

          {index < steps.length - 1 && (
            <div
              className={`position-absolute top-50 start-100 translate-middle-y ${
                index < activeIndex ? "bg-success" : "bg-secondary"
              }`}
              style={{ height: 4, width: "100%" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
