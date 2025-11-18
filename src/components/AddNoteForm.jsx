import React, {Component} from "react";
import {faLocationArrow} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

export class AddNoteForm extends Component {
  constructor(props) {
    super(props);
    this.contentRef = React.createRef()
  }

  handleSubmit = (e) => {
    e.preventDefault()

    const content = this.contentRef.current.textContent

    if (!content.trim()) return

    this.props.onSubmit({
      id: 0,
      content: content
    })

    this.contentRef.current.textContent = ""
  }

  onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();

      this.handleSubmit(e)
    }
  }


  componentDidMount() {
    this.contentRef.current.addEventListener("keydown", this.onKeyDown)
  }

  componentWillUnmount() {
    this.contentRef.current.removeEventListener("keydown", this.onKeyDown)
  }

  render() {
    return (
      <form className="add-note-form" onSubmit={this.handleSubmit}>
        <label className="add-note-label" htmlFor="addNoteInput">New Note</label>
        <div className="add-note-input">
          <div className="add-note-input-field" id="addNoteInput" ref={this.contentRef} placeholder="Type your text here..." contentEditable="true"/>
          <button className="add-note-btn" type="submit">
            <FontAwesomeIcon icon={faLocationArrow}/>
          </button>
        </div>
      </form>
    )
  }


}