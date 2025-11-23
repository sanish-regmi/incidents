import type { ResultView } from "../../type";
import ListItem from "../shared/ListItem/ListItem";

type ListViewProp = {
  data: ResultView[];
};
const ListView = ({ data }: ListViewProp) => {
  return (
    <>
      {data.map((incident) => (
        <ListItem key={incident.id} incident={incident} />
      ))}
    </>
  );
};

export default ListView;
