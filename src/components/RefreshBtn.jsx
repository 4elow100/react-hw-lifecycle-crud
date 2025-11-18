import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowsRotate} from "@fortawesome/free-solid-svg-icons";

export const RefreshBtn = ({ onClick }) => {
  return (
    <>
      <button className="refresh-btn" type="button" onClick={onClick}>
        <FontAwesomeIcon icon={faArrowsRotate} />
      </button>
    </>
  );
};
