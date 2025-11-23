import { useCallback, useEffect, useMemo, useState } from "react";

const useResponsive = (breakpoint: number) => {
  const [windowWidth, setWindowWidth] = useState<number>(window.innerWidth);

  const handleResize = useCallback(() => {
    setWindowWidth(window.innerWidth);
  }, []);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  const isTableView = useMemo(
    () => windowWidth > breakpoint,
    [windowWidth, breakpoint]
  );

  return { isTableView };
};

export default useResponsive;
