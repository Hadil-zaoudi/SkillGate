"use client";

import alarm from "@/app/assets/icons/Alarm.svg";
import clock from "@/app/assets/icons/Clock (1).svg";
import chart from "@/app/assets/icons/bar-chart.svg";
import notebook from "@/app/assets/icons/Notebook.svg";

import { useState, useEffect } from "react";
import axios from "@/app/axiosHook/Axios";
import Image from "next/image";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  useStripe,
  useElements,
  PaymentElement,
} from "@stripe/react-stripe-js";
import jwt from "jsonwebtoken";
import {
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@nextui-org/react";
import { redirect } from "next/navigation";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
);

export default function BuyCourse({ id }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [prix, setPrix] = useState(100);
  const [duree, setDuree] = useState("");
  const [niveau, setNiveau] = useState("");
  const [langue, setLangue] = useState("");
  const course_id = id;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`/courses/${course_id}/content`);
        setPrix(response.data.course.prix || 100);
        setDuree(response.data.course.duree);
        setNiveau(response.data.course.niveau);
        setLangue(response.data.course.langue);
      } catch (error) {
        console.error("Error fetching course data:", error);
      }
    };
    fetchData();
  }, [course_id]);

  let userId;
  if (typeof window !== "undefined") {
    const userToken = localStorage.getItem("user");
    userId = userToken ? jwt.decode(JSON.parse(userToken)?.token)?.id : null;
  }

  const handleCheckoutClick = () => {
    onOpen();
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex w-[90%] justify-between border p-6">
        <div>
          <div className="flex">
            <div className="text-2xl font-bold">${prix}</div>
            <div className="ml-2 text-gray-400 line-through mt-1">$25.00</div>
          </div>
          <div className="flex mt-2 justify-between">
            <div className="w-5 mr-2">
              <Image src={alarm} alt="alarm" />
            </div>
            <div className="text-red-600 text-[10pt]">
              2 days left at this price!
            </div>
          </div>
        </div>

        <button className="w-[20%] max-h-[2rem] bg-[#C4E7E1]">
          <div className="text-[#00977D] text-[10pt]">56% OFF</div>
        </button>
      </div>

      <div className="flex flex-col p-3 gap-y-4 w-[90%] border">
        <div className="flex justify-between">
          <div className="flex justify-center items-center">
            <div className="w-5">
              <Image src={clock} alt="clock" />
            </div>
            <div className="text-[10pt] ml-2">Course Duration</div>
          </div>
          <div className="text-[10pt] text-gray-500">
            <p>{duree} hours</p>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex justify-center items-center">
            <div className="w-5">
              <Image src={chart} alt="chart" />
            </div>
            <div className="text-[10pt] ml-2">Course Level</div>
          </div>
          <div className="text-[10pt] text-gray-500">
            <p>{niveau}</p>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex justify-center items-center">
            <div className="w-5">
              <Image src={notebook} alt="notebook" />
            </div>
            <div className="text-[10pt] ml-2">Language</div>
          </div>
          <div className="text-[10pt] text-gray-500">
            <p>{langue}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col border justify-center gap-y-2 pt-6 pb-6 items-center p-2 w-[90%]">
        <button
          onClick={handleCheckoutClick}
          className="bg-[#00977D] text-white w-[80%] p-3 text-[11pt]"
        >
          Buy Now
        </button>
      </div>

      {/* Checkout Modal */}
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="center"
        className=" z-50"
        size="2xl"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Complete Your Purchase
              </ModalHeader>
              <ModalBody>
                <Elements
                  stripe={stripePromise}
                  options={{
                    mode: "payment",
                    amount: prix * 100, // Convert to cents
                    currency: "usd", // Ensure this currency is supported by Stripe
                  }}
                >
                  <CheckoutPage
                    course_id={course_id}
                    apprenant_id={userId}
                    amount={prix}
                    onClose={onClose}
                  />
                </Elements>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}

const CheckoutPage = ({ course_id, apprenant_id, amount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState();
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchClientSecret = async () => {
      try {
        const requestBody = {
          course_id: course_id,
          apprenant_id: apprenant_id,
          price: 100,
        };

        const response = await axios.post(
          "/purchases/create-checkout-session",
          requestBody
        );
        if (response.data && response.data.id) {
          setClientSecret(response.data.id); // Use session.id as clientSecret
        } else {
          console.error("Invalid API response:", response.data);
        }
      } catch (error) {
        console.error("Error fetching client secret:", error);
      }
    };

    fetchClientSecret();
  }, [course_id, apprenant_id, amount]);

  const handleSubmit = async (event) => {
    /* event.preventDefault(); */
    setLoading(true);

    if (!stripe || !elements || !clientSecret) {
      return;
    }

    const { error } = await stripe.confirmPayment({
      elements,
      clientSecret: clientSecret,
      confirmParams: {
        return_url: `http://localhost:3000/courses/BuyCourse`,
      },
    });

    if (error) {
      setErrorMessage(error.message);
    } else {
      setErrorMessage("");
    }

    setLoading(false);
  };

  if (!clientSecret || !stripe || !elements) {
    return <div>Loading...</div>;
  }

  return (
    <form className="bg-white p-2 rounded-md flex flex-col gap-2">
      {clientSecret && <PaymentElement />}

      {errorMessage && <div>{errorMessage}</div>}

      <Button
        isLoading={!stripe || loading}
        onClick={handleSubmit}
        radius="lg"
        className="text-blue-500 border-blue-500 border-1 bg-transparent w-full p-5 mt-2 rounded-md font-bold"
      >
        {!loading ? `Pay $${amount}` : "Processing..."}
        <span className=" hidden">
          {loading &&
            setTimeout(() => {
              redirect("/courses/BuyCourse");
            }, 10)}
        </span>
      </Button>
    </form>
  );
};
