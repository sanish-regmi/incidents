import { BREAKPOINT } from "../../constant";
import useGetIncidents from "../../hooks/useGetIncidents";
import useResponsive from "../../hooks/useResponsive";
import ListView from "../ListView/ListView";
import Loader from "../shared/Loader/Loader";
import TableView from "../shared/TableView/TableView";

const Home = () => {
  const { result, status } = useGetIncidents();
  const { isTableView } = useResponsive(BREAKPOINT);
  return (
    <>
      <Loader status={status}>
        <h3>Incidents</h3>
        {isTableView ? <TableView data={result} /> : <ListView data={result} />}
      </Loader>
    </>
  );
};

export default Home;
