import { DAY_TIME_FORMAT } from "../../../constant";
import type { ResultView } from "../../../type";
import styles from "./TableView.module.scss";
import dayjs from "dayjs";

type TableViewProp = {
  data: ResultView[];
};
const TableView = ({ data }: TableViewProp) => {
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th></th>
            <th>Date and Time</th>
            <th>ID</th>
            <th>Location Name</th>
            <th>Incident Name</th>
          </tr>
        </thead>
        <tbody>
          {data.map((incident) => (
            <tr key={incident.id}>
              <td>
                <img src={incident.iconUrl} />
              </td>
              <td>{dayjs(incident.datetime).format(DAY_TIME_FORMAT)}</td>
              <td>{incident.id}</td>
              <td>{incident.locationName}</td>
              <td>{incident.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableView;
