import deliveryIcon from "../assets/icons/delivery-icon.svg";
import giftIcon from "../assets/icons/gift-icon.svg";
import heartIcon from "../assets/icons/heart-icon.svg";
import "./BenefitsSection.css";

const benefits = [
  {
    id: 1,
    icon: deliveryIcon,
    title: "Free delivery over 399 kr",
    description: "Fast, safe and tracked shipping.",
  },
  {
    id: 2,
    icon: heartIcon,
    title: "Careful selected soft toys",
    description: "Premium quality for endless cuddles",
  },
  {
    id: 3,
    icon: giftIcon,
    title: "Perfect gifts for birthday",
    description: "Made to make every celebration special",
  },
];

function BenefitsSection() {
  return (
    <section className="benefits-section">
      {benefits.map((benefit) => (
        <article className="benefit-card" key={benefit.id}>
          <div className="benefit-icon-shell" aria-hidden="true">
            <img src={benefit.icon} alt="" className="benefit-icon-image" />
          </div>

          <div className="benefit-copy">
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export default BenefitsSection;
