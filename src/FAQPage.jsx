import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ShoppingBag,
  Truck,
  CreditCard,
  UserRound,
  RotateCcw,
  MessageCircle,
} from "lucide-react";

const faqCategories = [
  {
    title: "Shopping and orders",
    icon: ShoppingBag,
    questions: [
      {
        question: "How do I place an order?",
        answer:
          "Browse our products, add your preferred items to your cart and proceed to checkout. Enter your contact information, select a delivery method and complete your payment.",
      },
      {
        question: "Do I need an account to place an order?",
        answer:
          "No. You can shop and complete checkout as a guest. However, creating an account allows you to access your order history.",
      },
      {
        question: "How can I view my previous orders?",
        answer:
          "Log in to your account and select Order History from the profile menu. Your previous orders are stored in the browser where they were placed.",
      },
      {
        question: "Can I download my order receipt?",
        answer:
          "Yes. You can download a PDF receipt immediately after completing checkout. Registered customers can also download receipts from their order history.",
      },
    ],
  },
  {
    title: "Shipping and delivery",
    icon: Truck,
    questions: [
      {
        question: "Do you deliver nationwide?",
        answer:
          "Our demonstration store supports delivery across all 36 Nigerian states and the Federal Capital Territory.",
      },
      {
        question: "How much does delivery cost?",
        answer:
          "Delivery fees depend on your selected state. You can calculate your delivery fee on our Delivery Information page or during checkout.",
      },
      {
        question: "Is store pickup available?",
        answer:
          "Yes. You can select free store pickup at our demonstration pickup location in Abuja during checkout.",
      },
    ],
  },
  {
    title: "Payments",
    icon: CreditCard,
    questions: [
      {
        question: "What payment methods are available?",
        answer:
          "Payments are handled through Paystack, which supports cards, bank transfers and other available payment options.",
      },
      {
        question: "Will I be charged real money?",
        answer:
          "No. Gadget180° uses Paystack in test mode. All transactions are simulated, and no real payments are processed. Please use test payment details only.",
      },
      {
        question: "What happens if my payment fails?",
        answer:
          "Your shopping cart remains saved. You can return to checkout and attempt the payment again.",
      },
    ],
  },
  {
    title: "Accounts and wishlist",
    icon: UserRound,
    questions: [
      {
        question: "How do I create an account?",
        answer:
          "Select Sign Up from the profile menu, enter your name, email address and password, and complete the registration form.",
      },
      {
        question: "Can I access my account on another device?",
        answer:
          "Not currently. Gadget180° is a frontend-only demonstration project. Account information is stored locally in your browser and is not synchronised across devices.",
      },
      {
        question: "Do I need an account to use the wishlist?",
        answer:
          "No. Both guests and registered customers can add products to their wishlist. Wishlist items are saved locally in the browser.",
      },
      {
        question: "What does Remember Me do?",
        answer:
          "Remember Me keeps you signed in on the same browser after closing and reopening it, unless you log out or clear your browser storage.",
      },
    ],
  },
  {
    title: "Returns and refunds",
    icon: RotateCcw,
    questions: [
      {
        question: "What is your return policy?",
        answer:
          "Our demonstration return policy allows eligible products to be returned within 7 days of receipt, subject to the conditions on our Returns and Refunds page.",
      },
      {
        question: "How do I request a refund?",
        answer:
          "The illustrative refund process involves contacting customer support with your order reference and reason for requesting a refund. No actual refunds are processed in this demonstration.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState(null);

  function toggleQuestion(questionId) {
    setOpenQuestion((previousQuestion) =>
      previousQuestion === questionId
        ? null
        : questionId
    );
  }

  return (
    <div className="category-page info-page faq-page">

      {/* PAGE INTRODUCTION */}

      <div className="info-hero">
        <span className="info-eyebrow">HELP CENTRE</span>

        <h1>Frequently asked questions</h1>

        <p>
          Find answers to common questions about shopping,
          payments, delivery and your Gadget180° account.
        </p>
      </div>

      <div className="info-container">

        {/* FAQ CATEGORIES */}

        <div className="faq-categories">

          {faqCategories.map((category, categoryIndex) => {
            const Icon = category.icon;

            return (
              <section
                className="info-card faq-category"
                key={category.title}
              >

                <h2 className="faq-category-title">
                  <Icon size={24} />
                  {category.title}
                </h2>

                <div className="faq-questions">

                  {category.questions.map((item, questionIndex) => {
                    const questionId =
                      `${categoryIndex}-${questionIndex}`;

                    const isOpen =
                      openQuestion === questionId;

                    return (
                      <div
                        key={questionId}
                        className={`faq-item ${
                          isOpen ? "faq-item-open" : ""
                        }`}
                      >

                        <button
                          type="button"
                          className="faq-question"
                          onClick={() =>
                            toggleQuestion(questionId)
                          }
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${questionId}`}
                        >
                          <span>{item.question}</span>

                          <ChevronDown
                            size={20}
                            className={`faq-chevron ${
                              isOpen ? "faq-chevron-open" : ""
                            }`}
                          />
                        </button>

                        <div
                          id={`faq-answer-${questionId}`}
                          className="faq-answer"
                          hidden={!isOpen}
                        >
                          <p>{item.answer}</p>
                        </div>

                      </div>
                    );
                  })}

                </div>

              </section>
            );
          })}

        </div>

        {/* CALL TO ACTION */}

        <section className="info-cta">

          <MessageCircle size={32} />

          <h2>Still have a question?</h2>

          <p>
            Can't find the answer you're looking for?
            Visit our contact page for further assistance.
          </p>

          <Link to="/contact" className="info-cta-btn">
            Contact support
          </Link>

        </section>

        <p className="info-demo-notice">
          Gadget180° is a demonstration e-commerce project.
          No real purchases, deliveries or refunds are processed.
        </p>

      </div>
    </div>
  );
}