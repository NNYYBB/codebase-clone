import bg1 from "../asset/images/mobile.webp";

const content1 = () => {
  return (
    <div className="flex items-center justify-center min-h-screen m-12 ">
      <div>
        <img
          src={bg1}
          alt="phone"
          className="w-[100%] h-[100%] md:w-[90%] object-fit  "
        />
      </div>
      <div className="flex flex-col items-start justify-center w-[50%] h-[80%] px-4 py-4 ">
        <p className="text-4xl font-bold">
          The future of money is
          <br /> here
        </p>
        <span className="font-semibold text-md">
          We're the most trusted place for <br />
          people and businesses to buy,sell,
          <br />
          and manage crypto.
        </span>

        <div className="flex flex-col justify-center w-full mt-6 space-y-4">
          <label htmlFor="email" className="text-lg font-semibold">
            Email address
          </label>
          <div className="flex items-center w-full">
            <input
              id="email"
              type="email"
              placeholder="satoshi@nakamoto.com"
              className="flex-grow px-4 py-3 border border-gray-300 rounded-lg"
            />
            <button className="ml-3 bg-[#0052ff] text-white px-6 py-3 rounded-full font-medium whitespace-nowrap">
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default content1;
