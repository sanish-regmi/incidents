import { DAY_TIME_FORMAT } from "../../../constant";
import type { ResultView } from "../../../type";
import styles from "./ListItem.module.scss";
import dayjs from "dayjs";

type ListItemProp = {
  incident: ResultView;
};

const ListItem = ({ incident }: ListItemProp) => {
  return (
    <article className={styles.wrapper}>
      <img src={incident.iconUrl} alt={incident.name} aria-hidden="true" />
      <div className={styles.content}>
        <time>{dayjs(incident.datetime).format(DAY_TIME_FORMAT)}</time>
        <p className={styles.location}>{incident.locationName}</p>
        <p className={styles.name}>{incident.name}</p>
      </div>
    </article>
  );
};

export default ListItem;
