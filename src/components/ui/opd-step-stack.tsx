import React from "react";

const OPD_STEPS = [
  {
    num: "01",
    step: "Step 1",
    title: "Book your slot",
    line: "You can connect with us through call, WhatsApp message or fill the form given below.",
  },
  {
    num: "02",
    step: "Step 2",
    title: "Meet the expert",
    line: "Connect with our experts and discuss your issues and concerns through a proper detailed history in a private setting.",
  },
  {
    num: "03",
    step: "Step 3",
    title: "Build a care plan",
    line: "Understand your options, how you will experience the treatment and build an agreeable personalised plan for your concerns.",
  },
  {
    num: "04",
    step: "Step 4",
    title: "Follow up",
    line: "Our team reviews progress with you and adjust the plan according to the progress and your goals.",
  },
];

export function OpdStepStackSection() {
  return (
    <div className="container go-eval-normal">
      <div className="go-eval-stack__head">
        <div className="go-eval-stack__title-col">
          <p className="go-eyebrow go-eyebrow--light">your opd visit</p>
          <h2 id="steps-heading" className="go-display-title go-display-title--light">
            Your OPD visit- what to expect?
          </h2>
        </div>

        <div className="go-eval-stack__meta-col">
          <p className="go-eval__lead">
            Monday to Saturday, 10:00 am to 5:00 pm at our JP Nagar 4th Phase clinic or via online
            consultation — private, confidential, and structured around your pace.
          </p>
          <div className="go-eval-stack__bar">
            <div className="go-eval__fee-strip">
              <span>Consultation</span>
              <strong>₹1,000 · 20-minute consultation</strong>
            </div>
            <a className="btn btn--white go-eval-stack__cta" href="#book">
              Request an OPD appointment
            </a>
          </div>
        </div>
      </div>

      <ol className="go-eval-cards">
        {OPD_STEPS.map((s) => (
          <li key={s.num} className="go-eval-card">
            <div className="go-eval-card__top">
              <span className="go-eval-card__num" aria-hidden="true">
                {s.num}
              </span>
              <span className="go-eval-card__step">{s.step}</span>
            </div>
            <h3 className="go-eval-card__title">{s.title}</h3>
            <p className="go-eval-card__desc">{s.line}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default OpdStepStackSection;
