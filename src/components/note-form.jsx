import React from 'react'

export const NoteForm=({ 
    note,
    onChange,
    onSubmit,
    onCancel}) => {

    if (!note) {
            return null;
        }

   const {
        title = '',
        text = ''
    } = note;


return (
    <form onSubmit={(e)=>{
                    e.stopPropagation();
                    e.preventDefault();        
                    onSubmit(note);
                }}>
            <div className="form-group">
                <label>Title:</label>
                <input 
                    value={title} 
                    onChange={(e)=>
                        onChange({
                            ...note,
                            title : e.target.value
                        })
                    } 
                    className="form-control" 
                    name="title" 
                />
            </div>
            <div className="form-group">
                <label>Note:</label>
                <textarea 
                    value={text} 
                    onChange={(e)=>
                        onChange({
                            ...note,
                            text:e.target.value
                        })
                    } 
                    className="form-control" 
                    name="text" 
                />
            </div>
            <div className="form-group">
                <input id="cancel-note" onClick={onCancel} type="button" className="btn btn-default pull-right" value="Cancel" />
                <input id="save-note" type="submit" className="btn btn-default pull-right" value="Save" />
            </div>
        </form>
    )
}
