const Loader = ({ status, children }) => {
  if (status === "success") {
    return <>{children}</>;
  }

  return <p>Loading ...</p>;
};

export default Loader;
