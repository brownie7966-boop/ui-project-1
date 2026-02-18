import RightCardContent from "./RightCardContent";

const Page1Content = () => {
  return (
    <div className="flex flex-col md:flex-row gap-10 p-10">

      {/* Left text */}
      <div className="md:w-1/3">
        <h2 className="text-3xl font-bold mb-5">
          Target Audience
        </h2>

        <p className="text-gray-300">
          Customers are divided into groups based on
          satisfaction and banking access.
        </p>
      </div>

      {/* Cards */}
      <div className="md:w-2/3">
        <RightCardContent />
      </div>

    </div>
  );
};

export default Page1Content;
