import { useEffect } from "react";
import { useLoaderData } from "react-router-dom";

function ApiData() {
  //   const [data, setData] = useState([]);
  //   useEffect(() => {
  //     fetch("https://api.github.com/users/PriyanshuKumarIndia")
  //       .then((response) => response.json())
  //       .then((data) => {
  //         setData(data);
  //       });
  //     console.log("ApiData component mounted");
  //   }, []);
  useEffect(() => {
    console.log("ApiData component mounted");
  });
  const data = useLoaderData();
  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
      Github followers : 1M
      <div className="flex flex-wrap justify-center items-center gap-4">
        {data.map((item) => (
          <img
            key={item.id}
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
            src={item.url}
            alt="my-picture"
          />
        ))}
      </div>
    </div>
  );
}

export default ApiData;

export const apiDataLoader = async () => {
  console.log("Loader data called");

    const res1 = await fetch(
    "http://localhost:8000/"
  );
 console.log("Response from server:", res1.json());
 
  const res = await fetch(
    "https://api.thecatapi.com/v1/images/search?limit=10"
  );
  return res.json();
  //   const res = await fetch("https://api.github.com/users/PriyanshuKumarIndia");
  //   return res.json();
};
