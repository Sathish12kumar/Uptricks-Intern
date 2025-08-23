import axios from "axios";
import React, { useEffect, useState } from "react";

const useGetmap = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    const api = import.meta.env.VITE_API_PATH;
    axios.get(`${api}/add`).then((res) => setData(res));
    // async function getdatas() {
    //   setData(res);
    // }
    // getdatas();
  }, []);

  return { data };
};

export default useGetmap;
