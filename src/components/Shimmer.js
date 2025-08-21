const Shimmer = () => {
    return (
      <div className="shimmer-container flex flex-wrap gap-4 px-4 py-2">
        {Array(12).fill("").map((_, index) => (
          <div key={index} className="shimmer-card w-[300px] h-[200px] bg-gray-200 animate-pulse rounded-lg"></div>
        ))}
      </div>
    );
  };
  
  export default Shimmer;