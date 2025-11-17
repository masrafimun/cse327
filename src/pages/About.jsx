import service_photo from "../assets/services.jpg"
import NewsLetterBox from "../components/NewsLetterBox.jsx";

const About = () => {
  return (
    <div className="container mx-auto">
      <div className="text-2xl text-center pt-8 border-t">
        <h1>ABOUT US</h1>
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={service_photo}
          alt=""
        />

        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Our shop a seamless experience with our wide range of
            high-quality products at unbeatable prices. Shop with confidence and
            enjoy fast delivery, secure payments, and exceptional customer
            support!
          </p>
          <p>
            From trendy fashion to cutting-edge gadgets, we bring you the best
            deals every day. Elevate your shopping experience with convenience,
            reliability, and exclusive offers
          </p>

          <b>Our Mission</b>

          <p>
            Our mission is to provide a seamless, affordable, and
            customer-centric  experience with quality products and
            exceptional service.
          </p>
        </div>
      </div>

      <div className="text-xl py-4 ">
        <h1>WHY CHOSSE US</h1>
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border text-gray-600  px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance</b>
          <p>
            Choose us for unbeatable prices, top-quality products, fast
            delivery, and exceptional customer support—because you deserve the
            best!
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-20 text-gray-600  flex flex-col gap-5">
          <b>Convenience</b>
          <p>
            Buy anytime, anywhere with our easy-to-use platform and hassle-free
             experience.
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-20 text-gray-600 flex flex-col gap-5">
          <b>Exceptional Customer Service</b>
          <p>
            Our dedicated support team is always here to assist you with fast,
            friendly, and reliable service.
          </p>
        </div>
      </div>

      <NewsLetterBox/>
    </div>
  );
};

export default About;