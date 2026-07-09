// Call an api to get a list of data, render the list in a table. And then add items to that table using a modal form.

import React, { useState, useEffect } from "react";

const Table = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const apiCall = async () => {
      try {
        const apiRes = await fetch("https://dummyjson.com/products");
        const res = await apiRes.json();
        setData(res?.products);
      } catch (error) {
        console.log("Error occured = ", error);
        setError(error.msg);
      } finally {
        setLoading(false);
      }
    };

    apiCall();
  }, []);

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      {loading ? (
        <div>Loading....</div>
      ) : data.length > 0 ? (
        <table>
          <th>
            <td>#</td> <td>Product</td>
            {data?.map((item, index) => {
              return (
                <tr>
                  <td>{index}</td>
                  {item?.title}
                </tr>
              );
            })}
          </th>
        </table>
      ) : null}
    </div>
  );
};

export default Table;


