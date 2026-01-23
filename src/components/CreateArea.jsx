import React, {useState} from "react";
import AddIcon from "@mui/icons-material/Add";
import {Fab} from "@mui/material";
import {Zoom} from "@mui/material";

function CreateArea(props) {
    const [isExpanded, setExpanded] = useState(false);

    const [input, setInput] = useState({
        title: "",
        content: ""
    });

    function handleChange(event) {
        const {name, value} = event.target;
        setInput(prevValue => ({...prevValue, [name]: value}));
    }

    function handleSubmit(event) {
        props.onAdd(input);
        setInput({title: "", content: ""});
        event.preventDefault();
    }

    function expand() {
        setExpanded(true);
    }

    return (
        <div>
            <form className="create-note">
                {isExpanded && (
                    <input
                        onChange={handleChange}
                        name="title"
                        placeholder="Title"
                        value={input.title}
                    />
                )}
                <textarea
                    name="content"
                    onClick={expand}
                    onChange={handleChange}
                    placeholder="Take a note..."
                    rows={isExpanded ? 3 : 1}
                    value={input.content}
                />
                <Zoom in={isExpanded}>
                    <Fab onClick={handleSubmit}><AddIcon/></Fab>
                </Zoom>
            </form>
        </div>
    );
}

export default CreateArea;
