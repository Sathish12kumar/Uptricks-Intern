import axios from "axios";
import React, { useEffect, useState } from "react";

const useGetmap = () => {
  const [data, setData] = useState([]);

  const getwithPath = (path) => {
    const api = import.meta.env.VITE_API_PATH;
    axios.get(`${api}/${path}`).then((res) => setData(res));
    console.log(path);
  };

  return { data, getwithPath };
};

export default useGetmap;
