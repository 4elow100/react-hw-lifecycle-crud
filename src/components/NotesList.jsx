import {Note} from "./Note";
import {Component} from "react";

export default class NotesList extends Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    this.props.onRefresh()
  }

  render() {
    return (
      <div className="notes-list">
        {this.props.notes.map((note) => (
          <Note key={note.id} data={note} onDelete={this.props.onDelete}/>
        ))}
      </div>
    );
  }
}