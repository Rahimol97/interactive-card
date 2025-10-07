import React, { useState } from "react";
import bgMain from "./assets/images/bg-main-desktop.png";
import bgcardfront from "./assets/images/bg-card-front.png";
import bgcardback from "./assets/images/bg-card-back.png";
import cardLogo from './assets/images/card-logo.svg';
import iconcomplete from "./assets/images/icon-complete.svg"
// ✅ Thank You Component
function ThankYou({ onContinue }) {
  return (
    <div className="mb-30 text-center tracking-widest">
      <img
        src={iconcomplete}  // replace with your image path
        alt="Logo"
        className="mx-auto my-5 w-30 h-30 sm:w-30 sm:h-30 md:w-20 md:h-20"
      />
      <h2 className="text-2xl font-bold text-[hsl(278,68%,11%)]">THANK YOU!</h2>
      <p className="mt-2 font-semibold text-gray-400">We've added your card details.</p>
      <div class="mt-10 md:w-[400px]">
        <button onClick={onContinue}
          class="w-full rounded-md  bg-[hsl(278,68%,11%)] px-2 py-2 sm:py-2 text-xl font-semibold text-white shadow-xs hover:bg-[hsl(278,68%,11%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(278,68%,11%)]">
          Continue
        </button>
      </div>
    </div>
  );
}
function App() {
  const [formdata, setFormdata] = useState({
    cardHolder: "",
    cardNumber: "",
    carddate: "",
    cardmonth: "",
    cardcvv: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === "cardHolder") {
      // Allow only letters and spaces, max 15 chars
      if (/^[A-Za-z\s]{0,15}$/.test(value)) {
        setFormdata({ ...formdata, [name]: value });
      }
    } else if (name === "cardNumber") {
      // Remove all non-digit characters
      let digitsOnly = value.replace(/\D/g, "");
      // Limit to 16 digits (standard card length)
      digitsOnly = digitsOnly.slice(0, 16);
      // Add space after every 4 digits
      const formattedValue = digitsOnly.replace(/(\d{4})(?=\d)/g, "$1 ");
      setFormdata({ ...formdata, [name]: formattedValue });
    }
    else if (["carddate", "cardmonth", "cardcvv"].includes(name)) {
      // Allow only digits for MM, YY, and CVV
      if (/^\d*$/.test(value)) {
        setFormdata({ ...formdata, [name]: value });
      }
    } else {
      setFormdata({ ...formdata, [name]: value });

    }
    setErrors({ ...errors, [name]: "" });

  }

  const validate = () => {
    let newErrors = {};
    if (!formdata.cardHolder.trim()) {
      newErrors.cardHolder = "Cardholder name is required";
    }
    if (!formdata.cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
    } else if (!/^[0-9\s]+$/.test(formdata.cardNumber)) {
      newErrors.cardNumber = "Card number must contain only digits";
    } else if (formdata.cardNumber.replace(/\s/g, "").length !== 16) {
      newErrors.cardNumber = "Card number must be 16 digits long";
    }
    if (!formdata.carddate.trim()) {
      newErrors.carddate = "Month is required";
    } else if (!/^[0-9\s]+$/.test(formdata.carddate)) {
      newErrors.carddate = "Card date must contain only digits";
    } else if (formdata.carddate.replace(/\s/g, "").length !== 2) {
      newErrors.carddate = "cardmonth must be 2 digit long";
    }
    if (!formdata.cardmonth.trim()) {
      newErrors.cardmonth = "Year is required";
    } else if (!/^[0-9\s]+$/.test(formdata.cardmonth)) {
      newErrors.cardmonth = "Card date must contain only digits";
    } else if (formdata.cardmonth.replace(/\s/g, "").length !== 2) {
      newErrors.cardmonth = "cardyear must be 2 digit long .";
    }
    if (!formdata.cardcvv.trim()) {
      newErrors.cardcvv = "CVV is required";
    } else if (!/^[0-9\s]+$/.test(formdata.cardcvv)) {
      newErrors.cardcvv = "Card date must contain only digits";
    } else if (formdata.cardcvv.replace(/\s/g, "").length !== 3) {
      newErrors.cardcvv = "cardcvv must be 3 digit long .";
    }


    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    }
    return Object.keys(newErrors).length === 0;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setErrors({});
      setSubmitted(true); // ✅ Show Thank You component
    }

  };
  const handlecontinue = () => {
    setFormdata({
      cardHolder: "",
      cardNumber: "",
      carddate: "",
      cardmonth: "",
      cardcvv: "",
    })
    setSubmitted(false);

  }

  return (
    <div className="h-screen w-full flex flex-col lg:flex-row">
      {/* Left side background */}
      <div
        className="flex-[2] flex items-center justify-center bg-center bg-cover h-1/2 md:h-full"
        style={{ backgroundImage: `url(${bgMain})` }}
      ></div>

      {/* Right side background */}
      <div className="flex-[4] bg-[hsl(0,0%,99%)] flex items-center justify-center h-1/2 md:h-full">
        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <div class="pb-12 m-8">
              <div class="mt-10 grid gap-x-8 gap-y-2">

                <div class="w-full md:w-[400px]">
                  <label for="first-name" class="block text-sm/6 font-medium text-gray-900">CARDHOLDER NAME</label>
                  <div class="mt-2">
                    <input onChange={handleChange} value={formdata.cardHolder} id="first-name" type="text" name="cardHolder" autocomplete="off" placeholder="e.g. Jane Appleseed"
                      className={`block w-full rounded-md px-3 py-1.5 text-base text-gray-900 
                    ${errors.cardHolder ? "border border-red-500" : "border border-gray-300"}
                    focus:outline-2 focus:outline-[hsl(278,68%,11%)] sm:text-sm`}
                    />
                    {errors.cardHolder && (
                      <p className="text-red-500 text-sm mt-1">{errors.cardHolder}</p>
                    )}
                  </div>
                </div>

                <div class="w-full md:w-[400px] mt-4">
                  <label for="last-name" class="block text-sm/6 font-medium text-gray-900">CARD NUMBER</label>
                  <div class="mt-2">
                    <input onChange={handleChange} value={formdata.cardNumber} maxLength={19} id="last-name" type="text" name="cardNumber" autocomplete="off" placeholder="e.g. 1234 5678 9123 0000"
                      className={`block w-full rounded-md px-3 py-1.5 text-base text-gray-900 
                    ${errors.cardNumber ? "border border-red-500" : "border border-gray-300"}
                    focus:outline-2 focus:outline-[hsl(278,68%,11%)] sm:text-sm`}
                    />
                    {errors.cardNumber && (
                      <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>
                    )}
                  </div>
                </div>

                <div class="mt-5 grid grid-cols-6 gap-x-2 md:w-[400px] ">

                  <div class="col-span-2">
                    <label class="block text-sm font-medium text-gray-900 whitespace-nowrap">EXP. DATE (MM/YY)</label>
                    <div class="mt-2 grid grid-cols-2 gap-x-2">
                      <input onChange={handleChange} maxLength={2} value={formdata.carddate} id="expiry-month" type="text" name="carddate" placeholder="MM"
                        className={`block w-full rounded-md px-2 py-1.5 text-base text-gray-900 
                      ${errors.carddate ? "border border-red-500" : "border border-gray-300"}
                      focus:outline-2 focus:outline-[hsl(278,68%,11%)] sm:text-sm`}
                      />
                      <input onChange={handleChange} maxLength={2} value={formdata.cardmonth} id="expiry-year" type="text" name="cardmonth" placeholder="YY"
                        className={`block w-full rounded-md px-2 py-1.5 text-base text-gray-900 
                      ${errors.cardmonth ? "border border-red-500" : "border border-gray-300"}
                      focus:outline-2 focus:outline-[hsl(278,68%,11%)] sm:text-sm`}
                      />
                    </div>
                    {errors.carddate && (
                      <p className="text-red-500 text-sm mt-1">{errors.carddate}</p>
                    )}
                    {errors.cardmonth && (
                      <p className="text-red-500 text-sm mt-1">{errors.cardmonth}</p>
                    )}
                  </div>

                  <div class="col-span-4">
                    <label for="cvv" class=" block text-sm font-medium text-gray-900 pl-4">CVV</label>
                    <div class="mt-2 pl-4">
                      <input onChange={handleChange} maxLength={3} value={formdata.cardcvv} id="cvv" type="text" name="cardcvv" placeholder="e.g. 123"
                        className={`block w-full rounded-md px-3 py-1.5 text-base text-gray-900 
                      ${errors.cardcvv ? "border border-red-500" : "border border-gray-300"}
                      focus:outline-2 focus:outline-[hsl(278,68%,11%)] sm:text-sm`}
                      />
                      {errors.cardcvv && (
                        <p className="text-red-500 text-sm mt-1">{errors.cardcvv}</p>
                      )} </div>
                  </div>

                </div>

                <div class="mt-6 md:w-[400px]">
                  <button type="submit"
                    class="w-full rounded-md  bg-[hsl(278,68%,11%)] px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-[hsl(278,68%,11%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(278,68%,11%)]">
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </form>
        ) : (
          <ThankYou onContinue={handlecontinue} />
        )}





      </div>

      {/* Front Card */}
      <div
        className="
          fixed z-10
          w-[300px] h-auto 
          left-10 top-50
          sm:left-[15%] sm:top-[22%]
          md:left-[19%] md:top-[22%]
          lg:left-[18%] lg:top-[22%]
          xl:left-[18%] xl:top-[22%]
          2xl:left-[22%] 2xl:top-[20%]
        "
      >
        {/* Card Image */}
        <img src={bgcardfront} alt="Front Card" className="w-full h-auto" />
        <img
          src={cardLogo}  // replace with your image path
          alt="Logo"
          className="absolute top-4 left-7 w-16 h-10 sm:w-12 sm:h-12 md:w-16 md:h-10"
        />
        {/* Overlay Content */}


        <div className="absolute top-0 left-0 w-full h-full px-4 flex flex-col justify-between">
          {/* Card Number */}
          <p className="text-white text-center text-sm md:text-xl font-bold tracking-widest mt-20">
            {formdata.cardNumber || "1234 5678 9123 0000"}
          </p>

          {/* Name & Expiry at bottom */}
          <div className="w-full flex justify-between items-end mb-5 p-6">
            <p className="text-white text-[10px] md:text-xs uppercase">{formdata.cardHolder || "Felicia Leire"}</p>
            <p className="text-white text-[10px] md:text-xs">{formdata.carddate || "09"}/{formdata.cardmonth || "00"}</p>
          </div>
        </div>
      </div>

      {/* Back Card */}
      <div
        className="
          fixed z-0
          w-[300px] h-auto
          left-20 top-26
          sm:left-[18%] sm:top-[20%]
          md:left-[30%] md:top-[12.5%]
          lg:left-[25%] lg:top-[50%]
          xl:left-[22%] xl:top-[50%]
          2xl:left-[30%] 2xl:top-[46%]
        "
      >
        {/* Back Card Image */}
        <img src={bgcardback} alt="Back Card" className="w-full h-auto" />

        {/* CVV Overlay */}
        <div className="absolute top-[45%] right-[15%] text-white text-sm md:text-xs font-semibold tracking-widest">
          {formdata.cardcvv || "000"}
        </div>
      </div>
    </div>
  );
}

export default App;
