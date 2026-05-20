import React from 'react'

import { NotesList } from './notes-list'
import { NoteForm } from './note-form'
// import { title } from 'node:process';

export class App extends React.PureComponent {

    constructor(props) {
        super(props)

        // Notes Service Object
        this.service = this.props.service;

        this.state = {
            notes: [],
            selected: null,
        }
        this.onSubmit = this.onSubmit.bind(this);
        this.onCancel = this.onCancel.bind(this);
        this.newNote = this.newNote.bind(this);
        this.onSelect = this.onSelect.bind(this);
        this.onChange = this.onChange.bind(this);
        // this.onTextChange= this.onTextChange.bind(this);
        // this.onTitleChange= this.onTitleChange.bind(this);
    }

    // (!) Get notes from service

    componentDidMount(){
        this.getNotes();
    }

    async getNotes(){
        // this.service.getNotes().then(notes => {
        //     this.setState({notes});
        // })
        const notes = await this.service.getNotes();

        this.setState({
            notes
        })
    }

    // Select new empty note
    newNote(){
        // this.service.saveNote({title:'', text:''}).then(note=>{
        //     this.getNotes();
        //     this.onSelect(note);
        // });
        this.setState({
            selected:{
                title:'',
                text:''
            }
        })
    }

    // Set note as selected
    onSelect(note){
        this.setState({ selected : note})
    }

    // update selected note
    onChange(note){
        this.setState({ selected : note})
    }

    // Save note to service
    async onSubmit(note){
        if(note){
            await this.service.saveNote(note);
            await this.getNotes();

            this.setState({
                selected:null
            })
        }
    }

    // Unselect note
    onCancel(){
        this.setState({selected: null})
    }

    // onTitleChange(e){
    //     const value = e.target.value;
    //     if(this.state.selected){
    //         this.setState(
    //             prevState => ({selected:{...prevState.selected,title:value}})
    //         );
    //     }
    // }

    // onTextChange(e){
    //     const value = e.target.value;
    //     if(this.state.selected){
    //         this.setState(
    //             prevState => ({selected:{...prevState.selected,text:value}})
    //         );
    //     }
    // }

    render() {
        const { notes, selected} = this.state;
        return (
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <h1>React notes</h1>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <NotesList 
                            selected={selected} 
                            notes={notes} 
                            onSelect={this.onSelect}
                        />
                    </div>
                    <div className="col-md-8">
                        
                        {   selected && (
                            <NoteForm 
                                // newNote={this.newNote} 
                                note={selected} 
                                // onTitleChange={this.onTitleChange} 
                                // onTextChange={this.onTextChange} 
                                onChange={this.onChange}
                                onSubmit={this.onSubmit} 
                                onCancel={this.onCancel}
                            />  
                        )

                        }
                        
                        {!selected && (
                            <div id="new-note" >
                                <button onClick={this.newNote}>New Note</button>
                            </div>)
                        }
                    </div>
                </div>
            </div>
        )
    }
}
