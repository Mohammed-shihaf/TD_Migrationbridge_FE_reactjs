import PropTypes from "prop-types";
import { sortWidgetsByLabel } from "../lib/widgets";

export default function WidgetList({ widgets }) {
  return (
    <ul>
      {sortWidgetsByLabel(widgets).map((w) => (
        <li key={w.id}>{w.label}</li>
      ))}
    </ul>
  );
}

WidgetList.propTypes = {
  widgets: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number, label: PropTypes.string })).isRequired,
};
