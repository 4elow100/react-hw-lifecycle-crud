import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faX} from "@fortawesome/free-solid-svg-icons";

export const Note = ({ data, onDelete }) => {
  const handleDelete = () => {
    onDelete(data.id)
  }

  return (
    <div className="note">
      <span className="note-content">{data.content}</span>
      <button className="note-delete-btn" type="button" onClick={handleDelete}>
        <FontAwesomeIcon icon={faX} />
      </button>
    </div>
  );
};