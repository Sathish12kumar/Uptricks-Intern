import axios from "axios";

const usePostmap = () => {
  const api = import.meta.env.VITE_API_PATH;
  const getDatas = async (path, name, password) => {
    await axios
      .post(
        `${api}/add/${path}`,
        { name, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) =>
        res.data.token
          ? localStorage.setItem("token", res.data.token)
          : console.log(res)
      )
      .catch((error) => {
        console.log(error);
      });
  };
  return { getDatas };
};

export default usePostmap;
